# IAM Deployment Setup Guide

## Overview
This guide explains how to set up IAM users for CDK deployment without using the root account, following AWS security best practices.

## Quick Setup

### 1. Deploy IAM Stack (Using Root Account - One Time Only)
```bash
cd aws
# Set environment variables
export STACK_ID=BLCS
export ENVIRONMENT=dev

# Deploy the IAM stack
npx cdk deploy dev-BLCS-iam-deployment
```

### 2. Configure AWS Profile with New User
```bash
# Use the outputs from the CDK deployment
aws configure --profile blcs-deployment
# Enter Access Key ID and Secret from CDK outputs
```

### 3. Switch to New Profile for All Future Deployments
```bash
export AWS_PROFILE=blcs-deployment
npx cdk deploy --all
```

## Required IAM Permissions

### Core CDK Permissions
The deployment user needs these permission categories:

#### 1. **PowerUserAccess** (AWS Managed Policy)
- Provides full access to AWS services except IAM user/group/role/policy management
- Covers: EC2, S3, Lambda, DynamoDB, CloudFormation, etc.

#### 2. **Additional IAM Permissions** (Custom Policy)
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "iam:CreateRole",
        "iam:DeleteRole",
        "iam:GetRole",
        "iam:PassRole",
        "iam:AttachRolePolicy",
        "iam:DetachRolePolicy",
        "iam:PutRolePolicy",
        "iam:DeleteRolePolicy",
        "iam:GetRolePolicy",
        "iam:CreateInstanceProfile",
        "iam:DeleteInstanceProfile",
        "iam:AddRoleToInstanceProfile",
        "iam:RemoveRoleFromInstanceProfile",
        "iam:TagRole",
        "iam:UntagRole"
      ],
      "Resource": "*"
    }
  ]
}
```

## BLCS Project Services Covered

The deployment user has permissions for all BLCS project components:

### Core Application Services
- **Frontend**: S3, CloudFront (Next.js app)
- **Backend**: Lambda, API Gateway (Express.js API)
- **Database**: DynamoDB tables (events, users, classes, etc.)
- **Authentication**: Cognito User Pools and Identity Pools
- **File Storage**: S3 buckets for resources and backlog

### Moodle Infrastructure
- **Container Service**: ECS Fargate, ECR repositories
- **Database**: RDS Aurora PostgreSQL
- **File System**: EFS for persistent Moodle data
- **Load Balancing**: Application Load Balancer
- **SSL Certificates**: ACM for HTTPS

### Networking & Security
- **VPC**: Custom VPC with NAT Gateway
- **DNS**: Route53 hosted zones
- **Secrets**: Secrets Manager for database credentials
- **Parameters**: Systems Manager Parameter Store
- **Monitoring**: CloudWatch Logs and metrics

### Service-Specific Permissions

#### Core Services
```json
{
  "DynamoDB": ["*"],
  "Lambda": ["*"],
  "S3": ["*"],
  "CloudFormation": ["*"],
  "Cognito": ["*"]
}
```

#### Moodle Infrastructure
```json
{
  "ECS": ["*"],
  "ECR": ["*"],
  "RDS": ["*"],
  "EFS": ["*"],
  "ELB": ["*"],
  "ACM": ["*"],
  "Route53": ["*"]
}
```

#### Security & Monitoring
```json
{
  "SecretsManager": ["*"],
  "SSM": ["GetParameter", "PutParameter", "DeleteParameter"],
  "CloudWatch": ["*"],
  "Logs": ["*"]
}
```

## Security Best Practices

### 1. **Principle of Least Privilege**
- Start with minimal permissions
- Add permissions as needed during deployment failures
- Remove unused permissions regularly

### 2. **Access Key Management**
- Store access keys securely (AWS Secrets Manager, GitHub Secrets)
- Rotate access keys regularly (every 90 days)
- Never commit access keys to version control

### 3. **MFA Enforcement**
```bash
# Enable MFA for the deployment user (optional but recommended)
aws iam enable-mfa-device --user-name blcs-cdk-deployment-user --serial-number arn:aws:iam::ACCOUNT:mfa/blcs-cdk-deployment-user --authentication-code1 123456 --authentication-code2 654321
```

### 4. **IP Restrictions** (Optional)
Add IP restrictions to the user policy:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Deny",
      "Action": "*",
      "Resource": "*",
      "Condition": {
        "IpAddress": {
          "aws:SourceIp": ["203.0.113.0/24", "198.51.100.0/24"]
        }
      }
    }
  ]
}
```

## GitHub Actions Setup

### 1. **Add Secrets to GitHub Repository**
```
AWS_ACCESS_KEY_ID: (from CDK output)
AWS_SECRET_ACCESS_KEY: (from CDK output)
AWS_DEFAULT_REGION: us-east-1
```

### 2. **GitHub Actions Workflow**
```yaml
name: Deploy CDK
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      
      - name: Install dependencies
        run: |
          cd aws
          npm install
      
      - name: Deploy CDK
        run: |
          cd aws
          npx cdk deploy --all --require-approval never
```

## Troubleshooting

### Common Permission Errors

#### 1. **CloudFormation Access Denied**
```bash
# Add CloudFormation permissions
aws iam attach-user-policy --user-name blcs-cdk-deployment-user --policy-arn arn:aws:iam::aws:policy/CloudFormationFullAccess
```

#### 2. **IAM PassRole Error**
```bash
# Ensure the user has iam:PassRole permission for service roles
```

#### 3. **S3 Bootstrap Bucket Issues**
```bash
# CDK needs S3 permissions for bootstrap bucket
npx cdk bootstrap --profile blcs-deployment
```

## Manual IAM User Creation (Alternative)

If you prefer to create the user manually:

1. **Create User**
   - Go to IAM Console → Users → Create User
   - Username: `blcs-cdk-deployment-user`
   - Access type: Programmatic access

2. **Attach Policies**
   - `PowerUserAccess` (AWS Managed)
   - Custom policy with IAM permissions (see above)

3. **Create Access Keys**
   - Go to Security credentials tab
   - Create access key
   - Store securely

## Cost Optimization

- Use `cdk destroy` to clean up unused stacks
- Monitor AWS costs regularly
- Set up billing alerts
- Use AWS Cost Explorer to track spending

## Support

For deployment issues:
1. Check CloudFormation console for detailed error messages
2. Verify IAM permissions match requirements
3. Ensure AWS CLI is configured correctly
4. Check CDK version compatibility