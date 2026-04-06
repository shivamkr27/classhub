import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useGroupStore } from "../store/useGroupStore";
import Navbar from "../components/common/Navbar";

export default function ClassDetail() {
  const { classId } = useParams();
  const { students, groups, subscribeToGroupData } = useGroupStore();

  useEffect(() => {
    subscribeToGroupData(classId);
  }, [classId]);

  return (
    <div className="h-screen flex flex-col">
      <Navbar showBack={true} />
      <div className="flex flex-1 overflow-hidden">
        {/* Left Side: Circular Pool */}
        <div className="w-1/4 border-r p-4 bg-gray-50 overflow-y-auto">
          <h2 className="font-bold mb-4">Circular Pool ({students.length})</h2>
          <div className="flex flex-wrap gap-2">
            {students.map((s) => (
              <div
                key={s.id}
                className="w-12 h-12 rounded-full border-2 border-blue-500 flex items-center justify-center bg-white shadow"
              >
                {s.name.charAt(0)}
              </div>
            ))}
          </div>
        </div>

        {/* Center/Right: Groups Workspace */}
        <div className="flex-1 p-8 overflow-y-auto">
          <h2 className="text-2xl font-bold mb-6">Groups & Assignments</h2>
          {groups.map((g) => (
            <div
              key={g.id}
              className="bg-white p-6 rounded-xl border shadow mb-4"
            >
              <div className="flex justify-between">
                <h3 className="font-bold text-lg">{g.name}</h3>
                <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                  {g.members.length} members
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="bg-green-600 text-white px-4 py-2 rounded">
                  Join Group
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
