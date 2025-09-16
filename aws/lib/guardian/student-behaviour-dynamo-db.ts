import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";

export class BehaviorDynamoStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    new dynamodb.Table(this, "StudentBehaviorTable", {
      tableName: "StudentBehavior",
      partitionKey: { name: "studentId", type: dynamodb.AttributeType.STRING },
      sortKey: { name: "recordDate", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST, // serverless friendly
      removalPolicy: cdk.RemovalPolicy.DESTROY, // safe for dev, change to RETAIN in prod
    });
  }
}
