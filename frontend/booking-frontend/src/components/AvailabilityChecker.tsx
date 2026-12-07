import { useState } from "react";
import { appointmentApi } from "../api/appointmentApi";

export default function AvailabilityChecker() {
  const [providerName, setProviderName] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("09:30");
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  const handleCheck = async () => {
    setError("");
    setResult(null);
    try {
      const fixedStart = startTime.length === 5 ? startTime + ":00" : startTime;
      const fixedEnd = endTime.length === 5 ? endTime + ":00" : endTime;
      const available = await appointmentApi.checkAvailability(
        providerName,
        date,
        fixedStart,
        fixedEnd,
      );
      setResult(available);
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message);
    }
  };

  return (
    <div className="card">
      <h2>Check Availability</h2>
      <label>Provider</label>
      <input
        value={providerName}
        onChange={(e) => setProviderName(e.target.value)}
        placeholder="Barber John"
      />
      <label>Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <div className="row">
        <div>
          <label>Start</label>
          <input
            type="time"
            step="1"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>
        <div>
          <label>End</label>
          <input
            type="time"
            step="1"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>
      </div>
      <button onClick={handleCheck}>Check</button>

      {result !== null && (
        <p className={result ? "msg success" : "msg error"}>
          {result ? "🟢 Slot is AVAILABLE" : "🔴 Slot is TAKEN"}
        </p>
      )}
      {error && <p className="msg error">{error}</p>}
    </div>
  );
}
