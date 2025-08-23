export async function handler(event) {
    return {
      ...event,
      response: {
        ...event.response,
        autoConfirmUser: true,
        autoVerifyEmail: true,
      },
    };
}