
"use client";

import { useState } from "react";
import Link from "next/link";

const source =
  "https://www.prezydent.pl/aktualnosci/wizyty-zagraniczne/prezydent-rp-odwiedzil-kopalnie-odkrywkowa-sierra-gorda%2C130921";

const content = {
  es: {
    back: "Volver a Vinculab",
    category: "ACTUALIDAD · SOSTENIBILIDAD",
    date: "28 de noviembre de 2026",
    title:
      "Chile y Polonia: innovación y sostenibilidad en la minería del futuro",
    intro:
      "La cooperación internacional abre nuevas oportunidades para impulsar la transformación digital y la economía circular en la industria minera.",
    history:
      "El 27 de noviembre de 2026, el presidente de Polonia, Karol Nawrocki, visitó la minera Sierra Gorda SCM, en la Región de Antofagasta, destacando la importancia de la cooperación económica e industrial entre Chile y Polonia y la participación de KGHM en esta operación.",
    heading:
      "La sostenibilidad comienza en las pequeñas acciones",
    paragraph:
      "Desde Vinculab SpA vemos en este contexto una oportunidad para reflexionar sobre los desafíos medioambientales de la minería. La recuperación de botellas plásticas y sus tapas, la trazabilidad de residuos y la participación de los trabajadores representan oportunidades para avanzar hacia una economía circular.",
    circular:
      "Vinculab Circular es una iniciativa tecnológica chilena en etapa de diseño, orientada a conectar empresas, trabajadores y gestores de residuos mediante una plataforma digital.",
    features: [
      "Gestión digital de residuos reciclables.",
      "Trazabilidad mediante tecnologías QR y NFC.",
      "Indicadores de desempeño medioambiental.",
      "Incentivos para trabajadores y empresas colaboradoras.",
      "Vinculación con gestores de reciclaje.",
      "Impacto ambiental y comunitario medible."
    ],
    pilot:
      "Nuestra propuesta inicial contempla diseñar un piloto para la recuperación de botellas PET y sus tapas, con potencial de expansión hacia otros materiales, industrias y mercados internacionales.",
    vision: "Innovación chilena con visión internacional",
    international:
      "Buscamos explorar oportunidades de colaboración con empresas, instituciones y organizaciones nacionales e internacionales interesadas en la innovación tecnológica y la sostenibilidad.",
    contact: "Exploremos oportunidades de colaboración",
    button: "Contactar a Vinculab",
    sources: "Fuente oficial",
    sourceName: "Presidencia de la República de Polonia",
    disclaimer:
      "Vinculab Circular es una iniciativa independiente en etapa de diseño. Esta publicación no implica patrocinio, participación ni alianza formal con Sierra Gorda SCM, KGHM o las autoridades polacas.",
    slogan: "Innovación digital para un futuro sostenible."
  },
  en: {
    back: "Back to Vinculab",
    category: "NEWS · SUSTAINABILITY",
    date: "November 28, 2026",
    title:
      "Chile and Poland: innovation and sustainability in the future of mining",
    intro:
      "International cooperation creates new opportunities to advance digital transformation and the circular economy in the mining industry.",
    history:
      "On November 27, 2026, Polish President Karol Nawrocki visited the Sierra Gorda SCM mine in Chile's Antofagasta Region, highlighting economic and industrial cooperation between Chile and Poland and KGHM's involvement in the operation.",
    heading:
      "Sustainability begins with small actions",
    paragraph:
      "At Vinculab SpA, we see this context as an opportunity to address environmental challenges in mining. Recovering plastic bottles and their caps, improving waste traceability and encouraging employee participation can contribute to a circular economy.",
    circular:
      "Vinculab Circular is a Chilean technology initiative currently in the design stage, aimed at connecting companies, workers and recycling operators through a digital platform.",
    features: [
      "Digital management of recyclable waste.",
      "QR and NFC traceability technologies.",
      "Environmental performance indicators.",
      "Employee and contractor participation incentives.",
      "Connections with recycling operators.",
      "Measurable environmental and community impact."
    ],
    pilot:
      "Our initial proposal is to design a pilot focused on recovering PET bottles and their caps, with the potential to expand into other materials, industries and international markets.",
    vision: "Chilean innovation with a global vision",
    international:
      "We seek to explore collaboration opportunities with national and international companies, institutions and organizations interested in technological innovation and sustainability.",
    contact: "Let's explore collaboration opportunities",
    button: "Contact Vinculab",
    sources: "Official source",
    sourceName: "Presidency of the Republic of Poland",
    disclaimer:
      "Vinculab Circular is an independent initiative currently in the design stage. This publication does not imply sponsorship, participation or a formal partnership with Sierra Gorda SCM, KGHM or the Polish authorities.",
    slogan: "Digital innovation for a sustainable future."
  }
};

