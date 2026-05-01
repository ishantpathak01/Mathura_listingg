export default function StatsBar({ property }) {
  const stats = [
    { num: `${property.bhk} BHK`, label: "Configuration" },
    { num: `${property.area}`, label: "Sq. Ft. Area" },
    { num: property.floor, label: "Floor" },
    { num: property.possession, label: "Status" },
  ];

  return (
    <div className="stats-bar">
      {stats.map((s) => (
        <div key={s.label} className="stat-item">
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
