export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export interface Appointment {
  id?: number;
  appointmentDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm:ss
  endTime: string; // HH:mm:ss
  providerName: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  serviceType: string;
  status?: AppointmentStatus;
  queueNumber?: number;
  createdAt?: string;
}

export interface AvailabilityResponse {
  available: boolean;
}
