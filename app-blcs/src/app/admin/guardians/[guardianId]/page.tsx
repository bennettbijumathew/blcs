export const dynamic = "force-dynamic"

import GuardianDetailsClient from "./GuardianDetailsClient"

interface GuardianData {
  id: string;
  details: any;
  students: any[];
  other: any[];
}

const apiLink = "http://localhost:3000"

async function getGuardianData(guardianId: string): Promise<any | null> {
  try {
    const response = await fetch(`${apiLink}/admin/guardian/${guardianId}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      console.error(`Failed to fetch guardian: ${response.status}`)
      return null
    }
    
    const data = await response.json()
    console.log("Received guardian data:", data)
    
    // Fetch student details for each student relationship
    const studentDetailsPromises = data.students.map(async (studentRel: any) => {
      const studentId = studentRel.METADATA; // e.g. student::1
      
      try {
        const studentResponse = await fetch(`${apiLink}/admin/student/${studentId.replace('Student::', '')}`, {
          cache: 'no-store'
        });
        
        if (studentResponse.ok) {
          const studentData = await studentResponse.json();
          return {
            id: studentId,
            name: `${studentData.details?.firstName || ''} ${studentData.details?.lastName || ''}`.trim(),
            conditions: studentData.conditions || [],
            incidents: studentData.incidents || []
          };
        }
      } catch (error) {
        console.error(`Error fetching student ${studentId}:`, error);
      }
      
      return {
        id: studentId,
        name: studentId,
        conditions: [],
        incidents: []
      };
    });

    const studentsWithDetails = await Promise.all(studentDetailsPromises);
    
    return {
      ...data,
      studentsWithDetails
    };
  } catch (error) {
    console.error("Error fetching guardian:", error)
    return null
  }
}

export default async function GuardianDetailsPage({ params }: { params: { guardianId: string } }) {
  const guardianData = await getGuardianData(params.guardianId)
  
  return <GuardianDetailsClient guardianData={guardianData} guardianId={params.guardianId} />
}