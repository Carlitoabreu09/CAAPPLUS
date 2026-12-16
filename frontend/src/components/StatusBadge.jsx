function StatusBadge({ estado }) {
  const color =
    estado === "Completada"
      ? "success"
      : estado === "En Progreso"
      ? "warning"
      : "secondary";

  return (
    <span className={`badge bg-${color}`}>
      {estado}
    </span>
  );
}

export default StatusBadge;