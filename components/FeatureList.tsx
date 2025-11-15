import React from "react";

type Feature = {
  title: string;
  description: string;
};

type FeatureListProps = {
  heading: string;
  features: Feature[];
};

export function FeatureList({ heading, features }: FeatureListProps) {
  return (
    <section className="feature-list">
      <h2>{heading}</h2>
      <div className="feature-list__grid">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <div className="feature-card__icon" aria-hidden>
              ✦
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
