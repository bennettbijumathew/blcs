import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class ZoomSessionsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create ZoomSessions DynamoDB table
    const zoomSessionsTable = new dynamodb.Table(this, 'ZoomSessionsTable', {
      tableName: 'ZoomSessions',
      partitionKey: {
        name: 'ID',
        type: dynamodb.AttributeType.STRING,
      },
      sortKey: {
        name: 'METADATA',
        type: dynamodb.AttributeType.STRING,
      },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // Use RETAIN for production
    });

    // Output the table name
    new cdk.CfnOutput(this, 'ZoomSessionsTableName', {
      value: zoomSessionsTable.tableName,
      description: 'Name of the ZoomSessions DynamoDB table',
    });
  }
}