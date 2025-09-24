import * as cdk from "aws-cdk-lib";
import { Stack, StackProps } from "aws-cdk-lib";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import { Construct } from "constructs";
import { FckNatInstanceProvider, FckNatInstanceProps } from "cdk-fck-nat";

export class FckNatStack extends Stack {
  public readonly vpc: ec2.IVpc;

  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const natProviderProps: FckNatInstanceProps = {
      instanceType: new ec2.InstanceType("t4g.nano"),
    };

    const natProvider = new FckNatInstanceProvider(natProviderProps);

    this.vpc = new ec2.Vpc(this, "MoodleVpc", {
      maxAzs: 2,
      natGatewayProvider: natProvider,
      subnetConfiguration: [
        { name: "Public", subnetType: ec2.SubnetType.PUBLIC, cidrMask: 24 },
        {
          name: "Private",
          subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS,
          cidrMask: 24,
        },
      ],
    });

    // Security group for NAT
    natProvider.securityGroup.addIngressRule(
      ec2.Peer.ipv4(this.vpc.vpcCidrBlock),
      ec2.Port.allTraffic(),
      "Allow traffic from VPC to NAT instance provider"
    );

    new cdk.CfnOutput(this, "VpcId", {
      value: this.vpc.vpcId,
      exportName: "MoodleVpcId",
    });
  }
}
