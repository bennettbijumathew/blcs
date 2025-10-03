import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as ecs from "aws-cdk-lib/aws-ecs";
import * as ecsPatterns from "aws-cdk-lib/aws-ecs-patterns";
import * as elbv2 from "aws-cdk-lib/aws-elasticloadbalancingv2";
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
      containerName: "moodle",
      image: ecs.ContainerImage.fromRegistry("php:8.1-apache"),
      memoryLimitMiB: 2048,
      logging: ecs.LogDrivers.awsLogs({ streamPrefix: "ecs-moodle" }),
      stopTimeout: cdk.Duration.seconds(120),
      command: [
        "sh", "-c",
"apt-get update && apt-get install -y wget unzip libzip-dev libpng-dev libjpeg-dev libfreetype6-dev libicu-dev libxml2-dev libonig-dev libpq-dev && docker-php-ext-configure gd --with-freetype --with-jpeg && docker-php-ext-install pgsql pdo pdo_pgsql zip gd intl soap exif && echo 'max_input_vars = 5000' >> /usr/local/etc/php/conf.d/moodle.ini && echo 'post_max_size = 512M' >> /usr/local/etc/php/conf.d/moodle.ini && echo 'upload_max_filesize = 512M' >> /usr/local/etc/php/conf.d/moodle.ini && wget https://download.moodle.org/download.php/direct/stable404/moodle-4.4.4.zip -O /tmp/moodle.zip && unzip /tmp/moodle.zip -d /var/www/ && mv /var/www/moodle/* /var/www/html/ && mkdir -p /var/www/moodledata && chown -R www-data:www-data /var/www/html /var/www/moodledata && apache2-foreground"
      ],

    });

    container.addPortMappings({
      containerPort: 80,
      protocol: ecs.Protocol.TCP,
    });

    container.addMountPoints({
      sourceVolume: "MoodleEfsVolume",
      containerPath: "/var/www/moodledata",
      readOnly: false,
    });

    // Fargate Service
    const service = new ecs.FargateService(this, "MoodleService", {
      cluster,
      taskDefinition: taskDef,
      desiredCount: 1,
      vpcSubnets: { subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS },
      enableECSManagedTags: true,
      maxHealthyPercent: 200,
      minHealthyPercent: 50,
      healthCheckGracePeriod: cdk.Duration.seconds(1800), // 30 minutes
      circuitBreaker: { rollback: true },
    });

    // Application Load Balancer
    const alb = new elbv2.ApplicationLoadBalancer(this, "MoodleALB", {
      vpc,
      internetFacing: true,
      vpcSubnets: { subnetType: ec2.SubnetType.PUBLIC },
    });

    const listener = alb.addListener("MoodleListener", {
      port: 80,
      protocol: elbv2.ApplicationProtocol.HTTP,
      open: true,
    });

    const targetGroup = listener.addTargets("MoodleTargets", {
      port: 80,
      targets: [
        service.loadBalancerTarget({
          containerName: "moodle",
          containerPort: 80,
          protocol: ecs.Protocol.TCP,
        }),
      ],
      healthCheck: {
        timeout: cdk.Duration.seconds(20),
        interval: cdk.Duration.seconds(300),
        healthyThresholdCount: 2,
        unhealthyThresholdCount: 10,
        path: "/",
        healthyHttpCodes: "200-399", //To avoid deadlock with multiple tasks
      },
    });

    new cdk.CfnOutput(this, "MoodleServiceEndpoint", {
      value: `http://${alb.loadBalancerDnsName}`,
    });
    
    new cdk.CfnOutput(this, "FargateSecurityGroupId", {
      value: fargateSecurityGroup.securityGroupId,
    });
  }

  public updateDatabaseConfig(dbCluster: rds.IDatabaseCluster, dbSecret: secretsmanager.ISecret) {
    // This method can be used to update the task definition with database info
    // For now, we'll handle this through stack dependencies
  }
}
