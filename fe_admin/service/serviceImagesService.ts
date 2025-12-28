import axios from "axios";
import { API_URL } from "@/models/url";
import { ServiceImages } from "@/models/ServiceImages";

const getImagesByServiceId = async (serviceId: string) => {
  const response = await axios.get(`${API_URL}/service-images/${serviceId}`);
  return response.data;
};

const addServiceImages = async (formData: FormData) => {
  const token = localStorage.getItem("token");
  const response = await axios.post(`${API_URL}/service-images/add`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const updateServiceImage = async (id: string, formData: FormData) => {
  const token = localStorage.getItem("token");
  const response = await axios.put(
    `${API_URL}/service-images/update/${id}`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

const deleteServiceImage = async (id: string) => {
  const token = localStorage.getItem("token");
  const response = await axios.delete(
    `${API_URL}/service-images/delete/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

const deleteImagesByServiceId = async (serviceId: string) => {
  const token = localStorage.getItem("token");
  const response = await axios.delete(
    `${API_URL}/service-images/delete-by-service/${serviceId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

export const serviceImagesService = {
  getImagesByServiceId,
  addServiceImages,
  updateServiceImage,
  deleteServiceImage,
  deleteImagesByServiceId,
};
