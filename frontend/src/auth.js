import { api } from './api';

export const login = async (username, password) => {
  const response = await api.post('token/', { username, password });
  const token = response.data.token;
  localStorage.setItem('token', token); // save token for future requests
  return token;
};
