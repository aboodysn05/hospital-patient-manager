import { useState } from "react";

function PatientForm({ onAddPatient }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  function handleFormAction() {
    const newPatient = { name, age, department };

    if (onAddPatient) {
      onAddPatient(newPatient);
    }

    setName("");
    setAge("");
    setDepartment("");
  }

  return (
    <section>
      <h1>Hospital Patient Manager</h1>
      <form action={handleFormAction}>
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button type="submit">Add Patient</button>
      </form>
    </section>
  );
}

export default PatientForm;