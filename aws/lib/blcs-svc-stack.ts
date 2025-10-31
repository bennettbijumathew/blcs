import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as iam from 'aws-cdk-lib/aws-iam';
import { SsmParameterReader } from './constructs/ssm';

export class BlcsSvcStack extends cdk.Stack {
  public readonly functionUrl: string;
  
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
    
    const cognitoClientId = new SsmParameterReader(this, "cognitoClientId", {
      parameterName: "clientId",
      region: cdk.Aws.REGION,
    }).getParameterValue()

    // Define the Lambda function resource
    const myFunction = new lambda.Function(this, "blcs-svc", {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: "index.handler",
      code: lambda.Code.fromAsset("../svc-blcs/lib"),
      environment: {
        COGNITO_CLIENT_ID: cognitoClientId,
      },
      memorySize: 256,
      timeout: cdk.Duration.seconds(30),
      // reservedConcurrentExecutions: 10
      role: new iam.Role(this, "svc-role", {
        assumedBy: new iam.ServicePrincipal("lambda.amazonaws.com"),
        managedPolicies: [
          iam.ManagedPolicy.fromAwsManagedPolicyName("service-role/AWSLambdaBasicExecutionRole"),
        ],
        inlinePolicies: {
          DynamoDBPolicy: new iam.PolicyDocument({
            statements: [
              new iam.PolicyStatement({
                effect: iam.Effect.ALLOW,
                actions: [
                  "dynamodb:BatchGetItem",
                  "dynamodb:BatchWriteItem",
                  "dynamodb:ConditionCheckItem",
                  "dynamodb:PutItem",
                  "dynamodb:DescribeTable",
                  "dynamodb:DeleteItem",
                  "dynamodb:GetItem",
                  "dynamodb:Scan",
                  "dynamodb:Query",
                  "dynamodb:UpdateItem"
                ],
                resources: [
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/Feedback",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/Events",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/SchoolActions",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/TeacherAcknowledgments",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/Timetable",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/Users",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/Classes",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/StudentBehaviour",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/TeacherResources",
                  "arn:aws:dynamodb:ap-southeast-2:730335304134:table/Attendance"
                ]
              })
            ]
          })
        }
      }),
    });

      // Define the Lambda function URL resource
    const myFunctionUrl = myFunction.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE,
    });

    // Store the function URL for use by other stacks
    this.functionUrl = myFunctionUrl.url;
    
    // Define a CloudFormation output for your URL
    new cdk.CfnOutput(this, "svcUrl", {
      value: myFunctionUrl.url,
    });
  }
}
