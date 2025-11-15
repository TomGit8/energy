import { CallToAction } from "@/components/CallToAction";
import { EnergyMix } from "@/components/EnergyMix";
import { FeatureList } from "@/components/FeatureList";
import { Hero } from "@/components/Hero";
import { StatGrid } from "@/components/StatGrid";
import { TimelineChart } from "@/components/TimelineChart";

const DATA_URL =
  "https://odre.opendatasoft.com/api/records/1.0/search/?dataset=eco2mix-national-tr&q=&rows=48&sort=-date_heure&refine.granularite=Horaire";

type EnergyFields = {
  date_heure: string;
  date: string;
  consommation?: number;
  nucleaire?: number;
  gaz?: number;
  charbon?: number;
  fioul?: number;
  eolien?: number;
  hydraulique?: number;
  solaire?: number;
  bioenergies?: number;
  taux_co2?: number;
  ech_physiques?: number;
};

type ApiResponse = {
  records: {
    fields: EnergyFields;
  }[];
};

type NumericField =
  | "consommation"
  | "nucleaire"
  | "gaz"
  | "charbon"
  | "fioul"
  | "eolien"
  | "hydraulique"
  | "solaire"
  | "bioenergies"
  | "taux_co2"
  | "ech_physiques";

type MixSource = {
  label: string;
  color: string;
  fields: NumericField[];
};

const mixSources: MixSource[] = [
  { label: "Nucléaire", color: "#0f172a", fields: ["nucleaire"] },
  { label: "Hydraulique", color: "#0284c7", fields: ["hydraulique"] },
  { label: "Éolien", color: "#14b8a6", fields: ["eolien"] },
  { label: "Solaire", color: "#f59e0b", fields: ["solaire"] },
  { label: "Bioénergies", color: "#84cc16", fields: ["bioenergies"] },
  { label: "Gaz", color: "#ef4444", fields: ["gaz"] },
  { label: "Charbon", color: "#f97316", fields: ["charbon"] },
  { label: "Fioul", color: "#94a3b8", fields: ["fioul"] }
];

const features = [
  {
    title: "Données officielles RTE/Enedis",
    description: "Lecture directe de l'API ODRE / data.gouv, rafraîchie toutes les quinze minutes avec mise en cache intelligente."
  },
  {
    title: "Visualisations explicites",
    description: "Courbes, mix énergétique et indicateurs clés prêts pour un suivi opérationnel ou pour alimenter vos présentations."
  },
  {
    title: "Réutilisation libre",
    description: "Exportez les séries en CSV ou branchez vos outils internes grâce à une architecture Next.js 14 full server components."
  }
];

const sumNumbers = (values: Array<number | undefined>) => {
  let total = 0;

  for (const value of values) {
    if (typeof value === "number") {
      total += value;
    }
  }

  return total;
};

async function getEnergyRecords(): Promise<EnergyFields[]> {
  const response = await fetch(DATA_URL, { next: { revalidate: 300 } });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les données énergétiques.");
  }

  const data = (await response.json()) as ApiResponse;

  return data.records.map((record) => record.fields);
}

const formatPower = (value?: number, { signed = false }: { signed?: boolean } = {}) => {
  if (typeof value !== "number") {
    return "Donnée indisponible";
  }

  const formatted = `${(value / 1000).toFixed(1)} GW`;

  if (signed && value > 0) {
    return `+${formatted}`;
  }

  return formatted;
};

const formatPercentage = (value: number) => `${value.toFixed(0)} %`;

const formatDate = (isoDate?: string) => {
  if (!isoDate) {
    return "—";
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(isoDate));
};

