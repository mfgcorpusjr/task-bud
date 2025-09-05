export default function TaskForm() {
  return (
    <form className="flex gap-4">
      <input
        type="text"
        className="flex-1 border border-gray-500 p-1 rounded focus:outline-none"
      />
      <button className="bg-black px-4 py-1 rounded text-white cursor-pointer">
        Add Task
      </button>
    </form>
  );
}
