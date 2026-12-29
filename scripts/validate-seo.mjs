import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const output = join(process.cwd(), "out");
const read = (file) => readFileSync(join(output, file), "utf8");

const required = [
  "index.html",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "icon-512.png",
  "parlons-projet/index.html",
  "services/creation-sites-web/index.html",
  "services/applications-web-mobiles/index.html",
  "services/plateformes-metier-automatisation/index.html",
  "services/refonte-maintenance-audit/index.html",
  "a-propos/index.html",
  "services/index.html",
  "centre-daide/index.html",
  "faq/index.html",
  "contact/index.html",
  "signaler-un-probleme/index.html",
  "maintenance-support/index.html",
  "mentions-legales/index.html",
  "politique-de-confidentialite/index.html",
  "politique-de-cookies/index.html",
  "conditions-generales-d-utilisation/index.html",
  "conditions-generales-de-vente/index.html",
  "politique-de-remboursement/index.html",
];

for (const file of required) {
  assert.ok(existsSync(join(output, file)), "SEO export is missing: " + file);
}

const home = read("index.html");
const projectPage = read("parlons-projet/index.html");
const maintenanceSupportPage = read("maintenance-support/index.html");
assert.match(
  maintenanceSupportPage,
  /href="\/parlons-projet\/\?carbone_request=maintenance"/,
  "The maintenance support CTA must open the dedicated maintenance plan selector."
);
assert.doesNotMatch(
  maintenanceSupportPage,
  /\/parlons-projet\/#maintenance/,
  "The maintenance support CTA must not use the removed pricing-page fragment."
);
const socialImageTemplate = read("og-image.html");
assert.doesNotMatch(
  socialImageTemplate,
  /googletagmanager\.com|GTM-NP4ZWGNF/,
  "The social preview image template must not load Google Tag Manager."
);
const rootLayout = readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf8");
const rootHead = rootLayout.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? "";
assert.doesNotMatch(
  rootHead,
  /googletagmanager\.com|GTM-NP4ZWGNF|function gtag/,
  "Google Tag Manager must not load from the static HTML before a visitor gives consent."
);

const cookieConsentSource = readFileSync(join(process.cwd(), "src/components/cookie-consent.tsx"), "utf8");
const pricingExperienceSource = readFileSync(join(process.cwd(), "src/components/pricing-experience.tsx"), "utf8");
assert.match(cookieConsentSource, /regionalPersonalization: boolean/, "Regional adaptation must have its own stored consent choice.");
assert.ok(cookieConsentSource.includes("regionalPersonalization: choices.regionalPersonalization"), "Regional adaptation must be persisted with the other consent choices.");
assert.match(cookieConsentSource, /Adaptation régionale/, "The preferences UI must expose regional adaptation separately.");
assert.match(cookieConsentSource, /if \(!mode \|\| mode === "hidden"\) return null/, "Saving preferences must close the consent panel.");
assert.match(cookieConsentSource, /regionalPersonalization: false/, "Regional adaptation must be disabled by default.");
assert.match(pricingExperienceSource, /regionalPersonalization === true/, "IP-based currency detection must require regional consent.");
assert.match(pricingExperienceSource, /carbone:cookie-consent-change/, "Currency detection must react when regional consent changes.");
assert.match(pricingExperienceSource, /if \(!hasRegionalConsent\(\)\)/, "Currency detection must remain disabled without regional consent.");
assert.doesNotMatch(pricingExperienceSource, /navigator\.geolocation/, "Regional adaptation must not request browser GPS.");
for (const snippet of [
  'const CONSENT_STORAGE_KEY = "carbone-cookie-consent";',
  "const CONSENT_DURATION_MS = 180 * 24 * 60 * 60 * 1000;",
  'gtag("consent", "default"',
  'gtag("consent", "update"',
  "analytics_storage",
  "ad_storage",
  "ad_user_data",
  "ad_personalization",
  "personalization_storage",
  'personalization_storage: "denied"',
  "Tout accepter",
  "Tout refuser",
  "Personnaliser",
  "Gérer mes préférences",
  "GTM-NP4ZWGNF",
]) {
  assert.ok(cookieConsentSource.includes(snippet), "Cookie consent manager is missing: " + snippet);
}
assert.match(
  cookieConsentSource,
  /if \(!isRequested && !hasOptionalConsent\) return/,
  "GTM must stay unloaded until an optional consent category is granted."
);
assert.ok(
  cookieConsentSource.includes('item.event === "gtm.js"') &&
    cookieConsentSource.includes("script.isConnected"),
  "Withdrawing consent during a pending GTM request must cancel its pending start."
);
const footerSource = readFileSync(join(process.cwd(), "src/components/footer.tsx"), "utf8");
assert.ok(footerSource.includes("<CookiePreferencesButton />"), "The footer must expose a persistent cookie preferences entry.");
const manifest = JSON.parse(read("manifest.json"));
const logoAssets = ["carbone-logo.svg", "carbone-mark.svg", "carbone-social.svg"];
for (const asset of logoAssets) {
  assert.ok(existsSync(join(output, asset)), "Transparent CARBONE asset is missing: " + asset);
}
assert.ok(
  manifest.icons?.some((icon) => icon.src === "/carbone-mark.svg" && icon.type === "image/svg+xml"),
  "PWA manifest must reference the transparent CARBONE mark."
);
const robots = read("robots.txt");
const sitemap = read("sitemap.xml");
const llms = read("llms.txt");

