import { NextRequest, NextResponse } from "next/server";
import { ddbDocClient, PutCommand } from "@/lib/dynamodb";

const TABLE_NAME = process.env.DYNAMODB_FEEDBACK_TABLE || "Feedback";

export async function POST(req: NextRequest) {
  try {
    const feedback = await req.json();

    await ddbDocClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: {
          id: Date.now().toString(),
          ...feedback,
        },
      })
    );

    return NextResponse.json({ message: "Feedback saved" }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Failed to save feedback" },
      { status: 500 }
    );
  }
}
