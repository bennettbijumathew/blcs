import { Amplify } from "aws-amplify";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "ap-southeast-2_60PUGHO5g",
      userPoolClientId: "bn3f4t45r6i7mk1frjq27mddv",
      
    }
  },
});
