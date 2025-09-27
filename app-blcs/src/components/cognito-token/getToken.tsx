// "use client";

// import { fetchAuthSession  } from "@aws-amplify/auth";

// export async function getIdToken(): Promise<string | null> {
//     try {
//         const { tokens } = await fetchAuthSession();
//         const token = tokens?.idToken?.toString();
//         if (!token) {
//             console.error("No Token Found")
//             return null;
//         }
//         return token;
//     } catch (err) {
//         console.error("Failed to get token", err);
//         return null
//     }
// }
