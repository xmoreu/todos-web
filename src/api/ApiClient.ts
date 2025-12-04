

import { MyLocalStorage } from '@/adapters/MyLocalStorage';
import axios, { type AxiosInstance } from 'axios';


export const ApiClient: AxiosInstance = axios.create({
  //baseURL: "http://192.168.1.37:8000/api",
  baseURL: "https://xavimoreu.com/php/todos-backend/api",
  timeout: 10000,
  withCredentials: true, // si tu backend usa cookies

  headers: {
    "Content-Type": "application/json",
  },

})

ApiClient.interceptors.request.use(
  async (config) => {
    //  const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNzYzNjc1OTk4LCJleHAiOjE3NjM3NjIzOTh9.UtmfxA840E5x9ISsJKX9xwZzXIcZEUEVw5_aCr274Y4";
    const token = MyLocalStorage.getItem('token-todos')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


