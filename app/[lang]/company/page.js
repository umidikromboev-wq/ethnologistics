import LeadButton from "../../../components/LeadButton";
import { LOCALES, normalizeLang, href, absHref, alternatesFor, tr, socialFor } from "../../../lib/locales";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import PageHero from "../../../components/PageHero";
import Reveal from "../../../components/Reveal";
import { COMPANY } from "../../../lib/content";
import { CONTACT } from "../../../lib/data";
import { IconCheck } from "../../../components/icons";
import T from "../../../components/T";

const META = {
  title: "О компании Ethno Logistics",
  description: "Ethno Logistics — международная транспортно-логистическая компания с 2015 года. Доставка авиа и авто, выкуп, 8 стран в сети.",
};

export async function generateMetadata({ params }) {
  const lang = normalizeLang((await params).lang);
  return {
    title: tr(META.title, lang),
    description: tr(META.description, lang),
    alternates: alternatesFor("/company", lang),
    ...socialFor("/company", lang, tr(META.title, lang), tr(META.description, lang)),
  };
}

export default async function CompanyPage({ params }) {
  const lang = normalizeLang((await params).lang);
  return (
    <>
      <Header />
      <main>
        <PageHero lang={lang}
          crumb="О компании"
          img="/img/warehouse.webp"
          title={COMPANY.title}
          sub={COMPANY.text}
        >
          <LeadButton className="btn btn--light btn--lg" source="О компании — связаться">{<T s={"Связаться с нами"} />}</LeadButton>
        </PageHero>

        <section className="section">
          <div className="wrap">
            <div className="shead"><span className="eyebrow">{<T s={"География"} />}</span><h2>{<T s={"Возим между 8 странами"} />}</h2></div>
            <div className="grid cols-4">
              {COMPANY.countries.map((c, i) => (
                <Reveal key={c} className="card" delay={i * 30} style={{ textAlign: "center" }}>
                  <h3 style={{ marginBottom: 0 }}>{<T s={c} />}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section panel">
          <div className="wrap">
            <div className="shead"><span className="eyebrow">{<T s={"Документация"} />}</span><h2>{<T s={"Все документы — в открытом доступе"} />}</h2></div>
            <div className="grid cols-2" style={{ maxWidth: "52rem", margin: "0 auto" }}>
              {COMPANY.docs.map((d, i) => (
                <Reveal key={d} className="aud" delay={i * 30} style={{ display: "flex", alignItems: "center", gap: ".8rem", padding: "1.2rem 1.5rem" }}>
                  <IconCheck style={{ width: 20, height: 20, color: "var(--accent)", flexShrink: 0 }} />
                  <span style={{ fontWeight: 600 }}>{<T s={d} />}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
