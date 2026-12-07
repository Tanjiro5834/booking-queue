import { useEffect, useState } from "react";
import type { Appointment } from "../types/appointment";
import { appointmentApi } from "../api/appointmentApi";

interface Props {
  refreshKey: number;
}

export default function AppointmentList({ refreshKey }: Props) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await appointmentApi.getAll();
      setAppointments(data);
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [refreshKey]);

  const handleCancel = async (id: number) => {
    await appointmentApi.cancel(id);
    load();
  };

  const handleComplete = async (id: number) => {
    await appointmentApi.complete(id);
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this appointment?")) return;
    await appointmentApi.remove(id);
    load();
  };

  if (loading)
    return (
      <div className="card">
        <p className="empty">Loading...</p>
      </div>
    );
  if (error)
    return (
      <div className="card">
        <p className="msg error">{error}</p>
      </div>
    );
  if (appointments.length === 0) {
    return (
      <div className="card">
        <h2>Appointments</h2>
        <p className="empty">No appointments yet.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Appointments</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Time</th>
            <th>Provider</th>
            <th>Customer</th>
            <th>Service</th>
            <th>Queue</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.appointmentDate}</td>
              <td>
                {a.startTime} – {a.endTime}
              </td>
              <td>{a.providerName}</td>
              <td>{a.customerName}</td>
              <td>{a.serviceType}</td>
              <td>{a.queueNumber}</td>
              <td>
                <span className={`badge ${a.status?.toLowerCase()}`}>
                  {a.status}
                </span>
              </td>
              <td>
                <div className="actions">
                  {a.status === "PENDING" && (
                    <>
                      <button
                        className="icon-btn ok"
                        title="Complete"
                        onClick={() => handleComplete(a.id!)}
                      >
                        ✓
                      </button>
                      <button
                        className="icon-btn danger"
                        title="Cancel"
                        onClick={() => handleCancel(a.id!)}
                      >
                        ✕
                      </button>
                    </>
                  )}
                  <button
                    className="icon-btn danger"
                    title="Delete"
                    onClick={() => handleDelete(a.id!)}
                  >
                    🗑
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
