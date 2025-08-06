import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";

import * as dynamodb from "aws-cdk-lib/aws-dynamodb";

export interface DatabaseStackProps extends cdk.StackProps {
    stackId: string;
}

export class DatabaseStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: DatabaseStackProps) {
    super(scope, id, props);

    // Users table
    const usersTable = new dynamodb.Table(this, "UsersTable", {
      partitionKey: { name: "userId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // change to RETAIN in production
      tableName: `${props.stackId}-Users`,
    });

    usersTable.addGlobalSecondaryIndex({
      indexName: "RoleIndex",
      partitionKey: { name: "role", type: dynamodb.AttributeType.STRING },
      projectionType: dynamodb.ProjectionType.ALL,
    });

    // Classes table
    const classesTable = new dynamodb.Table(this, "ClassesTable", {
      partitionKey: { name: "classId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      tableName: `${props.stackId}-Classes`,
    });

    // Classes table
    const eventsTable = new dynamodb.Table(this, "EventsTable", {
      partitionKey: { name: "eventId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      tableName: `${props.stackId}-Events`,
    });

    // Output table names (optional)
    new cdk.CfnOutput(this, "UsersTableName", {
      value: usersTable.tableName,
    });

    new cdk.CfnOutput(this, "ClassesTableName", {
      value: classesTable.tableName,
    });

    new cdk.CfnOutput(this, "EventsTableName", {
      value: eventsTable.tableName,
    });
  }
}
