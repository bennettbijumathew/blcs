import * as cdk from 'aws-cdk-lib';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class IamDeploymentStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // CDK Deployment User
    const cdkDeploymentUser = new iam.User(this, 'CDKDeploymentUser', {
      userName: 'blcs-cdk-deployment-user',
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('PowerUserAccess'),
      ],
    });

    // Comprehensive IAM permissions for BLCS project deployment
    const cdkIamPolicy = new iam.Policy(this, 'CDKIamPolicy', {
      policyName: 'BLCS-CDK-IAM-Policy',
      statements: [
        // IAM permissions for service roles
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'iam:CreateRole',
            'iam:DeleteRole',
            'iam:GetRole',
            'iam:PassRole',
            'iam:AttachRolePolicy',
            'iam:DetachRolePolicy',
            'iam:PutRolePolicy',
            'iam:DeleteRolePolicy',
            'iam:GetRolePolicy',
            'iam:CreateInstanceProfile',
            'iam:DeleteInstanceProfile',
            'iam:AddRoleToInstanceProfile',
            'iam:RemoveRoleFromInstanceProfile',
            'iam:TagRole',
            'iam:UntagRole',
            'iam:ListRoles',
            'iam:ListAttachedRolePolicies',
            'iam:CreateUser',
            'iam:DeleteUser',
            'iam:GetUser',
            'iam:CreateAccessKey',
            'iam:DeleteAccessKey',
            'iam:ListAccessKeys',
          ],
          resources: ['*'],
        }),
        // ECS/Fargate permissions for Moodle
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'ecs:*',
            'ecr:*',
            'logs:CreateLogGroup',
            'logs:CreateLogStream',
            'logs:PutLogEvents',
            'logs:DescribeLogGroups',
            'logs:DescribeLogStreams',
          ],
          resources: ['*'],
        }),
        // RDS/Aurora permissions for databases
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'rds:*',
            'rds-db:connect',
          ],
          resources: ['*'],
        }),
        // EFS permissions for Moodle file storage
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'elasticfilesystem:*',
          ],
          resources: ['*'],
        }),
        // Application Load Balancer permissions
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'elasticloadbalancing:*',
          ],
          resources: ['*'],
        }),
        // Certificate Manager for SSL
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'acm:*',
          ],
          resources: ['*'],
        }),
        // Route53 for DNS
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'route53:*',
          ],
          resources: ['*'],
        }),
        // Secrets Manager for database credentials
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'secretsmanager:*',
          ],
          resources: ['*'],
        }),
        // Systems Manager Parameter Store
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: [
            'ssm:GetParameter',
            'ssm:GetParameters',
            'ssm:PutParameter',
            'ssm:DeleteParameter',
            'ssm:GetParametersByPath',
          ],
          resources: ['*'],
        }),
      ],
    });

    cdkIamPolicy.attachToUser(cdkDeploymentUser);

    // Create access keys
    const accessKey = new iam.AccessKey(this, 'CDKDeploymentAccessKey', {
      user: cdkDeploymentUser,
    });

    // GitHub Actions User (if using CI/CD)
    const githubActionsUser = new iam.User(this, 'GitHubActionsUser', {
      userName: 'blcs-github-actions-user',
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('PowerUserAccess'),
      ],
    });

    githubActionsUser.attachInlinePolicy(cdkIamPolicy);

    const githubAccessKey = new iam.AccessKey(this, 'GitHubActionsAccessKey', {
      user: githubActionsUser,
    });

    // Outputs
    new cdk.CfnOutput(this, 'CDKDeploymentUserName', {
      value: cdkDeploymentUser.userName,
      description: 'CDK Deployment User Name',
    });

    new cdk.CfnOutput(this, 'CDKDeploymentAccessKeyId', {
      value: accessKey.accessKeyId,
      description: 'CDK Deployment Access Key ID',
    });

    new cdk.CfnOutput(this, 'CDKDeploymentSecretAccessKey', {
      value: accessKey.secretAccessKey.unsafeUnwrap(),
      description: 'CDK Deployment Secret Access Key (Store Securely!)',
    });

    new cdk.CfnOutput(this, 'GitHubActionsUserName', {
      value: githubActionsUser.userName,
      description: 'GitHub Actions User Name',
    });

    new cdk.CfnOutput(this, 'GitHubActionsAccessKeyId', {
      value: githubAccessKey.accessKeyId,
      description: 'GitHub Actions Access Key ID',
    });

    new cdk.CfnOutput(this, 'GitHubActionsSecretAccessKey', {
      value: githubAccessKey.secretAccessKey.unsafeUnwrap(),
      description: 'GitHub Actions Secret Access Key (Store Securely!)',
    });
  }
}