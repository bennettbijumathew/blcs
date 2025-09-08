import { Amplify } from "aws-amplify";

// Configure Amplify (v6 style)
Amplify.configure({
  auth: {
    region: "ap-southeast-2",
    userPoolId: "ap-southeast-2_60PUGHO5g",
    userPoolWebClientId: "myuserpoolcustomerappclientbn3f4t45r6i7mk1frjq27mddv",
    identityPoolId: "ap-southeast-2:584e1898-cc9a-459a-9d40-3ca178b9f604",
  },
});
