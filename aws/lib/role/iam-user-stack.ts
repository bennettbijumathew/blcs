import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as iam from "aws-cdk-lib/aws-iam";

export class IamUserStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create IAM user for client handover
    const user = new iam.User(this, "BlcsAwsRole", {
      userName: "blcs-AWS-Role",
      path: "/blcs/",
    });

    // Create access key
    const accessKey = new iam.AccessKey(this, "BlcsAccessKey", {
      user,
    });

    // Custom policy for BLCS project resources
    const blcsPolicy = new iam.Policy(this, "BlcsProjectPolicy", {
      policyName: "BlcsProjectAccess",
      statements: [
        // Full access to BLCS resources
        new iam.PolicyStatement({
          effect: iam.Effect.ALLOW,
          actions: ["*"],
          resources: ["*"],
          conditions: {
            StringEquals: {
              "aws:RequestedRegion": ["ap-southeast-2"]
            }
          }
        }),
        // Deny destructive IAM actions
        new iam.PolicyStatement({
          effect: iam.Effect.DENY,
          actions: [
            "iam:DeleteUser",
            "iam:DeleteRole",
            "iam:DeletePolicy",
            "iam:DetachUserPolicy",
            "iam:DetachRolePolicy"
          ],
          resources: ["*"]
        })
      ]
    });

    // Attach policy to user
    user.attachInlinePolicy(blcsPolicy);

    // Output the credentials for client handover
    new cdk.CfnOutput(this, "AccessKeyId", {
      value: accessKey.accessKeyId,
      description: "AWS_ACCESS_KEY_ID for client handover",
      exportName: `${this.stackName}-AccessKeyId`
    });

    new cdk.CfnOutput(this, "SecretAccessKey", {
      value: accessKey.secretAccessKey.unsafeUnwrap(),
      description: "AWS_SECRET_ACCESS_KEY for client handover (SENSITIVE)",
      exportName: `${this.stackName}-SecretAccessKey`
    });

    new cdk.CfnOutput(this, "UserName", {
      value: user.userName,
      description: "IAM User Name for client",
      exportName: `${this.stackName}-UserName`
    });

    new cdk.CfnOutput(this, "UserArn", {
      value: user.userArn,
      description: "IAM User ARN for reference",
      exportName: `${this.stackName}-UserArn`
    });

    new cdk.CfnOutput(this, "HandoverInstructions", {
      value: "Provide AccessKeyId and SecretAccessKey to client for AWS access",
      description: "Instructions for client handover"
    });
  }
}