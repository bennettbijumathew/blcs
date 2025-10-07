import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class TeacherResourcesStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // S3 bucket for teacher resources
    const teacherResourcesBucket = new s3.Bucket(this, 'TeacherResourcesBucket', {
      bucketName: `teachers-resources-${this.account}-${this.region}`,
      versioned: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      publicReadAccess: true,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ACLS,
      cors: [{
        allowedMethods: [s3.HttpMethods.GET, s3.HttpMethods.POST, s3.HttpMethods.PUT],
        allowedOrigins: ['*'],
        allowedHeaders: ['*'],
      }],
    });

    // DynamoDB table for resource metadata
    const resourcesTable = new dynamodb.Table(this, 'ResourcesTable', {
      tableName: 'teacher-resources',
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Output bucket name and table name
    new cdk.CfnOutput(this, 'BucketName', {
      value: teacherResourcesBucket.bucketName,
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: resourcesTable.tableName,
    });
  }
}