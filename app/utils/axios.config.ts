import axiosLib from "axios";

const axios = axiosLib.create({
  baseURL:
    "https://cywvk1j39j.execute-api.ap-south-1.amazonaws.com/deep-talk-audio",
});

axios.interceptors.request.use();

export default axios;
