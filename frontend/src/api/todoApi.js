import axios from "axios";

const API_URL = "http://localhost:3000/todo"; // ganti kalau backend lu beda port

export const getTodos = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getTodoById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const createTodo = async (data) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const updateTodo = async (id, data) => {
  const res = await axios.patch(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
