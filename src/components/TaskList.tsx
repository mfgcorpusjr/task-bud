import TaskListItem from "@/components/TaskListItem";

import { useTaskList } from "@/hooks/useTasks";

export default function TaskList() {
  const { isLoading, isError, data } = useTaskList();

  if (isLoading || isError || data?.taskList.length === 0) {
    return (
      <p className="text-gray-500 text-center text-sm">
        {isLoading && "Loading"}
        {isError && "Failed to fetch tasks"}
        {data?.taskList.length === 0 && "No task/s yet"}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {data?.taskList.map((task) => (
        <TaskListItem key={task.id} task={task} />
      ))}
    </div>
  );
}
