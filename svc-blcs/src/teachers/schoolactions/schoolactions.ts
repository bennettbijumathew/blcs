import {
  ScanCommand,
  PutCommand,
  QueryCommand,
} from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { ddbDocClient } from "../../utils/dynamoClient.ts";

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
  const result = await ddbDocClient.send(
    new ScanCommand({
      TableName: "SchoolActions",
    })
  );

  const actions = result.Items?.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    priority: item.priority as 'high' | 'medium' | 'low',
    createdAt: item.createdAt,
  })) ?? [];

  const actionsWithAcknowledgments = await Promise.all(
    actions.map(async (action) => {
      const ackResult = await ddbDocClient.send(
        new QueryCommand({
          TableName: "TeacherAcknowledgments",
          KeyConditionExpression: "actionId = :actionId",
          ExpressionAttributeValues: {
            ":actionId": action.id,
          },
        })
      );

      const acknowledgedByCurrentTeacher = ackResult.Items?.some(
        (ack) => ack.teacherId === teacherId
      ) ?? false;

      return {
        ...action,
        acknowledgedByCurrentTeacher,
        totalAcknowledgments: ackResult.Items?.length ?? 0,
      };
    })
  );

  return actionsWithAcknowledgments;
}

export async function createSchoolAction(action: Omit<SchoolAction, 'id' | 'createdAt' | 'acknowledgedByCurrentTeacher' | 'totalAcknowledgments'>) {
  const id = uuidv4();
  const createdAt = new Date().toISOString();

  await ddbDocClient.send(
    new PutCommand({
      TableName: "SchoolActions",
      Item: {
        id,
        title: action.title,
        description: action.description,
        priority: action.priority,
        createdAt,
      },
    })
  );

  return { id, ...action, createdAt, acknowledgedByCurrentTeacher: false, totalAcknowledgments: 0 };
}

export async function acknowledgeAction(actionId: string, teacherId: string) {
  await ddbDocClient.send(
    new PutCommand({
      TableName: "TeacherAcknowledgments",
      Item: {
        actionId,
        teacherId,
        acknowledgedAt: new Date().toISOString(),
      },
    })
  );
}