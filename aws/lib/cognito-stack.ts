import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import path = require("path");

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

    //client id
    new cdk.CfnOutput(this, "clientIdOutput", {
      key: "clientId",
      value: clientId
    });
    new cdk.CfnOutput(this, "userPoolIdOutput", {
      key: "poolId",
      value: poolId
    });

  }
}
