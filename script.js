const translations = {
  en: {
    nav_services: "Services",
    nav_how: "How It Works",
    nav_compliance: "Compliance",
    nav_contact: "Contact",
    hero_eyebrow: "Swiss Crypto-Fiat Exchange Desk",
    hero_sro_badge: "SRO Member - PolyReg",
    hero_title: "Exchange BTC, ETH, USDT and USDC directly with CHF.",
    hero_text:
      "Swissp2p GmbH offers fast and transparent crypto-to-fiat and fiat-to-crypto conversion for clients in Switzerland, with a compliance-first operating model.",
    hero_cta_primary: "Request a Quote",
    hero_cta_secondary: "View Compliance",
    hero_panel_label: "Operational Highlights",
    highlight_1: "Swiss market focus",
    highlight_2: "Simple onboarding with KYC",
    highlight_3: "Transparent quote before execution",
    highlight_4: "Support for bank transfer and TWINT",
    services_eyebrow: "What We Do",
    services_title: "Built for Swiss clients who want a direct crypto-CHF channel.",
    feature_1_title: "Fiat to Crypto",
    feature_1_text:
      "Convert CHF into BTC, ETH, USDT or USDC with clear rates and execution details.",
    feature_2_title: "Crypto to Fiat",
    feature_2_text:
      "Sell supported cryptocurrencies and settle in Swiss Franc (CHF) to your verified account.",
    feature_3_title: "Compliance-Led Operations",
    feature_3_text:
      "Process design aligned with Swiss AML standards, sanctions screening and risk checks.",
    how_eyebrow: "How It Works",
    how_title: "A simple 3-step flow.",
    step_1_title: "Verification",
    step_1_text: "Complete account setup and identity verification.",
    step_2_title: "Get a Quote",
    step_2_text: "Receive a transparent conversion quote for your pair and amount.",
    step_3_title: "Settle",
    step_3_text: "Execute and settle via approved payment rails and verified wallets.",
    compliance_eyebrow: "Regulatory Positioning",
    compliance_title: "Compliance is part of the product, not an afterthought.",
    compliance_text:
      "Swissp2p GmbH is an approved SRO member with PolyReg and operates with AML-oriented controls including KYC, sanctions checks and transaction risk review.",
    compliance_note:
      "Note: Service availability may depend on onboarding status and applicable Swiss regulatory requirements.",
    status_title: "Company Snapshot",
    status_company: "Entity",
    status_location: "Location",
    status_scope: "Core Scope",
    status_scope_value: "BTC/ETH/USDT/USDC to CHF exchange",
    status_channel: "Channels",
    status_channel_value: "Online platform (website/app roadmap)",
    status_regulatory: "Regulatory Status",
    status_regulatory_value: "SRO Member (PolyReg)",
    contact_eyebrow: "Contact",
    contact_title: "Talk to Swissp2p",
    contact_text:
      "For onboarding, partnerships, or exchange requests, contact us directly.",
    footer_rights: "All rights reserved."
  },
  de: {
    nav_services: "Leistungen",
    nav_how: "Ablauf",
    nav_compliance: "Compliance",
    nav_contact: "Kontakt",
    hero_eyebrow: "Schweizer Krypto-Fiat Exchange Desk",
    hero_sro_badge: "SRO Mitglied - PolyReg",
    hero_title: "BTC, ETH, USDT und USDC direkt gegen CHF tauschen.",
    hero_text:
      "Swissp2p GmbH bietet schnelle und transparente Umtaeusche zwischen Krypto und Fiat fuer Kundinnen und Kunden in der Schweiz mit einem Compliance-First-Ansatz.",
    hero_cta_primary: "Angebot anfragen",
    hero_cta_secondary: "Compliance ansehen",
    hero_panel_label: "Betriebliche Highlights",
    highlight_1: "Fokus auf den Schweizer Markt",
    highlight_2: "Einfaches Onboarding mit KYC",
    highlight_3: "Transparente Offerte vor Ausfuehrung",
    highlight_4: "Unterstuetzung fuer Bankueberweisung und TWINT",
    services_eyebrow: "Unser Angebot",
    services_title: "Entwickelt fuer Schweizer Kundschaft mit direktem Krypto-CHF Kanal.",
    feature_1_title: "Fiat zu Krypto",
    feature_1_text:
      "CHF in BTC, ETH, USDT oder USDC mit klaren Kursen und Ausfuehrungsdetails wechseln.",
    feature_2_title: "Krypto zu Fiat",
    feature_2_text:
      "Unterstuetzte Kryptowaehrungen verkaufen und in CHF auf ein verifiziertes Konto auszahlen.",
    feature_3_title: "Compliance als Grundlage",
    feature_3_text:
      "Prozesse ausgerichtet an Schweizer AML-Standards, Sanktionspruefung und Risikokontrolle.",
    how_eyebrow: "So funktioniert es",
    how_title: "Ein einfacher Ablauf in 3 Schritten.",
    step_1_title: "Verifizierung",
    step_1_text: "Konto eroeffnen und Identitaetspruefung abschliessen.",
    step_2_title: "Offerte",
    step_2_text: "Eine transparente Offerte fuer Handelspaar und Betrag erhalten.",
    step_3_title: "Abwicklung",
    step_3_text: "Ausfuehrung und Settlement ueber freigegebene Zahlungswege und Wallets.",
    compliance_eyebrow: "Regulatorische Position",
    compliance_title: "Compliance ist Teil des Produkts.",
    compliance_text:
      "Swissp2p GmbH ist als SRO-Mitglied bei PolyReg zugelassen und arbeitet mit AML-orientierten Kontrollen wie KYC, Sanktionspruefungen und Transaktionsrisiko-Checks.",
    compliance_note:
      "Hinweis: Die Verfuegbarkeit von Dienstleistungen kann von Onboarding-Status und regulatorischen Anforderungen abhaengen.",
    status_title: "Unternehmensprofil",
    status_company: "Firma",
    status_location: "Standort",
    status_scope: "Kernbereich",
    status_scope_value: "BTC/ETH/USDT/USDC gegen CHF",
    status_channel: "Kanaele",
    status_channel_value: "Online Plattform (Website/App Roadmap)",
    status_regulatory: "Regulatorischer Status",
    status_regulatory_value: "SRO Mitglied (PolyReg)",
    contact_eyebrow: "Kontakt",
    contact_title: "Mit Swissp2p sprechen",
    contact_text:
      "Fuer Onboarding, Partnerschaften oder Exchange-Anfragen kontaktieren Sie uns direkt.",
    footer_rights: "Alle Rechte vorbehalten."
  }
};

const applyLanguage = (lang) => {
  const dictionary = translations[lang] || translations.en;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  localStorage.setItem("swissp2p_lang", lang);
};

const setupLanguageButtons = () => {
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.lang);
    });
  });
};

const setupReveal = () => {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((element) => observer.observe(element));
};

const setYear = () => {
  const yearNode = document.getElementById("year");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
};

const init = () => {
  const saved = localStorage.getItem("swissp2p_lang");
  const defaultLang = saved && translations[saved] ? saved : "en";
  applyLanguage(defaultLang);
  setupLanguageButtons();
  setupReveal();
  setYear();
};

init();
