import axios from 'axios';

const BASE_URL = 'https://14.design.htmlacademy.pro/six-cities';
const REQUEST_TIMEOUT = 5000;
const TOKEN_KEY = 'six-cities-token';

export const getToken = (): string => localStorage.getItem(TOKEN_KEY) ?? '';

export const saveToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const dropToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const createAPI = () => {
  const api = axios.create({
    baseURL: BASE_URL,
    timeout: REQUEST_TIMEOUT,
  });

  api.defaults.headers.common['x-token'] = getToken();

  return api;
};
