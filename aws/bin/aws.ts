#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { BlcsAppStack } from "../lib/blcs-app-stack";
import { DatabaseStack } from "../lib/aurora-db-stack";
import { BlcsSvcStack } from "../lib/blcs-svc-stack";
import { cognitoStack } from "../lib/cognito-stack";
import { FeedbackStack } from "../lib/guardian/feedback-dynamo-db-stack";
import { BehaviorDynamoStack } from "../lib/guardian/student-behaviour-dynamo-db";
import { TeacherSchoolActionsDynamoDbStack } from "../lib/teacher/teacher-schoolactions-dynamo-db-stack";
import { TeacherResourcesStack } from "../lib/teacher/resources";
import { AdminBacklogStack } from "../lib/admin/backlog";
import { FckNatStack } from "../lib/moodle/fck-nat-stack";
import { MoodleFargateStack } from "../lib/moodle/moodle-fargate-stack";
import { MoodleEfsStack } from "../lib/moodle/moodle-efs-stack";
import { MoodleDbStack } from "../lib/moodle/moodle-db-stack";
import { IamUserStack } from "../lib/role/iam-user-stack";
import * as ec2 from "aws-cdk-lib/aws-ec2";

const app = new cdk.App();

// ===== Validate environment =====
const stackId = process.env.STACK_ID;
const environment = process.env.ENVIRONMENT;

if (!stackId) throw new Error("STACK_ID environment variable is not set");
if (!environment)
  throw new Error("ENVIRONMENT environment variable is not set");

const validEnvironments = ["dev", "tst", "prd"];
if (!validEnvironments.includes(environment)) {
  throw new Error("ENVIRONMENT must be one of 'dev', 'tst', or 'prd'");
}

// ===== Tags =====
const defaultTags = {
  Owner: "Joono",
  Project: "blcs",
  Environment: environment,
};

const envConfig = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION,
};

// ===== Core Stacks =====
new BlcsAppStack(app, `${environment}-${stackId}-blcs-app`, {
  stackName: `${environment}-${stackId}-blcs-app`,
  env: envConfig,
  tags: defaultTags,
  description: "blcs app stack",
});

new FeedbackStack(app, `${environment}-${stackId}-blcs-feedback`, {
  stackName: `${environment}-${stackId}-blcs-feedback`,
  env: envConfig,
  tags: defaultTags,
  description: "blcs feedback db stack",
});

new BehaviorDynamoStack(
  app,
  `${environment}-${stackId}-blcs-behaviour-dynamo-db`,
  {
    stackName: `${environment}-${stackId}-blcs-behaviour-dynamo-db`,
    env: envConfig,
    tags: defaultTags,
    description: "blcs behaviour db stack",
  }
);

new TeacherSchoolActionsDynamoDbStack(
  app,
  `${environment}-${stackId}-teacher-schoolactions-db`,
  {
    stackName: `${environment}-${stackId}-teacher-schoolactions-db`,
    env: envConfig,
    tags: defaultTags,
    description: "Teacher school actions db stack",
  }
);

new TeacherResourcesStack(
  app,
  `${environment}-${stackId}-teacher-resources`,
  {
    stackName: `${environment}-${stackId}-teacher-resources`,
    env: envConfig,
    tags: defaultTags,
    description: "Teacher resources S3 and DynamoDB stack",
  }
);

new AdminBacklogStack(
  app,
  `${environment}-${stackId}-admin-backlog`,
  {
    stackName: `${environment}-${stackId}-admin-backlog`,
    env: envConfig,
    tags: defaultTags,
    description: "Admin backlog S3 and DynamoDB stack",
  }
);

new DatabaseStack(app, `${environment}-${stackId}-blcs-db`, {
  stackId,
  stackName: `${environment}-${stackId}-blcs-db`,
  env: envConfig,
  tags: defaultTags,
  description: "blcs database stack",
});

new cognitoStack(app, `${environment}-${stackId}-blcs-cognito`, {
  stackName: `${environment}-${stackId}-blcs-cognito`,
  env: envConfig,
  tags: defaultTags,
  description: "blcs cognito stack",
});

// Temporarily commented out until zip file is ready
// new BlcsSvcStack(app, `${environment}-${stackId}-blcs-svc`, {
//   stackName: `${environment}-${stackId}-blcs-svc`,
//   env: envConfig,
//   tags: defaultTags,
//   description: "blcs service stack",
// });

// ===== Moodle Infrastructure =====
const fckNatStack = new FckNatStack(
  app,
  `${environment}-${stackId}-moodle-nat`,
  {
    stackName: `${environment}-${stackId}-moodle-nat`,
    env: envConfig,
    tags: defaultTags,
    description: "Moodle NAT Gateway VPC stack",
  }
);

const efsStack = new MoodleEfsStack(
  app,
  `${environment}-${stackId}-moodle-efs`,
  {
    stackName: `${environment}-${stackId}-moodle-efs`,
    vpc: fckNatStack.vpc,
    env: envConfig,
    tags: defaultTags,
    description: "Moodle EFS stack",
  }
);

// ✅ Moodle Fargate Stack (without DB initially)
const fargateStack = new MoodleFargateStack(app, `${environment}-${stackId}-moodle-fargate`, {
  stackName: `${environment}-${stackId}-moodle-fargate`,
  vpc: fckNatStack.vpc,
  fileSystem: efsStack.fileSystem,
  accessPoint: efsStack.accessPoint,
  env: envConfig,
  tags: defaultTags,
  description: "Moodle ECS Fargate service",
});

// ✅ Moodle DB Stack
const dbStack = new MoodleDbStack(app, `${environment}-${stackId}-moodle-db`, {
  stackName: `${environment}-${stackId}-moodle-db`,
  vpc: fckNatStack.vpc,
  env: envConfig,
  tags: defaultTags,
  description: "Moodle Aurora DB stack",
});

// ✅ IAM User Stack
new IamUserStack(app, `${environment}-${stackId}-iam-user`, {
  stackName: `${environment}-${stackId}-iam-user`,
  env: envConfig,
  tags: defaultTags,
  description: "IAM User for blcs-AWS-Role",
});
