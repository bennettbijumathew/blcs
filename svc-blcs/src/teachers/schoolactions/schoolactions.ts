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
      
      const ackResult = await ddbDocClient.send(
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

  await ddbDocClient.send(
    new PutCommand({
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
  await ddbDocClient.send(
    new PutCommand({
      TableName: "TeacherAcknowledgments",
      Item: {
        actionId: { S: actionId },
        teacherId: { S: teacherId },
        acknowledgedAt: { S: new Date().toISOString() },
      },
    })
  );
}