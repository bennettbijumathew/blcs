import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

import * as lambda from 'aws-cdk-lib/aws-lambda';
import { SsmParameterReader } from './constructs/ssm';

export class BlcsSvcStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
    
    const cognitoClientId = new SsmParameterReader(this, "cognitoClientId", {
      parameterName: "clientId",
      region: cdk.Aws.REGION,
    }).getParameterValue()

    // Define the Lambda function resource
    const myFunction = new lambda.Function(this, "blcs-svc", {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: "run.sh",
      code: lambda.AssetCode.fromAsset("../svc-blcs/dist/index.zip"),
      layers: [
        lambda.LayerVersion.fromLayerVersionArn(
          this,
          "lambda-adapter",
          `arn:aws:lambda:${cdk.Aws.REGION}:753240598075:layer:LambdaAdapterLayerX86:25`
        ),
      ],
      environment: {
        PORT: "8000",
        AWS_LAMBDA_EXEC_WRAPPER: "/opt/bootstrap",
        COGNITO_CLIENT_ID: cognitoClientId,
      },
      memorySize: 256,
      timeout: cdk.Duration.seconds(30),
      // reservedConcurrentExecutions: 10
    });

      // Define the Lambda function URL resource
    const myFunctionUrl = myFunction.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE,
    });

    // Define a CloudFormation output for your URL
    new cdk.CfnOutput(this, "svcUrl", {
      value: myFunctionUrl.url,
    })
  }
}
