import { CognitoIdentityProviderClient } from "@aws-sdk/client-cognito-identity-provider";
import { S3Client } from "@aws-sdk/client-s3";
import 'dotenv/config'

// Creates a cognito client that is used to create new accounts using details from an .env file.
export const s3Client = new S3Client({
    region: process.env.AWS_REGION ?? "",
    credentials: { 
        accessKeyId: process.env.AWS_DYNAMODB_ACCESS_KEY ?? "", 
        secretAccessKey: process.env.AWS_DYNAMODB_SECRET_ACCESS_KEY ?? "" 
    }
});
 