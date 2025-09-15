import {
  Aws,
  aws_iam as iam,
  aws_ssm as ssm,
  custom_resources as custom,
} from "aws-cdk-lib";
import { Construct } from "constructs";

export interface SsmStringParameterProps {
  readonly name: string;
  readonly value: string;
  readonly installLatestAwsSdk?: boolean;
  readonly description?: string;
}

export class SsmStringParameter extends Construct {
  constructor(
    scope: Construct,
    id: string,
    props: SsmStringParameterProps
  ) {
    super(scope, id);

    new ssm.StringParameter(this, 'ssm', {
      description: props.description,
      stringValue: props.value,
      parameterName: props.name,
    });
  }
}

interface SsmParameterReaderProps extends custom.AwsCustomResourceProps {
  parameterName: string;
  region?: string;
}
export class SsmParameterReader extends custom.AwsCustomResource {
  constructor(
    scope: Construct,
    id: string,
    props: SsmParameterReaderProps
  ) {
    const ssmAwsSdkCall: custom.AwsSdkCall = {
      service: "SSM",
      action: "getParameter",
      parameters: {
        Name: props.parameterName,
      },
      region: props.region || Aws.REGION,
      physicalResourceId: { id: Date.now().toString() }, // Update physical id to always fetch the latest version
    };

    super(scope, id, {
      onUpdate: ssmAwsSdkCall,
      installLatestAwsSdk: props.installLatestAwsSdk,
      policy: {
        statements: [
          new iam.PolicyStatement({
            resources: ["*"],
            actions: ["ssm:GetParameter"],
            effect: iam.Effect.ALLOW,
          }),
        ],
      },
    });
  }

  public getParameterValue(): string {
    return this.getResponseField("Parameter.Value").toString();
  }
}
