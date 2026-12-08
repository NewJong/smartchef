import AsyncStorage from "@react-native-async-storage/async-storage";

export const SERVER_IP = "localhost";
export const API_URL = `http://${SERVER_IP}:8888`;

export const fetchData = async (
    endpoint: string,
    method: string = "GET",
    body: any = null,
  ) => {
    try {
      const url = `${API_URL}/${endpoint}`;

      const token = await AsyncStorage.getItem('token');

      const options: RequestInit = {
        method,
        headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : null,
      };
      
      const start = Date.now();
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      const end = Date.now() - start;
      console.log("Response time:", end, "ms");
      const data = await response.json();
      return data;
    } catch (error) {
      return null;
    }
  };
  