import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

import * as lambda from 'aws-cdk-lib/aws-lambda';

export class AwsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
    // Users table
    const usersTable = new dynamodb.Table(this, "UsersTable", {
      partitionKey: { name: "userId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // change to RETAIN in production
      tableName: "Users",
    });

    // Classes table
    const classesTable = new dynamodb.Table(this, "ClassesTable", {
      partitionKey: { name: "classId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      tableName: "Classes",
    });

    // Output table names (optional)
    new cdk.CfnOutput(this, "UsersTableName", {
      value: usersTable.tableName,
    });

    new cdk.CfnOutput(this, "ClassesTableName", {
      value: classesTable.tableName,
    });

    // Define the Lambda function resource
    const myFunction = new lambda.Function(this, "blcs-app", {
      runtime: lambda.Runtime.NODEJS_20_X, // Provide any supported Node.js runtime
      handler: "run.sh",
      code: lambda.AssetCode.fromAsset('../app-blcs/.next/standalone/app.zip'),
      layers:[lambda.LayerVersion.fromLayerVersionArn(this, "lambda-adapter", `arn:aws:lambda:${cdk.Aws.REGION}:753240598075:layer:LambdaAdapterLayerX86:25`)],
      environment: {
        PORT: "8000",
        AWS_LAMBDA_EXEC_WRAPPER: "/opt/bootstrap"
      },
      memorySize: 256,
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
