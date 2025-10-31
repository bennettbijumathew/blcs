import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class TimetableStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Timetable table
    const timetableTable = new dynamodb.Table(this, 'TimetableTable', {
      tableName: 'Timetable',
      partitionKey: {
        name: 'classId',
        type: dynamodb.AttributeType.STRING,
      },
      sortKey: {
        name: 'date',
        type: dynamodb.AttributeType.STRING,
      },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Output the table name
    new cdk.CfnOutput(this, 'TimetableTableName', {
      value: timetableTable.tableName,
      description: 'Name of the Timetable DynamoDB table',
    });
  }
}