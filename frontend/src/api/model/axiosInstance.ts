import axios from "axios";

import { BASE_URL } from "src/shared/model";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});
