import TaskListItem from "@/components/TaskListItem";

const tasks = [
  { id: "1", title: "Task 1", isDone: true },
  { id: "2", title: "Task 2", isDone: false },
];

export default function TaskList() {
  if (tasks.length === 0) {
    return <p className="text-gray-500 text-center text-sm">No task/s yet.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {tasks.map((task) => (
        <TaskListItem key={task.id} task={task} />
      ))}
    </div>
  );
}
