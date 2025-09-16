#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { BlcsAppStack } from '../lib/blcs-app-stack';
import { DatabaseStack } from '../lib/aurora-db-stack';
import { BlcsSvcStack } from '../lib/blcs-svc-stack';
import { cognitoStack } from "../lib/cognito-stack";
import { FeedbackStack } from '../lib/guardian/feedback-dynamo-db-stack';
import { BehaviorDynamoStack } from '../lib/guardian/student-behaviour-dynamo-db';

const app = new cdk.App();
const stackId = process.env.STACK_ID;
const environment = process.env.ENVIRONMENT;

const validEnvionment = ["dev", "tst", "prd"].includes(environment as string);
if (stackId === undefined) {
  throw new Error("STACK_ID environment variable is not set");
};

if (environment === undefined) {
  throw new Error("ENVIRONMENT environment variable is not set");
} else if (!validEnvionment) {
    throw new Error("ENVIRONMENT must be one of 'dev', 'tst', or 'prd");
}

new BlcsAppStack(app, `${environment}-${stackId}-blcs-app`, {
  stackName: `${environment}-${stackId}-blcs-app`,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
  tags: {
    Owner: "Bryan",
    Project: "blcs",
    Environment: "dev",
  },
  description: "blcs db stack",

  /* If you don't specify 'env', this stack will be environment-agnostic.
   * Account/Region-dependent features and context lookups will not work,
   * but a single synthesized template can be deployed anywhere. */

  /* Uncomment the next line to specialize this stack for the AWS Account
   * and Region that are implied by the current CLI configuration. */
  // env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },

  /* Uncomment the next line if you know exactly what Account and Region you
   * want to deploy the stack to. */
  // env: { account: '123456789012', region: 'us-east-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
});
new FeedbackStack(app, `${environment}-${stackId}-blcs-feedback`, {
  stackName: `${environment}-${stackId}-blcs-feedback`,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
  tags: {
    Owner: "blcs",
    Project: "blcs",
    Environment: "dev",
  },
  description: "blcs db stack",


});

new BehaviorDynamoStack(
  app,
  `${environment}-${stackId}-blcs-behaviour-dynamo-db`,
  {
    stackName: `${environment}-${stackId}-blcs-behaviour-dynamo-db`,
    env: {
      account: process.env.CDK_DEFAULT_ACCOUNT,
      region: process.env.CDK_DEFAULT_REGION,
    },
    tags: {
      Owner: "blcs",
      Project: "blcs",
      Environment: "dev",
    },
    description: "blcs behaviour db stack",
  }
);
new DatabaseStack(app, `${environment}-${stackId}-blcs-db`, {
  stackId,
  stackName: `${environment}-${stackId}-blcs-db`,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
  tags: {
    Owner: "blcs",
    Project: "blcs",
    Environment: "dev",
  },
  description: "blcs db stack",
});

new cognitoStack(app, `${environment}-${stackId}-blcs-cognito`, {
  stackName: `${environment}-${stackId}-blcs-cognito`,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
  tags: {
    Owner: "Joono",
    Project: "blcs",
    Environment: environment!,
  },
  description: "blcs cognito stack",
});

new BlcsSvcStack(app, `${environment}-${stackId}-blcs-svc`, {
  stackName: `${environment}-${stackId}-blcs-svc`,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
  tags: {
    Owner: "Joono",
    Project: "blcs",
    Environment: environment!,
  },
  description: "blcs svc stack",
});
