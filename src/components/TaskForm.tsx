import { type FormEvent } from "react";

import { useTaskCreate } from "@/hooks/useTasks";

export default function TaskForm() {
  const { title, setTitle, createTask } = useTaskCreate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title) {
      createTask();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 border border-gray-500 p-1 rounded focus:outline-none"
      />
      <button
        disabled={title.trim().length === 0}
        className="bg-black px-4 py-1 rounded text-white cursor-pointer disabled:cursor-not-allowed"
      >
        Add Task
      </button>
    </form>
  );
}
