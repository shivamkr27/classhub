export default function CircularPool({ students }) {
  return (
    <div className="bg-white p-4 rounded-xl border shadow-sm">
      <h3 className="font-bold mb-2">Available Pool</h3>
      <div className="flex flex-wrap gap-2">
        {students?.map((s) => (
          <div
            key={s.id}
            className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white shadow-sm"
          >
            {s.name.charAt(0)}
          </div>
        ))}
      </div>
    </div>
  );
}
