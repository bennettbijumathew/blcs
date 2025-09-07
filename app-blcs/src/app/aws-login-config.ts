import { Amplify } from "aws-amplify";

Amplify.configure({
    Auth: {
        Cognito: {
            userPoolId: "",
            userPoolClientId: "",
            identityPoolId: ""
        }
    }
});
