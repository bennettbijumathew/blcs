import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import { SsmStringParameter } from "./constructs/ssm";
import path = require("path");
import * as cognito from "aws-cdk-lib/aws-cognito";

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
      selfSignUpEnabled: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY, //Am I doing it right?
      lambdaTriggers: {
        preSignUp: autoVerifyFn, //check this part
      },
    });

    //client
    const client = pool.addClient("customer-app-client", {
      authFlows: {
        userPassword: true,
      },
      oAuth: {
        callbackUrls: ["http://localhost:3000/callback"],
        logoutUrls: ["http://localhost:3000/"],
        flows: {
          authorizationCodeGrant: true,
        },
      },
    });
    const clientId = client.userPoolClientId;
    const poolId = pool.userPoolId;
    const userPoolProviderName = pool.userPoolProviderName;
    
    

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
