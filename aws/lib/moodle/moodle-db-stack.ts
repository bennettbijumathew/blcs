import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as rds from "aws-cdk-lib/aws-rds";
import * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";

export interface MoodleDbStackProps extends cdk.StackProps {
  vpc: ec2.IVpc;
}

export class MoodleDbStack extends cdk.Stack {
  public readonly dbCluster: rds.DatabaseCluster;
  public readonly dbSecret: secretsmanager.ISecret;
  public readonly dbSecurityGroup: ec2.SecurityGroup;

  constructor(scope: Construct, id: string, props: MoodleDbStackProps) {
    super(scope, id, props);

    const { vpc } = props;

    // Security group
    const dbSecurityGroup = new ec2.SecurityGroup(this, "MoodleDbSG", {
      vpc,
      description: "Security group for Moodle Aurora DB",
      allowAllOutbound: true,
    });

    // Allow PostgreSQL access from VPC
    dbSecurityGroup.addIngressRule(
      ec2.Peer.ipv4(vpc.vpcCidrBlock),
      ec2.Port.tcp(5432),
      "Allow PostgreSQL access from VPC"
    );
    
    // Allow all traffic from VPC for debugging
    dbSecurityGroup.addIngressRule(
      ec2.Peer.ipv4(vpc.vpcCidrBlock),
      ec2.Port.allTraffic(),
      "Allow all traffic from VPC"
    );

    // Secret for credentials
    const dbSecret = new secretsmanager.Secret(this, "MoodleDbSecret", {
      secretName: "moodle-db-credentials",
      generateSecretString: {
        secretStringTemplate: JSON.stringify({ username: "moodleuser" }),
        generateStringKey: "password",
        excludePunctuation: true,
      },
    });

    // Aurora Serverless v2 Cluster with PostgreSQL
    const dbCluster = new rds.DatabaseCluster(this, "MoodleAuroraCluster", {
      engine: rds.DatabaseClusterEngine.auroraPostgres({
        version: rds.AuroraPostgresEngineVersion.VER_15_4,
      }),
      credentials: rds.Credentials.fromSecret(dbSecret),
      writer: rds.ClusterInstance.serverlessV2("Writer"),
      serverlessV2MinCapacity: 0.5,
      serverlessV2MaxCapacity: 2,
      vpc,
      securityGroups: [dbSecurityGroup],
      defaultDatabaseName: "moodle_fresh",
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    this.dbCluster = dbCluster;
    this.dbSecret = dbSecret;
    this.dbSecurityGroup = dbSecurityGroup;

    new cdk.CfnOutput(this, "MoodleDbEndpoint", {
      value: dbCluster.clusterEndpoint.hostname,
    });

    new cdk.CfnOutput(this, "MoodleDbSecretName", {
      value: dbSecret.secretName,
    });
  }
}
