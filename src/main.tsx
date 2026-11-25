import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

// Origem do lead: identifica de onde o cliente veio (Google, Instagram, OLX etc.)
// e coloca no final da mensagem do WhatsApp para o CRM etiquetar o canal.
const detectLeadSource = (): string => {
  try {
    const saved = sessionStorage.getItem("fa_lead_source");
    if (saved) return saved;
  } catch (e) { /* ignore */ }
  const p = new URLSearchParams(window.location.search);
  const utm = (p.get("utm_source") || "").toLowerCase();
  const ref = (document.referrer || "").toLowerCase();
  const map: [string, string][] = [
    ["google", "Google"], ["instagram", "Instagram"], ["ig", "Instagram"], ["facebook", "Facebook"],
    ["fb", "Facebook"], ["olx", "OLX"], ["napista", "NaPista"], ["webmotors", "Webmotors"],
    ["icarros", "iCarros"], ["mercadolivre", "Mercado Livre"], ["tiktok", "TikTok"],
    ["youtube", "YouTube"], ["bing", "Bing"], ["whatsapp", "WhatsApp"],
  ];
  let src = "Site direto";
  if (p.get("gclid") || p.get("gbraid") || p.get("wbraid")) {
    src = "Google Ads";
  } else if (utm) {
    const hit = map.find(([k]) => utm === k || utm.includes(k));
    src = hit ? hit[1] : utm.charAt(0).toUpperCase() + utm.slice(1);
  } else if (p.get("fbclid")) {
    src = "Facebook/Instagram";
  } else if (ref && !ref.includes("fortalauto.com.br")) {
    const hit = map.find(([k]) => k.length > 2 && ref.includes(k));
    if (hit) {
      src = hit[1];
    } else {
      try { src = "Link " + new URL(document.referrer).hostname.replace("www.", ""); } catch (e) { /* ignore */ }
    }
  }
  try { sessionStorage.setItem("fa_lead_source", src); } catch (e) { /* ignore */ }
  return src;
};

const leadSource = detectLeadSource();

document.addEventListener(
  "click",
  (event) => {
    const target = event.target as HTMLElement | null;
    const link = target?.closest ? (target.closest("a") as HTMLAnchorElement | null) : null;
    if (!link || !link.href || !/wa\.me|api\.whatsapp\.com/.test(link.href)) return;
    try {
      const url = new URL(link.href);
      const text = url.searchParams.get("text") || "Olá! Estou vindo pelo site da Fortal Auto e gostaria de mais informações.";
      if (!text.includes("[Origem:")) {
        url.searchParams.set("text", text + " [Origem: " + leadSource + "]");
        link.href = url.toString();
      }
    } catch (e) { /* ignore */ }
  },
  true
);

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
