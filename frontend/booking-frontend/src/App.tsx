import { useState } from "react";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import AvailabilityChecker from "./components/AvailabilityChecker";
import "./App.css";

export default function App() {
  // Ito yung nagpapa-refresh sa listahan kapag may bagong booking
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="container">
      <h1>💈 Booking App</h1>

      <div className="grid">
        {/* Form para sa pag-book */}
        <AppointmentForm onCreated={() => setRefreshKey((k) => k + 1)} />

        {/* Tool para mag-check kung available ang slot */}
        <AvailabilityChecker />
      </div>

      {/* Listahan ng lahat ng appointments */}
      <AppointmentList refreshKey={refreshKey} />
    </div>
  );
}
