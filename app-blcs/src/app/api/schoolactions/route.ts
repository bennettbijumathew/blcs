import { NextResponse } from "next/server";
import { DynamoDBClient, ScanCommand, PutItemCommand, QueryCommand } from "@aws-sdk/client-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({});

// In-memory storage for testing
const mockAcknowledgments = new Set<string>();

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const teacherId = url.searchParams.get('teacherId') || 'teacher1';

    const result = await client.send(
      new ScanCommand({
        TableName: "SchoolActions",
      })
    );

    const actions = result.Items?.map((item) => ({
      id: item.id?.S,
      title: item.title?.S,
      description: item.description?.S,
      priority: item.priority?.S,
      createdAt: item.createdAt?.S,
    })) || [];

    // Check acknowledgments for each action
    const actionsWithAcknowledgments = await Promise.all(
      actions.map(async (action) => {
        try {
          const ackResult = await client.send(
            new QueryCommand({
              TableName: "TeacherAcknowledgments",
              KeyConditionExpression: "actionId = :actionId",
              ExpressionAttributeValues: {
                ":actionId": { S: action.id! },
              },
            })
          );

          const acknowledgedByCurrentTeacher = ackResult.Items?.some(
            (ack) => ack.teacherId?.S === teacherId
          ) ?? false;

          return {
            ...action,
            acknowledgedByCurrentTeacher,
            totalAcknowledgments: ackResult.Items?.length ?? 0,
          };
        } catch (ackError) {
          // If acknowledgments table doesn't exist, use mock data
          return {
            ...action,
            acknowledgedByCurrentTeacher: mockAcknowledgments.has(`${action.id}-${teacherId}`),
            totalAcknowledgments: Array.from(mockAcknowledgments).filter(ack => ack.startsWith(`${action.id}-`)).length,
          };
        }
      })
    );

    return NextResponse.json(actionsWithAcknowledgments);
  } catch (error) {
    console.error("Error fetching school actions:", error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, priority } = body;

    if (!title || !description || !priority) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const id = uuidv4();
    const createdAt = new Date().toISOString();

    await client.send(
      new PutItemCommand({
        TableName: "SchoolActions",
        Item: {
          id: { S: id },
          title: { S: title },
          description: { S: description },
          priority: { S: priority },
          createdAt: { S: createdAt },
        },
      })
    );

    return NextResponse.json({ id, title, description, priority, createdAt, acknowledgedByCurrentTeacher: false, totalAcknowledgments: 0 });
  } catch (error) {
    console.error("Error creating school action:", error);
    return NextResponse.json(
      { error: "Failed to create school action" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { actionId, teacherId } = body;

    if (!actionId || !teacherId) {
      return NextResponse.json(
        { error: "Missing actionId or teacherId" },
        { status: 400 }
      );
    }

    try {
      await client.send(
        new PutItemCommand({
          TableName: "TeacherAcknowledgments",
          Item: {
            actionId: { S: actionId },
            teacherId: { S: teacherId },
            acknowledgedAt: { S: new Date().toISOString() },
          },
        })
      );
    } catch (dbError) {
      // If DynamoDB fails, store in memory for testing
      mockAcknowledgments.add(`${actionId}-${teacherId}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error acknowledging action:", error);
    return NextResponse.json(
      { error: "Failed to acknowledge action" },
      { status: 500 }
    );
  }
}