export default function NewsArticle() {
  const [lang, setLang] = useState<"es" | "en">("es");
  const t = content[lang];

  return (
    <main className="news-page" lang={lang}>
      <header className="news-nav">
        <Link href="/" className="news-brand">
          VINCULAB<span>.</span>
        </Link>

        <div className="news-languages">
          <button
            onClick={() => setLang("es")}
            aria-pressed={lang === "es"}
            className={lang === "es" ? "selected" : ""}
          >
            ES
          </button>
          <button
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            className={lang === "en" ? "selected" : ""}
          >
            EN
          </button>
        </div>
      </header>

      <article className="news-container">
        <Link href="/" className="news-back">
          ← {t.back}
        </Link>

        <div className="news-category">
          {t.category}
        </div>

        <p className="news-date">
          {t.date} · Vinculab SpA
        </p>

        <h1>{t.title}</h1>

        <p className="news-intro">{t.intro}</p>

        <div className="news-visual">
          <div className="news-symbol">♻</div>
          <div className="news-visual-title">
            CHILE × POLAND
          </div>
          <div className="news-visual-subtitle">
            INNOVATION · SUSTAINABILITY
          </div>
        </div>

        <p>{t.history}</p>

        <h2>{t.heading}</h2>

        <p>{t.paragraph}</p>

        <section className="circular-card">
          <div className="news-category">
            VINCULAB · GREEN TECHNOLOGY
          </div>

          <h2>Vinculab Circular</h2>

          <p>{t.circular}</p>

          <div className="circular-grid">
            {t.features.map((feature) => (
              <div
                key={feature}
                className="circular-feature"
              >
                <span>✓</span>
                {feature}
              </div>
            ))}
          </div>

          <p>{t.pilot}</p>
        </section>

        <h2>{t.vision}</h2>

        <p>{t.international}</p>

        <section className="news-contact">
          <h2>{t.contact}</h2>

          <a href="mailto:contacto@vinculab.cl">
            {t.button} →
          </a>
        </section>

        <section className="news-sources">
          <h3>{t.sources}</h3>

          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.sourceName} ↗
          </a>

          <p>{t.disclaimer}</p>
        </section>
      </article>

      <footer className="news-footer">
        <strong>VINCULAB SpA</strong>
        <p>{t.slogan}</p>
        <p>© 2026 Vinculab · Chile</p>
      </footer>

      <style jsx global>{`
        .news-page {
          min-height: 100vh;
          background: #090f19;
          color: #e2e8f0;
          font-family: Arial, sans-serif;
          line-height: 1.8;
        }

        .news-nav {
          max-width: 1200px;
          margin: auto;
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #203044;
        }

        .news-brand {
          color: white;
          font-size: 24px;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: 2px;
        }

        .news-brand span {
          color: #2dd4bf;
        }

        .news-languages {
          display: flex;
          gap: 8px;
        }

        .news-languages button {
          border: 1px solid #334155;
          background: transparent;
          color: #94a3b8;
          padding: 8px 14px;
          border-radius: 7px;
          cursor: pointer;
        }

        .news-languages button.selected {
          color: #2dd4bf;
          border-color: #2dd4bf;
        }

        .news-container {
          max-width: 940px;
          margin: auto;
          padding: 48px 24px 80px;
        }

        .news-back {
          color: #94a3b8;
          text-decoration: none;
          font-size: 14px;
        }

        .news-category {
          color: #2dd4bf;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-top: 32px;
        }

        .news-date {
          color: #94a3b8;
          font-size: 14px;
        }

        .news-container h1 {
          color: #f8fafc;
          font-size: clamp(32px, 5vw, 56px);
          line-height: 1.15;
          letter-spacing: -1.5px;
          font-weight: 800;
          margin: 20px 0;
        }

        .news-container p {
          margin: 20px 0;
        }

        .news-container .news-intro {
          color: #94a3b8;
          font-size: 21px;
        }

        .news-visual {
          margin: 36px 0;
          padding: 40px 20px;
          border: 1px solid #205d59;
          border-radius: 18px;
          text-align: center;
          background:
            radial-gradient(
              ellipse at center,
              #164e46,
              #0a1723
            );
        }

        .news-symbol {
          color: #5eead4;
          font-size: 70px;
          line-height: 1.3;
        }

        .news-visual-title {
          font-size: clamp(22px, 4vw, 40px);
          font-weight: 800;
          letter-spacing: 4px;
          color: white;
        }

        .news-visual-subtitle {
          font-size: 11px;
          color: #99f6e4;
          letter-spacing: 3px;
        }

        .news-container h2 {
          font-size: clamp(24px, 3vw, 32px);
          line-height: 1.3;
          color: white;
          margin: 36px 0 16px;
        }

        .circular-card {
          background: linear-gradient(
            135deg,
            #0b2b2c,
            #102032
          );
          border: 1px solid #235c59;
          border-radius: 18px;
          padding: 32px;
          margin: 36px 0;
        }

        .circular-card .news-category {
          margin-top: 0;
        }

        .circular-card h2 {
          color: #5eead4;
          font-size: 36px;
          margin-top: 16px;
        }

        .circular-grid {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin: 24px 0;
        }

        .circular-feature {
          background: #ffffff08;
          border: 1px solid #ffffff16;
          border-radius: 10px;
          padding: 14px;
          font-size: 14px;
          display: flex;
          gap: 12px;
        }

        .circular-feature span {
          color: #2dd4bf;
          font-weight: bold;
        }

        .news-contact {
          text-align: center;
          background: #111f30;
          border: 1px solid #263b50;
          padding: 28px;
          border-radius: 16px;
          margin: 40px 0;
        }

        .news-contact h2 {
          margin-top: 0;
          margin-bottom: 24px;
        }

        .news-contact a {
          display: inline-block;
          background: linear-gradient(
            90deg,
            #1477ee,
            #0dada7
          );
          color: white;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: bold;
        }

        .news-sources {
          border-top: 1px solid #263b50;
          padding-top: 24px;
        }

        .news-sources h3 {
          font-size: 16px;
          color: white;
        }

        .news-sources a {
          color: #5eead4;
          font-size: 14px;
        }

        .news-sources p {
          color: #94a3b8;
          font-size: 12px;
        }

        .news-footer {
          text-align: center;
          border-top: 1px solid #263b50;
          padding: 40px 20px;
          color: #94a3b8;
          font-size: 13px;
        }

        .news-footer strong {
          color: white;
          letter-spacing: 2px;
          font-size: 20px;
        }

        @media (max-width: 600px) {
          .news-container {
            padding: 28px 18px 48px;
          }

          .circular-grid {
            grid-template-columns: 1fr;
          }

          .circular-card {
            padding: 22px;
          }

          .news-visual {
            padding: 28px 12px;
          }
        }
      `}</style>
    </main>
  );
}
