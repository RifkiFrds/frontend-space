import axios from "axios";

const client = axios.create({
   baseURL: "https://picsum.photos/v2",
   headers: {
      "Content-Type": "application/json",
   },
});

export default client;
