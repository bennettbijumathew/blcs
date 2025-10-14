import { NextResponse } from "next/server";
import { DynamoDBClient, QueryCommand } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({});

export async function GET(
  req: Request,
  { params }: { params: Promise<{ studentId: string }> }
) {
  try {
    const { studentId } = await params;
    const decodedStudentId = decodeURIComponent(studentId);
    
    const result = await client.send(
      new QueryCommand({
        TableName: "StudentBehavior",
        KeyConditionExpression: "studentId = :id",
        ExpressionAttributeValues: {
          ":id": { S: decodedStudentId },
        },
        ScanIndexForward: false, // most recent first
      })
    );

    const incidents = result.Items?.map((item) => ({
      recordDate: item.recordDate?.S,
      type: item.type?.S,
      reason: item.reason?.S,
      reportedBy: item.reportedBy?.S,
      status: item.status?.S || "Resolved",
      resolution: item.resolution?.S,
    }));

    return NextResponse.json(incidents || []);
  } catch (error) {
    console.error("Error fetching behavior incidents:", error);
    return NextResponse.json(
      { error: "Failed to fetch incidents" },
      { status: 500 }
    );
  }
}