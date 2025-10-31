import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class ClassesStack extends cdk.Stack {
  public readonly table: dynamodb.Table;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.table = new dynamodb.Table(this, 'ClassesTable', {
      tableName: 'Classes',
      partitionKey: {
        name: 'ID',
        type: dynamodb.AttributeType.STRING,
      },
      sortKey: {
        name: 'METADATA',
        type: dynamodb.AttributeType.STRING,
      },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    new cdk.CfnOutput(this, 'ClassesTableName', {
      value: this.table.tableName,
      description: 'Name of the Classes DynamoDB table',
    });
  }
}