import { type Task } from "@/types";

type Props = {
  task: Task;
};

export default function TaskListItem({ task }: Props) {
  return (
    <div className="flex items-center gap-4">
      <input type="checkbox" checked={task.isDone} />

      <div className={`flex-1 ${task.isDone && "line-through"}`}>
        {task.title}
      </div>

      <button className="bg-black px-4 py-1 rounded text-white text-sm cursor-pointer">
        Delete
      </button>
    </div>
  );
}
