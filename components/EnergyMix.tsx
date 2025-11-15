type MixSlice = {
  label: string;
  value: number;
  color: string;
};

type EnergyMixProps = {
  title: string;
  description: string;
  slices: MixSlice[];
  total: number;
};

const formatPercent = (value: number, total: number) => {
  if (!total) {
    return "0 %";
  }

  return `${Math.round((value / total) * 100)} %`;
};

const formatPower = (value: number) => `${(value / 1000).toFixed(1)} GW`;

export function EnergyMix({ title, description, slices, total }: EnergyMixProps) {
  if (!slices.length || total === 0) {
    return null;
  }

  return (
    <div className="viz-panel energy-mix">
      <div>
        <p className="eyebrow">Mix de production</p>
        <h3>{title}</h3>
        <p className="viz-panel__description">{description}</p>
      </div>

      <div className="energy-mix__bar" role="img" aria-label="Répartition du mix électrique français">
        {slices.map((slice) => {
          const width = (slice.value / total) * 100;
          return (
            <span
              key={slice.label}
              className="energy-mix__bar-slice"
              style={{
                width: `${width}%`,
                backgroundColor: slice.color
              }}
              title={`${slice.label} : ${formatPower(slice.value)} (${formatPercent(slice.value, total)})`}
            />
          );
        })}
      </div>

      <ul className="energy-mix__legend">
        {slices.map((slice) => (
          <li key={slice.label}>
            <span className="legend-dot" style={{ backgroundColor: slice.color }} aria-hidden />
            <div>
              <p className="energy-mix__legend-label">{slice.label}</p>
              <p className="energy-mix__legend-value">
                {formatPower(slice.value)} · {formatPercent(slice.value, total)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
