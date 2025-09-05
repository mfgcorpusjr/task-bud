import { ToastContainer } from "react-toastify";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

export default function App() {
  return (
    <>
      <ToastContainer position="top-right" />

      <div className="max-w-2xl mx-auto p-8 bg-white shadow rounded space-y-8">
        <h2 className="text-2xl text-center font-bold">Task Bud</h2>

        <TaskForm />

        <TaskList />
      </div>
    </>
  );
}
