type TimelinePoint = {
  date: Date;
  consommation: number;
  eolien: number;
};

type TimelineChartProps = {
  title: string;
  description: string;
  points: TimelinePoint[];
};

const formatter = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit"
});

export function TimelineChart({ title, description, points }: TimelineChartProps) {
  if (points.length === 0) {
    return null;
  }

  const width = 520;
  const height = 220;
  const values = points.flatMap((point) => [point.consommation, point.eolien]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const step = points.length > 1 ? width / (points.length - 1) : width;

  const toY = (value: number) => {
    const normalized = (value - min) / range;
    return height - normalized * height;
  };

  const buildPath = (accessor: (point: TimelinePoint) => number) =>
    points
      .map((point, index) => {
        const command = index === 0 ? "M" : "L";
        return `${command} ${index * step} ${toY(accessor(point)).toFixed(1)}`;
      })
      .join(" ");

  const consommationPath = buildPath((point) => point.consommation);
  const eolienPath = buildPath((point) => point.eolien);

  // show at most 6 ticks on axis
  const tickModulo = Math.ceil(points.length / 6);

  return (
    <div className="viz-panel timeline-chart">
      <div>
        <p className="eyebrow">Suivi temps réel</p>
        <h3>{title}</h3>
        <p className="viz-panel__description">{description}</p>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} className="timeline-chart__svg">
        <defs>
          <linearGradient id="consumptionFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(14,165,233,0.25)" />
            <stop offset="100%" stopColor="rgba(14,165,233,0)" />
          </linearGradient>
        </defs>
        <path d={`${consommationPath} V ${height} H 0 Z`} fill="url(#consumptionFill)" opacity={0.6} />
        <path d={consommationPath} className="timeline-chart__line timeline-chart__line--consumption" />
        <path d={eolienPath} className="timeline-chart__line timeline-chart__line--wind" />
      </svg>

      <div className="timeline-chart__axis">
        {points.map((point, index) => {
          if (index % tickModulo !== 0 && index !== points.length - 1) {
            return null;
          }

          return (
            <span key={point.date.toISOString()}>
              {formatter.format(point.date)}
            </span>
          );
        })}
      </div>

      <ul className="timeline-chart__legend">
        <li>
          <span aria-hidden className="legend-dot legend-dot--consumption" />
          Consommation
        </li>
        <li>
          <span aria-hidden className="legend-dot legend-dot--wind" />
          Production éolienne
        </li>
      </ul>
    </div>
  );
}
