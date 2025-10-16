// import { Amplify } from "aws-amplify";

// Amplify.configure({
//   Auth: {
//     Cognito: {
//       userPoolId: "ap-southeast-2_60PUGHO5g",
//       userPoolClientId: "bn3f4t45r6i7mk1frjq27mddv",
      
//     }
//   },
// });

import { Amplify } from "aws-amplify";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "ap-southeast-2_mZfCheQLe",
      userPoolClientId: "42ao9ffacs80bbc8f1qifhkbne",
      identityPoolId: "ap-southeast-2:261d1e5f-0f3a-46d6-bc45-82596a7d97b6"
    }
  },
});
