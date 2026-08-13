function PatientItem({ patient, index, onDelete }) {
  return (
    <div className="patient-item">
      <span>
        {index + 1}. {patient.name} - Age: {patient.age} - Department: {patient.department}
      </span>
      <button onClick={() => onDelete(index)}>Delete</button>
    </div>
  );
}

export default PatientItem;