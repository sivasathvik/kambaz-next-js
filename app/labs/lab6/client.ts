import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export type ConnectionStatus = {
  connected: boolean;
  state: string;
  database: string;
};

export const fetchConnectionStatus = async (): Promise<ConnectionStatus> => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/connection`);
  return response.data;
};
