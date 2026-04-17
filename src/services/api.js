import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://sowlab.com/assignment/',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
});