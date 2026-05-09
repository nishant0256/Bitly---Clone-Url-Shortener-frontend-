import API from "../api/axios";

export const shortenUrl = async (urlData) => {
  const response = await API.post("/shorten", urlData);

  return response.data;
};

export const getAllUrls = async () => {
  const response = await API.get("/urls");

  return response.data;
};