import { type Task } from "@/types";

import { useTaskUpdate, useTaskDelete } from "@/hooks/useTasks";

type Props = {
  task: Task;
};

export default function TaskListItem({ task }: Props) {
  const { updateTask } = useTaskUpdate();
  const { deleteTask } = useTaskDelete();

  return (
    <div className="flex items-center gap-4">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => updateTask({ id: task.id, isDone: !task.isDone })}
      />

      <div className={`flex-1 ${task.isDone && "line-through"}`}>
        {task.title}
      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="bg-black px-4 py-1 rounded text-white text-sm cursor-pointer"
      >
        Delete
      </button>
    </div>
  );
}
