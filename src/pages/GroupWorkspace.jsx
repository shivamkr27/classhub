import { useParams } from "react-router-dom";

export default function GroupWorkspace() {
  const { groupId } = useParams();
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Group {groupId} Workspace</h1>
      <p>Upload files and collaborate here.</p>
      {/* File Upload Component logic here */}
    </div>
  );
}
