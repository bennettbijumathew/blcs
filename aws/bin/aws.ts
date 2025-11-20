#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { BlcsAppStack } from "../lib/blcs-app-stack";

import { BlcsSvcStack } from "../lib/blcs-svc-stack";
import { cognitoStack } from "../lib/cognito-stack";
import { FeedbackStack } from "../lib/guardian/feedback-dynamo-db-stack";
import { BehaviorDynamoStack } from "../lib/guardian/student-behaviour-dynamo-db";
import { TeacherSchoolActionsDynamoDbStack } from "../lib/teacher/teacher-schoolactions-dynamo-db-stack";
import { TeacherResourcesStack } from "../lib/teacher/resources";
import { AttendanceStack } from "../lib/teacher/attendance-stack";
import { AdminBacklogStack } from "../lib/admin/backlog";
import { BlcsApiStack } from "../lib/blcs-api-stack";
import { ClassesStack } from "../lib/core/classes-stack";
import { EventsStack } from "../lib/core/events-stack";
import { UsersStack } from "../lib/core/users-stack";
import { TimetableStack } from "../lib/core/timetable-stack";
import { FckNatStack } from "../lib/moodle/fck-nat-stack";
import { MoodleFargateStack } from "../lib/moodle/moodle-fargate-stack";
import { MoodleEfsStack } from "../lib/moodle/moodle-efs-stack";
import { MoodleDbStack } from "../lib/moodle/moodle-db-stack";
import { IamUserStack } from "../lib/role/iam-user-stack";
import { IamDeploymentStack } from "../lib/iam-deployment-stack";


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
// Deploy service stack first to get the backend URL
const svcStack = new BlcsSvcStack(app, `${environment}-${stackId}-blcs-svc`, {
  stackName: `${environment}-${stackId}-blcs-svc`,
  env: envConfig,
  tags: defaultTags,
  description: "blcs service stack",
});

// Deploy frontend stack with backend URL
new BlcsAppStack(app, `${environment}-${stackId}-blcs-app`, {
  stackName: `${environment}-${stackId}-blcs-app`,
  env: envConfig,
  tags: defaultTags,
  description: "blcs app stack",
  backendUrl: svcStack.functionUrl,
});

// Add this after your BlcsAppStack and BlcsSvcStack creation
new BlcsApiStack(app, `${environment}-${stackId}-blcs-api-gateway`, {
  stackName: `${environment}-${stackId}-blcs-api`,
  env: envConfig,
  frontendUrl: "https://7g42i45wcbar2czds4pbgax6bm0weqth.lambda-url.ap-southeast-2.on.aws/",
  backendUrl: "https://qtk64vufbuqmuojgkf4udtjsli0oikln.lambda-url.ap-southeast-2.on.aws/",
  tags: defaultTags,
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

new AttendanceStack(
  app,
  `${environment}-${stackId}-attendance`,
  {
    stackName: `${environment}-${stackId}-attendance`,
    env: envConfig,
    tags: defaultTags,
    description: "Attendance DynamoDB stack for teacher attendance tracking",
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



new ClassesStack(
  app,
  `${environment}-${stackId}-classes`,
  {
    stackName: `${environment}-${stackId}-classes`,
    env: envConfig,
    tags: defaultTags,
    description: "Classes DynamoDB stack for zoom sessions and class data",
  }
);

new EventsStack(
  app,
  `${environment}-${stackId}-events`,
  {
    stackName: `${environment}-${stackId}-events`,
    env: envConfig,
    tags: defaultTags,
    description: "Events DynamoDB stack for events and consent management",
  }
);

new UsersStack(
  app,
  `${environment}-${stackId}-users`,
  {
    stackName: `${environment}-${stackId}-users`,
    env: envConfig,
    tags: defaultTags,
    description: "Users DynamoDB stack for user management",
  }
);

new TimetableStack(
  app,
  `${environment}-${stackId}-timetable`,
  {
    stackName: `${environment}-${stackId}-timetable`,
    env: envConfig,
    tags: defaultTags,
    description: "Timetable DynamoDB stack for class scheduling",
  }
);



new cognitoStack(app, `${environment}-${stackId}-blcs-cognito`, {
  stackName: `${environment}-${stackId}-blcs-cognito`,
  env: envConfig,
  tags: defaultTags,
  description: "blcs cognito stack",
});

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

// ✅ IAM Deployment Stack (Deploy this first with root account)
new IamDeploymentStack(app, `${environment}-${stackId}-iam-deployment`, {
  stackName: `${environment}-${stackId}-iam-deployment`,
  env: envConfig,
  tags: defaultTags,
  description: "IAM users for CDK deployment and GitHub Actions",
});


