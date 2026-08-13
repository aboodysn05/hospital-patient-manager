import { useState } from "react";
import PatientForm from "./components/PatientForm";
import PatientList from "./components/PatientList";
import "./App.css";

function App() {
  const [patients, setPatients] = useState([]);

  function handleAddPatient(newPatient) {
    setPatients([...patients, newPatient]);
  }

  function handleDeletePatient(indexToDelete) {
    setPatients(patients.filter((_, index) => index !== indexToDelete));
  }

  return (
    <main>
      <PatientForm onAddPatient={handleAddPatient} />
      <PatientList patients={patients} onDelete={handleDeletePatient} />
    </main>
  );
}

export default App;