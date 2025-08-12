export async function handler(event) {
    return {
      ...event,
      Response: {
        ...event.response,
        autoConfirmUser: true,
        autoVerifyEmail: true,
      },
    };
}