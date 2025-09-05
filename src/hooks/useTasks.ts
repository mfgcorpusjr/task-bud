import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import * as TasksAPI from "@/api/tasks";

export const useTaskList = () => {
  const { isLoading, isError, data } = useQuery({
    queryKey: ["tasks"],
    queryFn: TasksAPI.getTasks,
  });

  return { isLoading, isError, data };
};

export const useTaskCreate = () => {
  const [title, setTitle] = useState("");

  const queryClient = useQueryClient();

  const { mutate: createTask } = useMutation({
    mutationFn: () => TasksAPI.createTask({ title }),
    onSuccess: () => {
      setTitle("");

      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      toast.success("Tasks successfully created");
    },
    onError: () => {
      toast.error("Failed to create task");
    },
  });

  return {
    title,
    setTitle,
    createTask,
  };
};

export const useTaskDelete = () => {
  const queryClient = useQueryClient();

  const { mutate: deleteTask } = useMutation({
    mutationFn: (id: string) => TasksAPI.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      toast.success("Tasks successfully deleted");
    },
    onError: () => {
      toast.error("Failed to delete task");
    },
  });

  return { deleteTask };
};

export const useTaskUpdate = () => {
  const queryClient = useQueryClient();

  const { mutate: updateTask } = useMutation({
    mutationFn: ({ id, isDone }: { id: string; isDone: boolean }) =>
      TasksAPI.updateTask(id, { isDone }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      toast.success("Tasks successfully updated");
    },
    onError: () => {
      toast.error("Failed to update task");
    },
  });

  return {
    updateTask,
  };
};
