import axios from 'axios';
import { Alert } from 'react-native';

const port = '3000';
// Update this IP to the address of the machine running the Express server.
const myIP = '10.136.186.56';
const baseURL = `http://${myIP}:${port}`;

const api = axios.create({
  baseURL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      Alert.alert(
        'Network Error',
        "Can't connect to the server. Please check your network connection or ensure the server is running."
      );
    }
    return Promise.reject(error);
  }
);

export default api;
