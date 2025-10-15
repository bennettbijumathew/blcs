import { getChildrenForGuardian } from "./util/guardian";
import ChildrenTable from "./ChildrenPage";

export default async function Page() {
  const { children, initialCurrentChildId } = await getChildrenForGuardian();

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">Children</h1>
        <ChildrenTable 
          initialChildren={children} 
          initialCurrentChildId={initialCurrentChildId} 
        />
      </main>
    </div>
  );
}
