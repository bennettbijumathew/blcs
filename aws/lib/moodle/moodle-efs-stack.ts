import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as efs from "aws-cdk-lib/aws-efs";

export interface MoodleEfsStackProps extends cdk.StackProps {
  vpc: ec2.IVpc;
}

export class MoodleEfsStack extends cdk.Stack {
  public readonly fileSystem: efs.IFileSystem;
  public readonly accessPoint: efs.IAccessPoint;
  public readonly efsSecurityGroup: ec2.SecurityGroup;

  constructor(scope: Construct, id: string, props: MoodleEfsStackProps) {
    super(scope, id, props);

    const { vpc } = props;

    // Security group for EFS
    const efsSecurityGroup = new ec2.SecurityGroup(this, "MoodleEfsSG", {
      vpc,
      description: "Security group for Moodle EFS",
      allowAllOutbound: false,
    });

    // Allow NFS access from VPC
    efsSecurityGroup.addIngressRule(
      ec2.Peer.ipv4(vpc.vpcCidrBlock),
      ec2.Port.tcp(2049),
      "Allow NFS access from VPC"
    );

    const fileSystem = new efs.FileSystem(this, "MoodleEfs", {
      vpc,
      securityGroup: efsSecurityGroup,
      lifecyclePolicy: efs.LifecyclePolicy.AFTER_7_DAYS,
      outOfInfrequentAccessPolicy: efs.OutOfInfrequentAccessPolicy.AFTER_1_ACCESS,
      performanceMode: efs.PerformanceMode.GENERAL_PURPOSE,
      encrypted: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    const accessPoint = fileSystem.addAccessPoint("MoodleEfsAP", {
      path: "/moodle",
      createAcl: { ownerUid: "0", ownerGid: "0", permissions: "777" },
      posixUser: { uid: "0", gid: "0" },
    });

    this.fileSystem = fileSystem;
    this.accessPoint = accessPoint;
    this.efsSecurityGroup = efsSecurityGroup;

    new cdk.CfnOutput(this, "MoodleEfsId", { value: fileSystem.fileSystemId });
    new cdk.CfnOutput(this, "MoodleEfsAP", {
      value: accessPoint.accessPointId,
    });
  }
}
