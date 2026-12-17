function StatusBadge({ estado }) {
  const styles = {
    Completada: "bg-success-subtle text-success border border-success-subtle",
    "En Progreso": "bg-warning-subtle text-warning-emphasis border border-warning-subtle",
    Pendiente: "bg-secondary-subtle text-secondary border border-secondary-subtle",
  };

  const badgeClass =
    styles[estado] ||
    "bg-secondary-subtle text-secondary border border-secondary-subtle";

  return (
    <span className={`badge rounded-pill px-3 py-2 fw-medium ${badgeClass}`}>
      ● {estado}
    </span>
  );
}

export default StatusBadge;
