import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as rds from "aws-cdk-lib/aws-rds";
import * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";

export interface DatabaseStackProps extends cdk.StackProps {
  stackId: string;
}

export class DatabaseStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: DatabaseStackProps) {
    super(scope, id, props);

    const vpc = new ec2.Vpc(this, "DatabaseVpc", { maxAzs: 2 });

    const dbSecret = new secretsmanager.Secret(this, "DBSecret", {
      secretName: `${props.stackId}-DBCredentials`,
      generateSecretString: {
        secretStringTemplate: JSON.stringify({ username: "blcs" }),
        generateStringKey: "password",
        excludePunctuation: true,
      },
    });

    const cluster = new rds.DatabaseCluster(this, "AuroraServerlessCluster", {
      clusterIdentifier: `${props.stackId}-AuroraCluster`,
      engine: rds.DatabaseClusterEngine.auroraPostgres({
        version: rds.AuroraPostgresEngineVersion.VER_17_4, // <-- use 16.1 or 17.4
      }),
      credentials: rds.Credentials.fromSecret(dbSecret),
      defaultDatabaseName: "AppDatabase",
      writer: rds.ClusterInstance.serverlessV2("writer"),
      vpc,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // use RETAIN in prod
    });

    new cdk.CfnOutput(this, "DatabaseEndpoint", {
      value: cluster.clusterEndpoint.hostname,
    });
    new cdk.CfnOutput(this, "DatabaseSecretArn", {
      value: dbSecret.secretArn,
    });
  }
}
