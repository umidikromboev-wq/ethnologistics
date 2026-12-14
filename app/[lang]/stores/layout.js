import { normalizeLang, alternatesFor, socialFor, tr } from "../../../lib/locales";

// page.js — клиентский компонент, поэтому метаданные страницы задаются здесь
export async function generateMetadata({ params }) {
  const lang = normalizeLang((await params).lang);
  const title = tr("Лучшие магазины для покупок с доставкой в Узбекистан", lang);
  const description = tr("Заказывайте в этих магазинах и получайте посылки в Узбекистане через Ethno Logistics — мы выкупим, привезём и оформим таможню.", lang);
  return {
    title,
    description,
    alternates: alternatesFor("/stores", lang),
    ...socialFor("/stores", lang, title, description),
  };
}

export default function Layout({ children }) {
  return children;
}
