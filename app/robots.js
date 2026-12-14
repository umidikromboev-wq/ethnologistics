import { SITE_ORIGIN } from "../lib/locales";

// Поисковые и AI-боты, для которых сайт открыт явно
const BOTS = ["Googlebot", "Bingbot", "YandexBot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Claude-SearchBot", "Claude-User", "ClaudeBot"];
const rule = (userAgent) => ({ userAgent, allow: "/", disallow: ["/api/"] });

export default function robots() {
  return {
    rules: [rule("*"), rule(BOTS)],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
