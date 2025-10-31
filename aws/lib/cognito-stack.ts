import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import { SsmStringParameter } from "./constructs/ssm";
import path = require("path");
import * as cognito from "aws-cdk-lib/aws-cognito";
import * as iam from "aws-cdk-lib/aws-iam";

export class cognitoStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    //trigger
    const autoVerifyFn = new cdk.aws_lambda.Function(this, "autoVerifyFn", {
      runtime: cdk.aws_lambda.Runtime.NODEJS_LATEST,
      handler: "index.handler",
      code: cdk.aws_lambda.Code.fromAsset(path.join(__dirname, "lambda")),
    });

    //cognito
    const pool = new cdk.aws_cognito.UserPool(this, "myuserpool", {
      userPoolName: "blcs-UserPool-Prod",
      selfSignUpEnabled: false,
      removalPolicy: cdk.RemovalPolicy.DESTROY, //Am I doing it right?
      lambdaTriggers: {
        preSignUp: autoVerifyFn, //check this part
      },
    });

    const client = pool.addClient("customer-app-client", {
      authFlows: {
        userPassword: true,
      },
      oAuth: {
        callbackUrls: ["http://localhost:3000/login"],
        logoutUrls: ["http://localhost:3000/home"],
        flows: {
          authorizationCodeGrant: true,
        },
      },
      // if things break remove the 3 values below
      accessTokenValidity: cdk.Duration.hours(7),
      idTokenValidity: cdk.Duration.hours(7),
      refreshTokenValidity: cdk.Duration.hours(7),
    });
    const clientId = client.userPoolClientId;
    const poolId = pool.userPoolId;
    const userPoolProviderName = `cognito-idp.${cdk.Aws.REGION}.amazonaws.com/${poolId}`;

    const identityPool = new cognito.CfnIdentityPool(this, "MyIdentityPool", {
      allowUnauthenticatedIdentities: false,
      cognitoIdentityProviders: [
        {
          clientId: clientId,
          providerName: userPoolProviderName,
        },
      ],
    });
    const identityPoolId = identityPool.ref;
    //client
    
    const authenticatedRole = new iam.Role(this, "CognitoDefaultAuthenticatedRole", {
      assumedBy: new iam.FederatedPrincipal(
        "cognito-identity.amazonaws.com",
        {
          StringEquals: { "cognito-identity.amazonaws.com:aud": identityPoolId },
          "ForAnyValue:StringLike": { "cognito-identity.amazonaws.com:amr": "authenticated" },
        },
        "sts:AssumeRoleWithWebIdentity"
      ),
    });

    const unauthenticatedRole = new iam.Role(this, "CognitoDefaultUnauthenticatedRole", {
      assumedBy: new iam.FederatedPrincipal(
        "cognito-identity.amazonaws.com",
        {
          StringEquals: { "cognito-identity.amazonaws.com:aud": identityPoolId },
          "ForAnyValue:StringLike": { "cognito-identity.amazonaws.com:amr": "unauthenticated" },
        },
        "sts:AssumeRoleWithWebIdentity"
      ),
    });

    authenticatedRole.addToPolicy(
      new iam.PolicyStatement({
        actions: ["dynamodb:GetItem", "dynamodb:Query"],
        resources: ["arn:aws:dynamodb:ap-southeast-2:730335304134:table/Users/*"],
      })
    );


     const roleAttachment = new cognito.CfnIdentityPoolRoleAttachment(this, "IdentityPoolRoleAttachment", {
      identityPoolId: identityPool.ref,
      roles: {
        authenticated: authenticatedRole.roleArn,
        unauthenticated: unauthenticatedRole.roleArn,
      },
    });

    roleAttachment.addDependency(identityPool);

    new SsmStringParameter(this, "IdentityPoolIdParam", {
      name: "IdentityPoolId",
      value: identityPoolId,
    });
    new SsmStringParameter(this, "clientIdParam", {
      name: "clientId",
      value: clientId,
    });

    new SsmStringParameter(this, "userPoolIdParam", {
      name: "userPoolId",
      value: poolId,
    });

    new SsmStringParameter(this, "providerNameParam", {
      name: "providerName",
      value: userPoolProviderName,
    });
  }
}