export default async function HomePage() {
  let records: EnergyFields[] = [];

  try {
    records = await getEnergyRecords();
  } catch (error) {
    console.error(error);
  }

  const latest = records[0];
  const renewableProduction = latest ? sumNumbers([latest.eolien, latest.solaire, latest.hydraulique, latest.bioenergies]) : 0;
  const renewableShare =
    latest && latest.consommation ? (renewableProduction / latest.consommation) * 100 : 0;

  const stats = latest
    ? [
        { label: "Consommation instantanée", value: formatPower(latest.consommation) },
        { label: "Production nucléaire", value: formatPower(latest.nucleaire) },
        { label: "Part renouvelable", value: formatPercentage(renewableShare) },
        { label: "Intensité carbone", value: `${latest.taux_co2 ?? "?"} gCO2/kWh` }
      ]
    : [{ label: "Statut", value: "Données en cours de chargement" }];

  const timelinePoints = records
    .slice(0, 16)
    .reverse()
    .map((entry) => ({
      date: new Date(entry.date_heure),
      consommation: entry.consommation ?? 0,
      eolien: entry.eolien ?? 0
    }));

  const mixSlices = latest
    ? mixSources
        .map((source) => ({
          label: source.label,
          color: source.color,
          value: sumNumbers(source.fields.map((field) => latest[field]))
        }))
        .filter((slice) => slice.value > 0)
    : [];

  const mixTotal = sumNumbers(mixSlices.map((slice) => slice.value));

  const lastUpdate = formatDate(latest?.date_heure);

  return (
    <>
      <Hero
        eyebrow="Baromètre énergie France"
        title="Visualiser la production électrique française en temps réel"
        subtitle="Dashboard Next.js connecté à l’API ODRE / data.gouv pour suivre consommation, mix énergétique et intensité carbone. À réutiliser tel quel ou à intégrer dans vos propres outils."
        actions={[
          {
            label: "Explorer les données",
            href: "#temps-reel"
          },
          {
            label: "Docs de l’API",
            href: "https://odre.opendatasoft.com/explore/dataset/eco2mix-national-tr/",
            variant: "ghost"
          }
        ]}
      />

      <section aria-live="polite">
        <StatGrid stats={stats} />
        <p className="stat-grid__hint">Dernière mise à jour : {lastUpdate}</p>
      </section>

      <section id="temps-reel" className="viz-grid">
        <TimelineChart
          title="Consommation vs production éolienne"
          description="Granularité 15 min via eco2mix-national-tr. Les surfaces et courbes reflètent la puissance en MW."
          points={timelinePoints}
        />
        <div className="viz-panel">
          <p className="eyebrow">Export et interconnexions</p>
          <h3>Solde physique</h3>
          <p className="viz-panel__highlight">{formatPower(latest?.ech_physiques, { signed: true })}</p>
          <p className="viz-panel__description">
            Valeur positive = export net, valeur négative = import net (en MW). Données consolidées par RTE pour l’ensemble des
            interconnexions européennes.
          </p>
          <dl className="key-value-list">
            <div>
              <dt>Prévision J</dt>
              <dd>{latest?.consommation ? `${(latest.consommation / 1000).toFixed(1)} GW` : "—"}</dd>
            </div>
            <div>
              <dt>Part renouvelable</dt>
              <dd>{formatPercentage(renewableShare)}</dd>
            </div>
            <div>
              <dt>Intensité carbone</dt>
              <dd>{latest?.taux_co2 ?? "—"} gCO2/kWh</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="mix" className="viz-grid">
        <EnergyMix
          title="Répartition instantanée de la production"
          description="Nucléaire, hydraulique, thermiques et renouvelables sont pondérés d’après les données RTE. Les valeurs sont agrégées en MW, converties ici en GW."
          slices={mixSlices}
          total={mixTotal}
        />
        <FeatureList heading="Pourquoi suivre ce mix ?" features={features} />
      </section>

      <section id="ressources" className="split-section">
        <div>
          <p className="eyebrow">Ressources ouvertes</p>
          <h2>Construisez vos propres tableaux de bord.</h2>
          <p>
            Les données proviennent du portail Open Data Réseaux Énergies (ODRE) et sont publiées sur data.gouv.fr. Toutes les routes API
            sont documentées et exploitables gratuitement dans vos scripts, notebooks ou entrepôts.
          </p>
        </div>
        <ul>
          <li>
            <h3>Point d’entrée API</h3>
            <p>
              <code>https://odre.opendatasoft.com/api/records/1.0/search/?dataset=eco2mix-national-tr</code>
            </p>
          </li>
          <li>
            <h3>Granularité</h3>
            <p>15 minutes en temps réel, J-1 disponible pour valider vos modèles de prévision.</p>
          </li>
          <li>
            <h3>Licence</h3>
            <p>Licence Ouverte / Open Licence Etalab — usage libre avec attribution.</p>
          </li>
        </ul>
      </section>

      <CallToAction
        title="Réutilisez l’API data.gouv dans vos projets énergie"
        description="Forkez ce repo Next.js pour alimenter vos dashboards internes, vos storymaps ou vos newsletters énergie."
        buttonLabel="Voir le dataset sur data.gouv"
        buttonHref="https://www.data.gouv.fr/fr/datasets/eco2mix-mix-energetique/"
      />
    </>
  );
}
