import * as cdk from "aws-cdk-lib";
import * as apigatewayv2 from "@aws-cdk/aws-apigatewayv2-alpha";
import * as integrations from "@aws-cdk/aws-apigatewayv2-integrations-alpha";
import { Construct } from "constructs";

interface BlcsApiStackProps extends cdk.StackProps {
  frontendUrl: string;
  backendUrl: string;
}

export class BlcsApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: BlcsApiStackProps) {
    super(scope, id, props);

    const { frontendUrl, backendUrl } = props;

    // Create the HTTP API
    const httpApi = new apigatewayv2.HttpApi(this, "BlcsHttpApi", {
      corsPreflight: {
        allowOrigins: [frontendUrl],
        allowMethods: [apigatewayv2.CorsHttpMethod.ANY],
        allowHeaders: ["Content-Type", "Authorization"],
        allowCredentials: true, // must specify exact origin, not '*'
      },
    });

    // Frontend route: all requests except /api/* go here
    httpApi.addRoutes({
      path: "/{proxy+}",
      methods: [apigatewayv2.HttpMethod.ANY],
      integration: new integrations.HttpUrlIntegration(
        "FrontendIntegration",
        frontendUrl
      ),
    });

    // Backend route: /api/* requests go here
    httpApi.addRoutes({
      path: "/api/{proxy+}",
      methods: [apigatewayv2.HttpMethod.ANY],
      integration: new integrations.HttpUrlIntegration(
        "BackendIntegration",
        backendUrl
      ),
    });

    // Output the API Gateway URL
    new cdk.CfnOutput(this, "HttpApiUrl", {
      value: httpApi.url!,
      description: "HTTP API URL for BLCS",
    });
  }
}
