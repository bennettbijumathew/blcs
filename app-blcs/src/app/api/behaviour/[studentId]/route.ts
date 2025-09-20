import { NextResponse } from "next/server";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

// DynamoDB client
const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export async function GET(
  req: Request,
  { params }: { params: Promise<{ studentId: string }> }
) {
  try {
    const { studentId } = await params;
    const decodedStudentId = decodeURIComponent(studentId);
    
    const data = await docClient.send(
      new QueryCommand({
        TableName: "StudentBehavior",
        KeyConditionExpression: "studentId = :id",
        ExpressionAttributeValues: { ":id": decodedStudentId },
        ScanIndexForward: false, // most recent first
      })
    );

    return NextResponse.json(data.Items ?? []);
  } catch (err) {
    console.error("DynamoDB query failed:", err);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}