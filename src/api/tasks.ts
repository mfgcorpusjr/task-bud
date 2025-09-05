import API from "@/api";

import { type Task } from "@/types";

export const getTasks = (): Promise<{ taskList: Task[] }> => {
  return API({
    url: "/tasks",
    method: "get",
  });
};

export const createTask = (payload: { title: string }) => {
  return API({
    url: "/tasks",
    method: "post",
    data: payload,
  });
};

export const updateTask = (id: string, payload: { isDone: boolean }) => {
  return API({
    url: `/tasks/${id}`,
    method: "patch",
    data: payload,
  });
};

export const deleteTask = (id: string) => {
  return API({
    url: `/tasks/${id}`,
    method: "delete",
  });
};
