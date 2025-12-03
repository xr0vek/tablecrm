import axios from "axios";

export const api = axios.create({
  baseURL: "https://app.tablecrm.com/api/v1/",
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json, text/plain, */*'
  },
});
