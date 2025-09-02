import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api"; // if route is in api.php

export const askChatbot = (question) => {
  return axios.post(`${BASE_URL}/chatbot/ask`, { question });
};

export const voiceChatbot = (formData, csrfToken) => {
  return axios.post(`${BASE_URL}/speech-to-text`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      ...(csrfToken && { "X-CSRF-TOKEN": csrfToken }),
    },
  });
};

export const uploadFileForSummary = (formData) => {
  return axios.post(`${BASE_URL}/files/upload`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const generateImage = async (prompt) => {
  const response = await axios.post(`${BASE_URL}/ai/generate-image`, { prompt });
  return response.data.image.image_base64;
};