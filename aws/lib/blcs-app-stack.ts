import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

import * as lambda from 'aws-cdk-lib/aws-lambda';

interface BlcsAppStackProps extends cdk.StackProps {
  backendUrl?: string;
}

export class BlcsAppStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: BlcsAppStackProps) {
    super(scope, id, props);
    

    // Define the Lambda function resource
    const myFunction = new lambda.Function(this, "blcs-app", {
      runtime: lambda.Runtime.NODEJS_22_X, 
      handler: "run.sh",
      code: lambda.AssetCode.fromAsset('../app-blcs/.next/standalone/app.zip'),
      layers:[lambda.LayerVersion.fromLayerVersionArn(this, "lambda-adapter", `arn:aws:lambda:${cdk.Aws.REGION}:753240598075:layer:LambdaAdapterLayerX86:25`)],
      environment: {
        PORT: "8000",
        AWS_LAMBDA_EXEC_WRAPPER: "/opt/bootstrap",
        NEXT_PUBLIC_EXPRESS_JS_API_LINK: props?.backendUrl || "http://localhost:3000"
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
    new cdk.CfnOutput(this, "myFunctionUrlOutput", {
      value: myFunctionUrl.url,
    })
  }
}
