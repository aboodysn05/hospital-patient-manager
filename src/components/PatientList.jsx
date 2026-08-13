import PatientItem from "./PatientItem";

function PatientList({ patients, onDelete }) {
  return (
    <section>
      <h2>Patients</h2>

      {patients.length === 0 ? (
        <p>No patients yet.</p>
      ) : (
        patients.map((patient, index) => (
          <PatientItem
            key={index}
            patient={patient}
            index={index}
            onDelete={onDelete}
          />
        ))
      )}
    </section>
  );
}

export default PatientList;