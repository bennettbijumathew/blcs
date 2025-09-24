import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as ecs from "aws-cdk-lib/aws-ecs";
import * as ecsPatterns from "aws-cdk-lib/aws-ecs-patterns";
import * as efs from "aws-cdk-lib/aws-efs";
import * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";
import * as rds from "aws-cdk-lib/aws-rds";

export interface MoodleFargateStackProps extends cdk.StackProps {
  vpc: ec2.IVpc;
  fileSystem: efs.IFileSystem;
  accessPoint: efs.IAccessPoint;
}

export class MoodleFargateStack extends cdk.Stack {
  public readonly fargateSecurityGroup: ec2.SecurityGroup;
  private taskDefinition: ecs.FargateTaskDefinition;

  constructor(scope: Construct, id: string, props: MoodleFargateStackProps) {
    super(scope, id, props);

    const {
      vpc,
      fileSystem,
      accessPoint,
    } = props;

    // Security group for Fargate service
    const fargateSecurityGroup = new ec2.SecurityGroup(this, "MoodleFargateSG", {
      vpc,
      description: "Security group for Moodle Fargate service",
      allowAllOutbound: true,
    });

    this.fargateSecurityGroup = fargateSecurityGroup;

    // ECS Cluster
    const cluster = new ecs.Cluster(this, "MoodleCluster", {
      vpc,
      clusterName: "moodle-cluster",
    });

    // Fargate Task Definition
    const taskDef = new ecs.FargateTaskDefinition(this, "MoodleTaskDef", {
      memoryLimitMiB: 2048,
      cpu: 1024,
    });

    // Grant EFS permissions to task role
    fileSystem.grantRootAccess(taskDef.taskRole);

    this.taskDefinition = taskDef;

    // Mount EFS
    taskDef.addVolume({
      name: "MoodleEfsVolume",
      efsVolumeConfiguration: {
        fileSystemId: fileSystem.fileSystemId,
        transitEncryption: "ENABLED",
        authorizationConfig: {
          accessPointId: accessPoint.accessPointId,
          iam: "ENABLED",
        },
      },
    });

    // Import database secret by name
    const dbSecret = secretsmanager.Secret.fromSecretNameV2(
      this,
      "ImportedMoodleDbSecret",
      "moodle-db-credentials"
    );

    // Moodle container
    const container = taskDef.addContainer("MoodleContainer", {
      image: ecs.ContainerImage.fromRegistry("bitnami/moodle:4.4"),
      logging: ecs.LogDrivers.awsLogs({ streamPrefix: "moodle" }),
      environment: {
        MOODLE_DATABASE_TYPE: "mysqli",
        MOODLE_DATABASE_HOST: "10.0.2.57",
        MOODLE_DATABASE_NAME: "moodle",
        MOODLE_DATABASE_USER: "moodleuser",
        MOODLE_DATABASE_PORT_NUMBER: "3306",
        ALLOW_EMPTY_PASSWORD: "no",
        MOODLE_SKIP_INSTALL: "no",
        BITNAMI_DEBUG: "true",
        MOODLE_USERNAME: "admin",
        MOODLE_PASSWORD: "bitnami123",
        MOODLE_EMAIL: "admin@example.com",
        MOODLE_DATA_DIR: "/bitnami/moodledata",
      },
      secrets: {
        MOODLE_DATABASE_PASSWORD: ecs.Secret.fromSecretsManager(
          dbSecret,
          "password"
        ),
      },
    });

    container.addPortMappings({
      containerPort: 80,
      protocol: ecs.Protocol.TCP,
    });

    container.addMountPoints({
      containerPath: "/bitnami/moodledata",
      sourceVolume: "MoodleEfsVolume",
      readOnly: false,
    });

    // Fargate Service
    new ecsPatterns.ApplicationLoadBalancedFargateService(
      this,
      "MoodleService",
      {
        cluster,
        taskDefinition: taskDef,
        desiredCount: 1,
        publicLoadBalancer: true,
        assignPublicIp: true,
        securityGroups: [fargateSecurityGroup],
        taskSubnets: {
          subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS,
        },
        healthCheckGracePeriod: cdk.Duration.minutes(15),
        listenerPort: 80,
      }
    );

    new cdk.CfnOutput(this, "MoodleServiceEndpoint", {
      value: `http://${cluster.clusterName}`,
    });
  }

  public updateDatabaseConfig(dbCluster: rds.IDatabaseCluster, dbSecret: secretsmanager.ISecret) {
    // This method can be used to update the task definition with database info
    // For now, we'll handle this through stack dependencies
  }
}
