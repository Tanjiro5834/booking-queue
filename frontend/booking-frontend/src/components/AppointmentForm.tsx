import { useState } from "react";
import type { Appointment } from "../types/appointment";
import { appointmentApi } from "../api/appointmentApi";

interface Props {
  onCreated: () => void;
}

const initialState: Appointment = {
  appointmentDate: "",
  startTime: "09:00:00",
  endTime: "09:30:00",
  providerName: "",
  customerName: "",
  customerPhone: "",
  customerEmail: "",
  serviceType: "Haircut",
};

export default function AppointmentForm({ onCreated }: Props) {
  const [form, setForm] = useState<Appointment>(initialState);
  const [message, setMessage] = useState<string>("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const payload: Appointment = {
        ...form,
        startTime:
          form.startTime.length === 5 ? form.startTime + ":00" : form.startTime,
        endTime:
          form.endTime.length === 5 ? form.endTime + ":00" : form.endTime,
      };
      await appointmentApi.create(payload);
      setMessage("✅ Appointment created!");
      setIsError(false);
      setForm(initialState);
      onCreated();
    } catch (err: any) {
      setMessage(
        "❌ " + (err?.response?.data?.error || err.message || "Unknown error"),
      );
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Book Appointment</h2>
      <label>Date</label>
      <input
        type="date"
        name="appointmentDate"
        value={form.appointmentDate}
        onChange={handleChange}
        required
      />

      <div className="row">
        <div>
          <label>Start Time</label>
          <input
            type="time"
            step="1"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>End Time</label>
          <input
            type="time"
            step="1"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <label>Provider</label>
      <input
        type="text"
        name="providerName"
        placeholder="Barber John"
        value={form.providerName}
        onChange={handleChange}
        required
      />
      <label>Customer Name</label>
      <input
        type="text"
        name="customerName"
        value={form.customerName}
        onChange={handleChange}
        required
      />
      <label>Phone</label>
      <input
        type="text"
        name="customerPhone"
        value={form.customerPhone}
        onChange={handleChange}
        required
      />
      <label>Email (optional)</label>
      <input
        type="email"
        name="customerEmail"
        value={form.customerEmail}
        onChange={handleChange}
      />

      <label>Service</label>
      <select
        name="serviceType"
        value={form.serviceType}
        onChange={handleChange}
      >
        <option>Haircut</option>
        <option>Shave</option>
        <option>Hair Wash</option>
        <option>Consultation</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? "Booking..." : "Book"}
      </button>
      {message && (
        <p className={isError ? "msg error" : "msg success"}>{message}</p>
      )}
    </form>
  );
}
