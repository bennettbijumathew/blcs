import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import { SsmStringParameter } from "./constructs/ssm";
import path = require("path");
import * as cognito from "aws-cdk-lib/aws-cognito";
import * as iam from "aws-cdk-lib/aws-iam";

export class cognitoStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    //cognito
    const pool = new cdk.aws_cognito.UserPool(this, "myuserpool", {
      userPoolName: "blcs-UserPool-Prod",
      selfSignUpEnabled: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      // Enable automatic email verification
      autoVerify: {
        email: true,
      },
      // Configure email verification settings
      userVerification: {
        emailSubject: 'BLCS - Verify your email address',
        emailBody: 'Hello,\n\nPlease verify your email address by clicking the link below:\n\n{##Verify Email##}\n\nThank you,\nBLCS Team',
        emailStyle: cognito.VerificationEmailStyle.LINK,
      },
      // Configure account recovery
      accountRecovery: cognito.AccountRecovery.EMAIL_ONLY,
    });

    // Create user groups
    const adminGroup = new cognito.CfnUserPoolGroup(this, "AdminGroup", {
      userPoolId: pool.userPoolId,
      groupName: "admin",
      description: "Admin users with full system access",
    });

    const guardianGroup = new cognito.CfnUserPoolGroup(this, "GuardianGroup", {
      userPoolId: pool.userPoolId,
      groupName: "guardian",
      description: "Guardian users with access to their children's information",
    });

    const studentGroup = new cognito.CfnUserPoolGroup(this, "StudentGroup", {
      userPoolId: pool.userPoolId,
      groupName: "student",
      description: "Student users with access to their own information",
    });

    const teacherGroup = new cognito.CfnUserPoolGroup(this, "TeacherGroup", {
      userPoolId: pool.userPoolId,
      groupName: "teacher",
      description: "Teacher users with access to class management",
    });

    const client = pool.addClient("customer-app-client", {
      authFlows: {
        userPassword: true,
        userSrp: true,
      },
      oAuth: {
        callbackUrls: ["http://localhost:3000/login"],
        logoutUrls: ["http://localhost:3000/home"],
        flows: {
          authorizationCodeGrant: true,
        },
      },
      // if things break remove the 3 values below
      accessTokenValidity: cdk.Duration.hours(7),
      idTokenValidity: cdk.Duration.hours(7),
      refreshTokenValidity: cdk.Duration.hours(7),
    });
    const clientId = client.userPoolClientId;
    const poolId = pool.userPoolId;
    const userPoolProviderName = `cognito-idp.${cdk.Aws.REGION}.amazonaws.com/${poolId}`;

    const identityPool = new cognito.CfnIdentityPool(this, "MyIdentityPool", {
      allowUnauthenticatedIdentities: false,
      cognitoIdentityProviders: [
        {
          clientId: clientId,
          providerName: userPoolProviderName,
        },
      ],
    });
    const identityPoolId = identityPool.ref;
    //client
    
    const authenticatedRole = new iam.Role(this, "CognitoDefaultAuthenticatedRole", {
      assumedBy: new iam.FederatedPrincipal(
        "cognito-identity.amazonaws.com",
        {
          StringEquals: { "cognito-identity.amazonaws.com:aud": identityPoolId },
          "ForAnyValue:StringLike": { "cognito-identity.amazonaws.com:amr": "authenticated" },
        },
        "sts:AssumeRoleWithWebIdentity"
      ),
    });

    const unauthenticatedRole = new iam.Role(this, "CognitoDefaultUnauthenticatedRole", {
      assumedBy: new iam.FederatedPrincipal(
        "cognito-identity.amazonaws.com",
        {
          StringEquals: { "cognito-identity.amazonaws.com:aud": identityPoolId },
          "ForAnyValue:StringLike": { "cognito-identity.amazonaws.com:amr": "unauthenticated" },
        },
        "sts:AssumeRoleWithWebIdentity"
      ),
    });

    authenticatedRole.addToPolicy(
      new iam.PolicyStatement({
        actions: ["dynamodb:GetItem", "dynamodb:Query"],
        resources: ["arn:aws:dynamodb:ap-southeast-2:730335304134:table/Users/*"],
      })
    );


     const roleAttachment = new cognito.CfnIdentityPoolRoleAttachment(this, "IdentityPoolRoleAttachment", {
      identityPoolId: identityPool.ref,
      roles: {
        authenticated: authenticatedRole.roleArn,
        unauthenticated: unauthenticatedRole.roleArn,
      },
    });

    roleAttachment.addDependency(identityPool);

    // Create test users with permanent passwords
    const adminUser = new cognito.CfnUserPoolUser(this, "AdminUser", {
      userPoolId: pool.userPoolId,
      username: "admin",
      messageAction: "SUPPRESS",
    });

    const guardianUser = new cognito.CfnUserPoolUser(this, "GuardianUser", {
      userPoolId: pool.userPoolId,
      username: "guardian",
      messageAction: "SUPPRESS",
    });

    const studentUser = new cognito.CfnUserPoolUser(this, "StudentUser", {
      userPoolId: pool.userPoolId,
      username: "student",
      messageAction: "SUPPRESS",
    });

    const teacherUser = new cognito.CfnUserPoolUser(this, "TeacherUser", {
      userPoolId: pool.userPoolId,
      username: "teacher",
      messageAction: "SUPPRESS",
    });

    // Custom resource to set permanent passwords
    const setPasswordsFunction = new cdk.aws_lambda.Function(this, "SetPasswordsFunction", {
      runtime: cdk.aws_lambda.Runtime.NODEJS_LATEST,
      handler: "index.handler",
      code: cdk.aws_lambda.Code.fromInline(`
        const { CognitoIdentityProviderClient, AdminSetUserPasswordCommand } = require('@aws-sdk/client-cognito-identity-provider');
        const { send, SUCCESS, FAILED } = require('cfn-response');
        
        exports.handler = async (event, context) => {
          try {
            if (event.RequestType === 'Create' || event.RequestType === 'Update') {
              const client = new CognitoIdentityProviderClient({ region: process.env.AWS_REGION });
              const userPoolId = event.ResourceProperties.UserPoolId;
              const users = ['admin', 'guardian', 'student', 'teacher'];
              
              for (const username of users) {
                await client.send(new AdminSetUserPasswordCommand({
                  UserPoolId: userPoolId,
                  Username: username,
                  Password: 'Testing123!',
                  Permanent: true
                }));
              }
            }
            await send(event, context, SUCCESS);
          } catch (error) {
            console.error(error);
            await send(event, context, FAILED);
          }
        };
      `),
      initialPolicy: [
        new iam.PolicyStatement({
          actions: ['cognito-idp:AdminSetUserPassword'],
          resources: [pool.userPoolArn]
        })
      ]
    });

    new cdk.CustomResource(this, "SetPasswordsCustomResource", {
      serviceToken: setPasswordsFunction.functionArn,
      properties: {
        UserPoolId: pool.userPoolId
      }
    });

    // Add users to groups (with dependencies)
    const adminUserToGroup = new cognito.CfnUserPoolUserToGroupAttachment(this, "AdminUserToGroup", {
      userPoolId: pool.userPoolId,
      username: adminUser.username!,
      groupName: adminGroup.groupName!,
    });
    adminUserToGroup.addDependency(adminUser);
    adminUserToGroup.addDependency(adminGroup);

    const guardianUserToGroup = new cognito.CfnUserPoolUserToGroupAttachment(this, "GuardianUserToGroup", {
      userPoolId: pool.userPoolId,
      username: guardianUser.username!,
      groupName: guardianGroup.groupName!,
    });
    guardianUserToGroup.addDependency(guardianUser);
    guardianUserToGroup.addDependency(guardianGroup);

    const studentUserToGroup = new cognito.CfnUserPoolUserToGroupAttachment(this, "StudentUserToGroup", {
      userPoolId: pool.userPoolId,
      username: studentUser.username!,
      groupName: studentGroup.groupName!,
    });
    studentUserToGroup.addDependency(studentUser);
    studentUserToGroup.addDependency(studentGroup);

    const teacherUserToGroup = new cognito.CfnUserPoolUserToGroupAttachment(this, "TeacherUserToGroup", {
      userPoolId: pool.userPoolId,
      username: teacherUser.username!,
      groupName: teacherGroup.groupName!,
    });
    teacherUserToGroup.addDependency(teacherUser);
    teacherUserToGroup.addDependency(teacherGroup);

    new SsmStringParameter(this, "IdentityPoolIdParam", {
      name: "IdentityPoolId",
      value: identityPoolId,
    });
    new SsmStringParameter(this, "clientIdParam", {
      name: "clientId",
      value: clientId,
    });

    new SsmStringParameter(this, "userPoolIdParam", {
      name: "userPoolId",
      value: poolId,
    });

    new SsmStringParameter(this, "providerNameParam", {
      name: "providerName",
      value: userPoolProviderName,
    });
  }
}
