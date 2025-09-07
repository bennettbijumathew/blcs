import { Amplify } from "aws-amplify";

Amplify.configure({
    Auth: {
        userPoolId: "",
        userPoolWebClientId: "",
        region: "ap-southeast-2"
    }
});
