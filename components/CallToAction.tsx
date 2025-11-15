import Link from "next/link";
import React from "react";

type CallToActionProps = {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
};

export function CallToAction({ title, description, buttonHref, buttonLabel }: CallToActionProps) {
  return (
    <section className="cta">
      <div>
        <p className="cta__eyebrow">Prêt à démarrer ?</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <Link href={buttonHref} className="button bg-slate-900 text-white hover:bg-slate-800">
        {buttonLabel}
      </Link>
    </section>
  );
}
