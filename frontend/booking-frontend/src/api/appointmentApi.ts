import axios from "axios";
import type { Appointment } from "../types/appointment";

const api = axios.create({
  baseURL: "http://localhost:8080/api/appointments",
  headers: { "Content-Type": "application/json" },
});

export const appointmentApi = {
  getAll: async (): Promise<Appointment[]> => {
    const res = await api.get("");
    return res.data;
  },
  getById: async (id: number): Promise<Appointment> => {
    const res = await api.get(`/${id}`);
    return res.data;
  },
  getByDate: async (date: string): Promise<Appointment[]> => {
    const res = await api.get(`/by-date`, { params: { date } });
    return res.data;
  },
  getByProvider: async (
    providerName: string,
    date: string,
  ): Promise<Appointment[]> => {
    const res = await api.get(`/by-provider`, {
      params: { providerName, date },
    });
    return res.data;
  },
  create: async (appointment: Appointment): Promise<Appointment> => {
    const res = await api.post("", appointment);
    return res.data;
  },
  update: async (
    id: number,
    appointment: Appointment,
  ): Promise<Appointment> => {
    const res = await api.put(`/${id}`, appointment);
    return res.data;
  },
  cancel: async (id: number): Promise<Appointment> => {
    const res = await api.patch(`/${id}/cancel`);
    return res.data;
  },
  complete: async (id: number): Promise<Appointment> => {
    const res = await api.patch(`/${id}/complete`);
    return res.data;
  },
  remove: async (id: number): Promise<void> => {
    await api.delete(`/${id}`);
  },
  checkAvailability: async (
    providerName: string,
    date: string,
    startTime: string,
    endTime: string,
  ): Promise<boolean> => {
    const res = await api.get(`/check-availability`, {
      params: { providerName, date, startTime, endTime },
    });
    return res.data;
  },
};
