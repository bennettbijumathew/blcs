import { Amplify } from "aws-amplify";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "ap-southeast-2_60PUGHO5g",
      userPoolClientId: "myuserpoolcustomerappclientbn3f4t45r6i7mk1frjq27mddv",
      identityPoolId: "ap-southeast-2:584e1898-cc9a-459a-9d40-3ca178b9f604"
    }
  },
});
