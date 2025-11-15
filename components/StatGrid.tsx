import React from "react";

type Stat = {
  label: string;
  value: string;
};

type StatGridProps = {
  stats: Stat[];
};

export function StatGrid({ stats }: StatGridProps) {
  return (
    <section className="stat-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-grid__item">
          <p className="stat-grid__value">{stat.value}</p>
          <p className="stat-grid__label">{stat.label}</p>
        </div>
      ))}
    </section>
  );
}
