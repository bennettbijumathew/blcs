export const dynamic = "force-dynamic"

import GuardiansClient from "./GuardiansClient"

interface GuardianData {
  ID: string;
  METADATA: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  birthDate?: number;
  email?: string;
  phoneNumber?: string;
}

interface StudentData {
  ID: string;
  METADATA: string;
  firstName?: string;
  lastName?: string;
}

const apiLink = process.env.NEXT_PUBLIC_EXPRESS_JS_API_LINK ?? ""

async function getGuardiansData(): Promise<(GuardianData & { children: string })[]> {
  try {
    const response = await fetch(`${apiLink}/admin/guardians`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch guardians: ${response.status}`)
      return []
    }
    
    const data = await response.json()
    console.log("Received guardians data:", data)
    
    // Filter to only get Detail entries for the guardians list
    const guardianDetails = data.filter((item: GuardianData) => 
      item.METADATA === "Details" && item.ID.startsWith("Guardian::")
    );

    // Get all student relationships
    const studentRelationships = data.filter((item: GuardianData) =>
      item.METADATA && item.METADATA.startsWith("Student::")
    );

    // Fetch all students to get their names
    const studentsResponse = await fetch(`${apiLink}/admin/students`, {
      cache: 'no-store'
    });
    
    const studentsMap = new Map();
    if (studentsResponse.ok) {
      const studentsData = await studentsResponse.json();
      const studentDetails = studentsData.filter((item: StudentData) => 
        item.METADATA === "Details" && item.ID.startsWith("Student::")
      );
      
      studentDetails.forEach((student: StudentData) => {
        studentsMap.set(student.ID, `${student.firstName || ''} ${student.lastName || ''}`.trim());
      });
    }

    // Map children names to guardians
    const guardiansWithChildren = guardianDetails.map((guardian: GuardianData) => {
      // Find all student relationships for this guardian
      const childrenRelations = studentRelationships.filter((rel: GuardianData) => 
        rel.ID === guardian.ID
      );

      const childrenNames = childrenRelations
        .map((rel: GuardianData) => studentsMap.get(rel.METADATA) || rel.METADATA)
        .filter(Boolean);

      return {
        ...guardian,
        children: childrenNames.join(", ") || "No children assigned"
      };
    });
    
    return guardiansWithChildren || []
  } catch (error) {
    console.error("Error fetching guardians:", error)
    return []
  }
}

export default async function GuardiansPage() {
  const guardiansData = await getGuardiansData()
  
  return <GuardiansClient guardiansData={guardiansData} />
}