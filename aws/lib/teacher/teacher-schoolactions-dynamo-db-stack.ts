import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class TeacherSchoolActionsDynamoDbStack extends cdk.Stack {
  public readonly table: dynamodb.Table;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.table = new dynamodb.Table(this, 'SchoolActionsTable', {
      tableName: 'SchoolActions',
      partitionKey: {
        name: 'id',
        type: dynamodb.AttributeType.STRING,
      },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // GSI for querying by priority
    this.table.addGlobalSecondaryIndex({
      indexName: 'priority-index',
      partitionKey: {
        name: 'priority',
        type: dynamodb.AttributeType.STRING,
      },
      sortKey: {
        name: 'createdAt',
        type: dynamodb.AttributeType.STRING,
      },
    });

    // Table for teacher acknowledgments
    new dynamodb.Table(this, 'TeacherAcknowledgmentsTable', {
      tableName: 'TeacherAcknowledgments',
      partitionKey: {
        name: 'actionId',
        type: dynamodb.AttributeType.STRING,
      },
      sortKey: {
        name: 'teacherId',
        type: dynamodb.AttributeType.STRING,
      },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });
  }
}