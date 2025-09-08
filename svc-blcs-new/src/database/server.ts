/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
	RDSDataClient,
	ExecuteStatementCommand,
	ExecuteStatementCommandOutput,
	RDSDataClientConfig,
} from "@aws-sdk/client-rds-data";
import "dotenv/config";

// ✅ Explicit config type prevents "unsafe-construction"
const config: RDSDataClientConfig = {
	region: "ap-southeast-2",
};
const client = new RDSDataClient(config) as RDSDataClient;


async function createTable(): Promise<void> {
	const createTableSQL = `
    CREATE TABLE IF NOT EXISTS Users (
      userId VARCHAR(50) PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100) UNIQUE,
      role VARCHAR(50)
    )
  `;

	try {
		// ✅ Explicitly typed response (no unsafe-assignment)
		const response: ExecuteStatementCommandOutput = await client.send(
			new ExecuteStatementCommand({
				resourceArn: process.env.CLUSTER_ARN ?? "",
				secretArn: process.env.SECRET_ARN ?? "",
				sql: createTableSQL,
				database: "AppDatabase",
			}),
		);

		console.log("✅ Table created:", response);
	} catch (error: unknown) {
		// ✅ Narrow `error` type (no unsafe-assignment)
		if (error instanceof Error) {
			console.error("❌ Error creating table:", error.message);
		} else {
			console.error("❌ Unknown error:", String(error));
		}
	}
}

// ✅ `void` acknowledges the promise, fixes no-floating-promises
void createTable();