assert.match(home, /<title>CARBONE — Création de sites web et applications en Guinée<\/title>/i);
assert.match(home, /<meta name="description" content="[^"]+"/i);
assert.match(home, /<link rel="canonical" href="https:\/\/carbone-tech\.online\/"\s*\/?>/i);
assert.match(home, /<meta property="og:image" content="https:\/\/carbone-tech\.online\/icon-512\.png"/i);
// Les plateformes sociales ne rendent pas les og:image en SVG : PNG obligatoire.
for (const page of [home, read("parlons-projet/index.html")]) {
  assert.doesNotMatch(page, /<meta (?:property="og:image"|name="twitter:image") content="[^"]+\.svg"/i);
}
assert.doesNotMatch(
  home,
  /mineral-hero__eyebrow|section-index|section-description|project-total/,
  "Homepage must not render the removed eyebrow, section labels, section introductions or project counter."
);
assert.match(home, /class="mineral-stone"/, "Homepage must render the transparent sculpture.");
assert.match(home, /class="mineral-monolith-canvas"/, "Homepage must render the accessible C/01 canvas container.");
assert.match(home, /<span>Une base<\/span>/, "Homepage headline must establish the foundation metaphor.");
assert.equal((home.match(/<h1[^>]*class="mineral-hero__title"/g) ?? []).length, 1, "The exported homepage must contain one Hero headline.");
assert.match(home, /<em>solide\.<\/em>/, "Homepage headline must start with 'solide.'.");
const heroSource = readFileSync(join(process.cwd(), "src/components/hero3d/Hero3D.tsx"), "utf8");
const monolithSource = readFileSync(join(process.cwd(), "src/components/hero3d/MonolithCanvas.tsx"), "utf8");
const heroStyles = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");
assert.match(heroSource, /MonolithCanvas/, "Homepage must mount the original CARBONE 3D sculpture.");
assert.match(heroSource, /ArrowLeft|ArrowRight/, "The 3D sculpture must support keyboard rotation.");
assert.match(heroSource, /event\.key === "Home"/, "The 3D sculpture must expose a keyboard reset.");
assert.match(monolithSource, /ExtrudeGeometry/, "The C/01 object must use real volumetric geometry.");
assert.match(monolithSource, /OrbitControls/, "The 3D object must support pointer and touch rotation.");
assert.match(monolithSource, /alpha: true/, "The WebGL renderer must preserve a transparent background.");
assert.match(monolithSource, /#b8e56a/, "The sculpture must retain CARBONE's mineral-green signature.");
assert.match(monolithSource, /frameloop=\{reducedMotion \? "demand" : "always"\}/, "Reduced-motion mode must stop the idle render loop.");
assert.ok(heroStyles.includes("background: transparent !important"), "The sculpture stage must not add a background panel.");
assert.ok(heroStyles.includes(".mineral-monolith-canvas canvas"), "The WebGL canvas must fill the responsive stage.");
assert.doesNotMatch(heroSource, /pixabay|createObsidianCutout|obsidianImage/, "The home hero must no longer depend on a background-removal photograph.");
assert.match(heroSource, /FOCUS_GROUPS/, "The Hero must define message families for the monolith interaction.");
assert.equal((heroSource.match(/<h1/g) ?? []).length, 1, "The Hero must keep one persistent headline instead of mounting duplicate text blocks.");
assert.ok(
  heroSource.includes('className="mineral-hero__headline-frame"') &&
    heroSource.includes('key={`${headline[0]}|${headline[1]}`}'),
  "The complete headline must remount when either line changes so its entrance animation replays."
);
assert.match(
  heroStyles,
  /\.mineral-hero__headline-frame\s*\{[^}]*animation:\s*carbone-hero-headline-in/,
  "The changing headline wrapper must use the existing entrance animation."
);
assert.match(
  heroStyles,
  /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.mineral-hero__headline-frame\s*\{\s*animation: none;/,
  "The headline entrance animation must be disabled for reduced-motion preferences."
);
assert.ok(heroSource.includes('aria-live="polite"') && heroSource.includes('aria-atomic="true"'), "The single changing Hero headline must be announced to assistive technology.");
assert.ok(heroSource.includes("onManipulation={handleManipulation}"), "The entire monolith must drive the Hero headline state.");
assert.ok(heroSource.includes("setActivePhraseIndex") && heroSource.includes("setInterval"), "Messages in the active family must cycle automatically.");
assert.doesNotMatch(heroSource, /activeContent|mineral-hero__story-index|mineral-hero__description|<p|FOCUS_ORDER|Shift\+Arrow/, "The Hero must not add category labels, explanatory paragraphs or secondary navigation controls.");
for (const phrase of [
  '["Une structure", "qui tient."]',
  '["Une structure", "pensée pour vos usages."]',
  '["Une structure", "faite pour évoluer."]',
  '["Des solutions", "fiables par conception."]',
  '["La fiabilité", "dès la conception."]',
  '["Des fondations", "solides et durables."]',
  '["Une ingénierie", "maîtrisée."]',
  '["Une ingénierie", "sans superflu."]',
  '["Une ingénierie", "au service de vos projets."]',
  '["Des produits", "faits pour évoluer."]',
  '["Des produits", "pensés pour durer."]',
  '["Des solutions", "utiles au quotidien."]',
]) {
  assert.ok(heroSource.includes(phrase), "A CARBONE headline is missing: " + phrase);
}
assert.doesNotMatch(monolithSource, /onClick=|onFocusChange|activeFocus/, "The 3D model must not use region-specific click targets.");
assert.ok(monolithSource.includes("onStart={handleStart}") && monolithSource.includes("onEnd={handleEnd}"), "Pointer and touch gestures must be measured from start to end.");
assert.ok(monolithSource.includes("getAzimuthalAngle()") && monolithSource.includes("getPolarAngle()"), "Manipulation must be detected from actual camera rotation.");
assert.match(monolithSource, /Math\.hypot\(azimuthDelta, polarDelta\) > 0\.035/, "A click without meaningful rotation must not advance the headline.");
assert.ok(!monolithSource.includes("opacity={0} depthWrite={false}"), "The inner network must not use an overlapping invisible click proxy.");
assert.ok(
  (home.match(/class="section-heading section-heading--title-only"/g) ?? []).length === 4,
  "The four homepage section headings must use the compact title-only layout."
);

assert.ok(projectPage.includes("<title>Parlons projet — Formules et demande courte | CARBONE</title>"), "Project intake page title is missing.");
assert.ok(projectPage.includes('<link rel="canonical" href="https://carbone-tech.online/parlons-projet/"'), "Project intake page canonical URL is missing.");
assert.doesNotMatch(
  projectPage,
  /footer-legal-status|Les documents juridiques sont en préparation/,
  "The unfinished legal placeholder must not appear in the site footer."
);
assert.match(projectPage, /Je préfère la maintenance/);
assert.doesNotMatch(
  projectPage,
  /Vous préférez la maintenance|Découvrir CARBONE CARE/,
  "The removed footer maintenance promotion must not reappear."
);
assert.match(projectPage, /https:\/\/api\.web3forms\.com\/submit/);
assert.ok(projectPage.includes('href="/politique-de-confidentialite/"'), "Project form consent must link to the privacy policy.");
for (const step of [1, 2, 3]) {
  assert.ok(projectPage.includes('data-wizard-step="' + step + '"'), "The short request must render wizard step " + step + ".");
}
assert.match(projectPage, /Progression de la demande/);
assert.match(projectPage, /aria-valuemax="3"/);
const contactSource = readFileSync(join(process.cwd(), "src/components/contact.tsx"), "utf8");
assert.ok(
  contactSource.includes('currentWizardStep === TOTAL_STEPS'),
  "The project form must prevent submission before the final wizard step."
);
assert.doesNotMatch(
  projectPage,
  /project-intake-meta|project-intake-progress|CARBONE \/ NOUVEAU PROJET|Étapes de la demande|01 \/ OFFRES|02 \/ APRÈS LA LIVRAISON|La grille de référence est en GNF|Les montants convertis sont des estimations calculées à partir du tarif de référence en GNF/,
  "Project intake must not render the removed progress strip, section labels or pricing explanations."
);
assert.match(projectPage, /CARBONE BUSINESS/);
const normalizedProject = projectPage
  .replace(/<!--[\s\S]*?-->/g, " ")
  .replace(/\s+/g, " ");
assert.ok(
  normalizedProject.includes("6 500 000 GNF"),
  "Pricing page must render the CARBONE BUSINESS price in a whitespace-normalized form."
);
assert.doesNotMatch(
  projectPage,
  /pricing-location-panel|DEVISE AUTOMATIQUE|Devise estimée automatiquement|La devise est estimée selon le pays|ipaddress\.you|Frankfurter|Prix de référence en franc guinéen \(GNF\)/,
  "Pricing page must not render the removed currency-detection explainer or provider notices."
);
assert.doesNotMatch(projectPage, /Détecter ma localisation|Devise d’affichage|Autorisez la localisation/, "Pricing page must not ask the visitor to choose a location or currency.");

const pricingSource = readFileSync(join(process.cwd(), "src/components/pricing-experience.tsx"), "utf8");
assert.match(pricingSource, /view === "maintenance"/, "The pricing experience must have a dedicated maintenance view.");
assert.ok(
  contactSource.includes('const showNeedSelectionStep = !projectWizard || inquiryContext?.mode !== "package"'),
  "The need selector must be shown for price discussion, not automatically for a selected package."
);
assert.ok(contactSource.includes("updateInquiryUrlToCustom(selectedOffer.code)"), "Changing a selected package must preserve its origin when switching to price discussion.");
assert.ok(contactSource.includes("serviceForOffer(sourceOffer.code)"), "The original package need must remain preselected after reopening the discussion.");
assert.ok(contactSource.includes('name="initial_package"'), "The request must retain the package that was adapted.");
assert.ok(contactSource.includes("Modifier mon besoin"), "A selected package must offer an explicit way to adapt the need.");
assert.ok(pricingSource.includes("maintenancePlans.map("), "The maintenance view must render every maintenance plan.");
assert.ok(pricingSource.includes('href={quoteHref("maintenance", undefined, currency, rate)}'), "The maintenance CTA must open the dedicated selection route.");
assert.ok(pricingSource.includes('href={quoteHref("custom", undefined, currency, rate)}'), "The price-discussion CTA must open the custom inquiry flow.");
assert.ok(pricingSource.includes("Je préfère discuter du prix"), "The price-discussion CTA label must be visible.");
assert.ok(pricingSource.includes('quoteHref("package", plan, currency, rate)'), "Selecting a maintenance plan must open the regular package form.");
assert.ok(pricingSource.includes("Les heures incluses ne sont pas cumulables."), "The CARE contract disclaimer must remain in the maintenance view.");
const projectWizardSource = readFileSync(join(process.cwd(), "src/components/project-wizard.tsx"), "utf8");
assert.match(projectWizardSource, /const showMaintenancePlans = mode === "maintenance"/, "The project wizard must recognize the maintenance-selection route.");
assert.ok(projectWizardSource.includes('PricingExperience view={showMaintenancePlans ? "maintenance" : "project"}'), "The maintenance query must render the dedicated maintenance selector.");
const pricingDataSource = readFileSync(join(process.cwd(), "src/content/pricing.ts"), "utf8");
const maintenancePlanCodes = [...pricingDataSource.matchAll(/code: "(CARE_[A-Z]+)"/g)].map((match) => match[1]);
assert.deepEqual(
  maintenancePlanCodes,
  ["CARE_BASIC", "CARE_BUSINESS", "CARE_PREMIUM"],
  "The maintenance selector must offer exactly the three published CARE plans."
);
assert.doesNotMatch(
  pricingSource,
  /pricing-location-panel|pricing-location-copy|pricing-location-status|pricing-privacy-note|pricing-rate-note|DEVISE AUTOMATIQUE/,
  "The removed currency explainer must not return to the pricing component."
);
assert.match(pricingSource, /https:\/\/ipaddress\.you\/api\/ip/, "Pricing currency must use the documented IPAddress.you endpoint.");
assert.match(pricingSource, /geo_city\?\.country\?\.iso_code/, "Pricing location lookup must use the country ISO code.");
assert.doesNotMatch(pricingSource, /latitude|longitude|geo_city\?\.location/, "Pricing must not use precise coordinates from the IP lookup.");
assert.doesNotMatch(pricingSource, /navigator\.geolocation|manualCurrencies|pricing-currency-field|detected_country|bigdatacloud|ipdata\.free/, "Pricing must not request GPS, expose manual currency selection or forward the detected country.");
assert.ok(!projectPage.includes('name="detected_country"'), "Project form must not receive the IP-estimated country.");
assert.match(projectPage, /Choisir ce package/, "Pricing page must allow a visitor to select a package.");
assert.match(projectPage, /Je préfère discuter du prix/, "The price-discussion CTA must appear beside the maintenance CTA.");
assert.doesNotMatch(projectPage, /Je voudrais discuter du prix plutôt/, "The old price-discussion CTA copy must not return.");
assert.ok(!projectPage.includes("450 USD"), "The old fixed international price grid must not remain in the pricing page.");

for (const field of [
  "inquiry_mode",
  "selected_offer",
  "reference_price_gnf",
  "displayed_price",
  "displayed_currency",
  "reference_rate",
  "reference_rate_date",
]) {
  assert.ok(projectPage.includes('name="' + field + '"'), "Project form is missing inquiry field: " + field);
}
assert.ok(projectPage.includes('name="package_choice"'), "Project form must submit the selected package.");
const maintenanceChoiceIndex = projectPage.indexOf("Je préfère la maintenance");
const finalProjectOfferIndex = projectPage.indexOf("CARBONE APPLICATION");
assert.ok(
  maintenanceChoiceIndex > finalProjectOfferIndex,
  "The maintenance path must follow the regular project packages."
);
assert.doesNotMatch(
  projectPage,
  /class="pricing-care-card/,
  "Maintenance cards must be shown only after the visitor chooses the maintenance path."
);
for (const offer of [
  "CARBONE ONE",
  "CARBONE ESSENTIAL",
  "CARBONE BUSINESS",
  "CARBONE SIGNATURE",
  "CARBONE COMMERCE",
  "CARBONE APPLICATION",
]) {
  assert.ok(projectPage.includes(offer), "Project intake is missing project package: " + offer);
}
assert.ok(projectPage.includes('name="budget_range"'), "Project form must send the selected package price or discussion choice.");
assert.ok(!home.includes('id="contact"'), "The homepage must not contain the removed contact section.");
assert.ok(projectPage.includes('id="contact"'), "Project intake form anchor is missing.");
assert.ok(projectPage.includes('id="offres"'), "Pricing offers anchor is missing.");
assert.match(pricingSource, /id="maintenance"/, "The dedicated maintenance selector must expose its section anchor.");

const jsonLdMatch = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(jsonLdMatch, "Homepage JSON-LD is missing.");
const structured = JSON.parse(jsonLdMatch[1]);
const graph = structured["@graph"] ?? [structured];
for (const type of ["Organization", "WebSite", "WebPage"]) {
  assert.ok(graph.some((node) => node["@type"] === type), "JSON-LD type is missing: " + type);
}

for (const crawler of [
  "Googlebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
]) {
  assert.match(robots, new RegExp("User-agent: " + crawler + "\\s+Allow: /"), crawler + " must be allowed.");
}
for (const crawler of ["Google-Extended", "GPTBot", "ClaudeBot"]) {
  assert.match(robots, new RegExp("User-agent: " + crawler + "\\s+Disallow: /"), crawler + " must be disallowed.");
}

assert.match(robots, /Sitemap: https:\/\/carbone-tech\.online\/sitemap\.xml/);
assert.match(llms, /https:\/\/carbone-tech\.online\/parlons-projet\//);
assert.match(llms, /https:\/\/carbone-tech\.online\/services\/creation-sites-web\//);

const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(sitemapUrls.length, 19, "Sitemap must contain the homepage, project intake page, four service pages, seven information pages and six legal pages.");
assert.ok(sitemapUrls.includes("https://carbone-tech.online/parlons-projet/"), "Project intake page is missing from the sitemap.");
assert.ok(sitemapUrls.every((url) => !url.includes("#")), "Sitemap must not contain in-page fragments.");

for (const slug of [
  "creation-sites-web",
  "applications-web-mobiles",
  "plateformes-metier-automatisation",
  "refonte-maintenance-audit",
]) {
  const html = read("services/" + slug + "/index.html");
  assert.match(html, /<title>[^<]+<\/title>/i, "Missing title on service page: " + slug);
  assert.match(html, /<meta name="description" content="[^"]+"/i, "Missing description on service page: " + slug);
  assert.match(html, /<link rel="canonical" href="https:\/\/carbone-tech\.online\/services\//i, "Missing canonical URL on service page: " + slug);
  assert.match(html, /<script type="application\/ld\+json">/, "Missing service JSON-LD: " + slug);
}


const exportedPages = [
  { route: "/", file: "index.html" },
  { route: "/parlons-projet/", file: "parlons-projet/index.html" },
  { route: "/services/creation-sites-web/", file: "services/creation-sites-web/index.html" },
  { route: "/services/applications-web-mobiles/", file: "services/applications-web-mobiles/index.html" },
  { route: "/services/plateformes-metier-automatisation/", file: "services/plateformes-metier-automatisation/index.html" },
  { route: "/services/refonte-maintenance-audit/", file: "services/refonte-maintenance-audit/index.html" },
  { route: "/a-propos/", file: "a-propos/index.html" },
  { route: "/services/", file: "services/index.html" },
  { route: "/centre-daide/", file: "centre-daide/index.html" },
  { route: "/faq/", file: "faq/index.html" },
  { route: "/contact/", file: "contact/index.html" },
  { route: "/signaler-un-probleme/", file: "signaler-un-probleme/index.html" },
  { route: "/maintenance-support/", file: "maintenance-support/index.html" },
  { route: "/mentions-legales/", file: "mentions-legales/index.html" },
  { route: "/politique-de-confidentialite/", file: "politique-de-confidentialite/index.html" },
  { route: "/politique-de-cookies/", file: "politique-de-cookies/index.html" },
  { route: "/conditions-generales-d-utilisation/", file: "conditions-generales-d-utilisation/index.html" },
  { route: "/conditions-generales-de-vente/", file: "conditions-generales-de-vente/index.html" },
  { route: "/politique-de-remboursement/", file: "politique-de-remboursement/index.html" },
];

const pageByRoute = new Map();
for (const page of exportedPages) {
  const html = read(page.file);
  const htmlHead = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const externalGtmScripts = htmlHead.match(
    /<script\b(?=[^>]*\basync(?:=""|\s|>))(?=[^>]*\bsrc="https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-NP4ZWGNF")[^>]*><\/script>/gi
  ) ?? [];
  assert.equal(
    externalGtmScripts.length,
    0,
    "Google Tag Manager must not be present in the initial HTML head: " + page.route
  );
  assert.doesNotMatch(
    htmlHead,
    /function gtag\(\)\{dataLayer\.push\(arguments\);\}/,
    "The initial HTML head must not initialize Google Tag Manager: " + page.route
  );
  assert.ok(
    html.includes("Gérer mes préférences"),
    "Every exported page must expose the cookie preferences control in its footer: " + page.route
  );
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
  const uniqueIds = new Set(ids);
  assert.equal(ids.length, uniqueIds.size, "Duplicate HTML id on " + page.route);
  pageByRoute.set(page.route, { ...page, html, ids: uniqueIds });
}

for (const id of ["main-content", "approche", "projets", "collaborer", "faq"]) {
  assert.ok(pageByRoute.get("/")?.ids.has(id), "Homepage anchor target is missing: #" + id);
}

let checkedFragments = 0;
for (const page of pageByRoute.values()) {
  for (const match of page.html.matchAll(/\bhref=["']([^"']+)["']/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    let target;
    try {
      target = new URL(href, "https://carbone-tech.online" + page.route);
    } catch {
      continue;
    }

    if (target.origin !== "https://carbone-tech.online" || !target.hash) continue;

    const targetRoute = target.pathname.endsWith("/") ? target.pathname : target.pathname + "/";
    const targetPage = pageByRoute.get(targetRoute);
    assert.ok(targetPage, "Internal fragment points to an unexported route: " + href);

    const targetId = decodeURIComponent(target.hash.slice(1));
    assert.ok(targetPage.ids.has(targetId), "Broken internal fragment on " + page.route + ": " + href);
    checkedFragments += 1;
  }
}

assert.ok(checkedFragments > 0, "No internal fragments were found in the static export.");

assert.ok(!existsSync(join(output, "tarifs/index.html")), "The former standalone pricing page must not be exported.");

for (const route of [
  "a-propos",
  "services",
  "centre-daide",
  "faq",
  "contact",
  "signaler-un-probleme",
  "maintenance-support",
]) {
  const html = read(route + "/index.html");
  assert.match(html, /<title>[^<]+CARBONE<\/title>/i, "Missing information-page title: " + route);
  assert.match(html, /<meta name="description" content="[^"]+"/i, "Missing information-page description: " + route);
  assert.match(html, /<link rel="canonical" href="https:\/\/carbone-tech\.online\//i, "Missing information-page canonical: " + route);
  assert.match(html, /id="main-content"/, "Missing main content landmark: " + route);
}

const legalRoutes = [
  "mentions-legales",
  "politique-de-confidentialite",
  "politique-de-cookies",
  "conditions-generales-d-utilisation",
  "conditions-generales-de-vente",
  "politique-de-remboursement",
];
for (const route of legalRoutes) {
  const html = read(route + "/index.html");
  assert.match(html, /<title>[^<]+CARBONE<\/title>/i, "Missing legal page title: " + route);
  assert.match(html, /<meta name="description" content="[^"]+"/i, "Missing legal page description: " + route);
  assert.match(html, new RegExp('href="https://carbone-tech\\.online/' + route + '/"'), "Missing legal page canonical: " + route);
  assert.match(html, /class="information-notice"/, "Legal page must disclose the current information status: " + route);
  assert.ok(html.includes("11 décembre 2026"), "Legal page update date is missing: " + route);
}
assert.ok(home.includes('href="/mentions-legales/"'), "Footer legal links must be present on the homepage.");
assert.ok(llms.includes("https://carbone-tech.online/politique-de-confidentialite/"), "llms.txt must link to the privacy policy.");

assert.doesNotMatch(rootLayout, /siteConfig\.email/, "Personal email must not appear in the global structured data source.");
const exportedPublicContent = [...pageByRoute.values()].map((page) => page.html).join("\n") + "\n" + llms;
assert.ok(
  exportedPublicContent.includes("https://github.com/sudomarc"),
  "The public site and llms.txt must link to the selected GitHub profile."
);

console.log("SEO export validation passed: metadata, canonicals, JSON-LD, robots, sitemap, llms.txt, project intake flow, social image, service pages and " + checkedFragments + " internal fragments.");
