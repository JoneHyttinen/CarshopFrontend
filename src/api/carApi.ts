import axios from "axios";
import type { Car } from "../types/Car";

const API_URL = "https://car-rest-service-carshop.2.rahtiapp.fi/cars";

export const getCars = async () => {
  const res = await axios.get(API_URL);
  return res.data._embedded.cars;
};

export const addCar = async (car: Car) => {
  return axios.post(API_URL, car);
};

export const deleteCar = async (link: string) => {
  return axios.delete(link);
};

export const updateCar = async ({
  link,
  updatedCar,
}: {
  link: string;
  updatedCar: Car;
}) => {
  return axios.put(link, updatedCar);
};
