import Link from "next/link";
import React from "react";

type ActionButton = {
  label: string;
  href: string;
  variant?: "primary" | "ghost";
};

type HeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  actions?: ActionButton[];
};

const buttonClass = (variant: ActionButton["variant"]) => {
  if (variant === "ghost") {
    return "border border-current text-sky-800 hover:bg-slate-100";
  }

  return "bg-sky-600 text-white hover:bg-sky-700";
};

export function Hero({ eyebrow, title, subtitle, actions = [] }: HeroProps) {
  return (
    <section className="hero">
      {eyebrow && <p className="hero__eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="hero__subtitle">{subtitle}</p>
      {actions.length > 0 && (
        <div className="hero__actions">
          {actions.map((action) => (
            <Link key={action.label} href={action.href} className={`button ${buttonClass(action.variant)}`}>
              {action.label}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
