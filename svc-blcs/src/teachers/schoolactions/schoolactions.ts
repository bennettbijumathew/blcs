import {
  DynamoDBClient,
  ScanCommand,
  PutItemCommand,
  QueryCommand,
} from "@aws-sdk/client-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({});

export interface SchoolAction {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
  acknowledgedByCurrentTeacher: boolean;
  totalAcknowledgments: number;
}

export async function getSchoolActions(teacherId: string) {
  const result = await client.send(
    new ScanCommand({
      TableName: "SchoolActions",
    })
  );

  const actions = result.Items?.map((item) => ({
    id: item.id.S,
    title: item.title.S,
    description: item.description.S,
    priority: item.priority.S as 'high' | 'medium' | 'low',
    createdAt: item.createdAt.S,
  })) ?? [];

  // Filter out actions with missing IDs and check acknowledgments
  const validActions = actions.filter(action => action.id);
  
  const actionsWithAcknowledgments = await Promise.all(
    validActions.map(async (action) => {
      if (!action.id) return null;
      
      const ackResult = await client.send(
        new QueryCommand({
          TableName: "TeacherAcknowledgments",
          KeyConditionExpression: "actionId = :actionId",
          ExpressionAttributeValues: {
            ":actionId": { S: action.id },
          },
        })
      );

      const acknowledgedByCurrentTeacher = ackResult.Items?.some(
        (ack) => ack.teacherId.S === teacherId
      ) ?? false;

      return {
        ...action,
        acknowledgedByCurrentTeacher,
        totalAcknowledgments: ackResult.Items?.length ?? 0,
      };
    })
  );

  return actionsWithAcknowledgments.filter(action => action !== null);
}

export async function createSchoolAction(action: Omit<SchoolAction, 'id' | 'createdAt' | 'acknowledgedByCurrentTeacher' | 'totalAcknowledgments'>) {
  const id = uuidv4();
  const createdAt = new Date().toISOString();

  await client.send(
    new PutItemCommand({
      TableName: "SchoolActions",
      Item: {
        id: { S: id },
        title: { S: action.title },
        description: { S: action.description },
        priority: { S: action.priority },
        createdAt: { S: createdAt },
      },
    })
  );

  return { id, ...action, createdAt, acknowledgedByCurrentTeacher: false, totalAcknowledgments: 0 };
}

export async function acknowledgeAction(actionId: string, teacherId: string) {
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
}