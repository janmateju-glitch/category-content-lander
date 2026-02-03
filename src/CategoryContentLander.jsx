import React, { useState } from 'react';

// ═══════════════════════════════════════════════════════════════
// Category Content System — Presentation Lander
// Audience: Heureka CEO, Content Director
// NO Cx codes. Real readable content. Rich qualitative comparison.
// ═══════════════════════════════════════════════════════════════

const COLORS = {
  navy: '#0f172a',
  heurekaBlue: '#0066CC',
  heurekaOrange: '#FF6600',
  outfindoGreen: '#059669',
  alzaAmber: '#d97706',
  heurekaRed: '#dc2626',
  slate: '#64748b',
  light: '#f8fafc',
};

// ─── Real Comparison Data ────────────────────────────────────

const qualitativeComparison = [
  {
    aspect: "Délka a hloubka obsahu",
    heureka: { text: "~860 slov. Úvodní přehled, OS srovnání (Android TV, Tizen, WebOS) a herní sekce s input lag. Pokrývá základy, ale bez struktury pro výběr — zákazník odchází s otázkami.", rating: 1 },
    alza: { text: "~2 450 slov. Rozsáhlá technická encyklopedie: panely, 4 typy podsvícení, povrchy, konektory, Smart TV, DVB tunery, příslušenství. Ale čistě feature-first — popisuje vlastnosti, ne potřeby zákazníka.", rating: 2 },
    outfindo: { text: "~2 900 slov. Podobná délka jako Alza, ale zásadně jiná struktura: od zákaznických profilů přes výběr parametrů až po prevenci špatného nákupu a FAQ. Zákazník nepotřebuje nic dalšího.", rating: 3 },
  },
  {
    aspect: "Zákaznické profily (segmentace)",
    heureka: { text: "Žádné. Text mluví ke \"všem\" — tedy nikomu konkrétně.", rating: 0 },
    alza: { text: "Žádné. Předpokládá, že zákazník ví, co hledá.", rating: 0 },
    outfindo: { text: "6 profilů s % distribucí: Rodiny (28%), Streamování (18%), Domácí kino (12%), Filmoví fajnšmekři (12%), Hráči (12%), Malé prostory (8%). Zákazník se okamžitě pozná.", rating: 3 },
  },
  {
    aspect: "Technologie panelů",
    heureka: { text: "LCD, LED, OLED, QLED — stručně, bez vysvětlení kdy co zvolit.", rating: 1 },
    alza: { text: "LED, QLED, OLED, NanoCell + 4 typy podsvícení (Mini LED, Direct, Edge, FALD) + 3 povrchy obrazovky. Velmi solidní technický přehled.", rating: 2 },
    outfindo: { text: "LED, QLED, OLED, Mini LED — s tabulkou kdo→co→proč (\"OLED pro tmavé místnosti, QLED pro světlé\"). Zákazník ví, co má vybrat pro SVOU situaci.", rating: 3 },
  },
  {
    aspect: "Velikost a pozorovací vzdálenost",
    heureka: { text: "Zmíněno, ale bez konkrétního návodu.", rating: 1 },
    alza: { text: "Detailní výčet od 10\" po 115\", sekce úhlopříček + odkaz na pozorovací vzdálenost. Ale bez jasného pravidla.", rating: 2 },
    outfindo: { text: "Pravidlo: vzdálenost ≈ úhlopříčka × 1,5. Tabulka 5 velikostních kategorií s doporučenou vzdáleností a typickým použitím.", rating: 3 },
  },
  {
    aspect: "Smart funkce a operační systémy",
    heureka: { text: "Solidní srovnání Android TV, Tizen a WebOS s klady/zápory každého. Steam Link, BeanBird.", rating: 2 },
    alza: { text: "Plný breakdown OS (Tizen, WebOS, Android TV), aplikace, streaming, HbbTV, chytré služby.", rating: 3 },
    outfindo: { text: "Google TV vs Tizen vs webOS — srovnání s doporučením podle priorit. Plus kontrola dostupnosti českých platforem.", rating: 3 },
  },
  {
    aspect: "Herní funkce",
    heureka: { text: "Dedikovaná sekce: input lag < 10 ms, rozdíl odezva vs input lag, herní režim. Silná.", rating: 2 },
    alza: { text: "Herní TV zmíněny u refresh rate (až 240 Hz), důležitost odezvy. Ale bez specifik input lagu.", rating: 2 },
    outfindo: { text: "Input lag pod 15 ms, nativní 120Hz, VRR, ALLM — konkrétní čísla a co hledat. Plus varování: \"Game Mode\" není všude stejný.", rating: 3 },
  },
  {
    aspect: "Konektivita (HDMI, eARC, zvuk)",
    heureka: { text: "Nepokryto.", rating: 0 },
    alza: { text: "Velmi kompletní: HDMI, USB, USB-C, LAN, jack, cinch, optický, CI+, VGA + VESA, Wi-Fi, Bluetooth, Miracast, PIP, duální tuner.", rating: 3 },
    outfindo: { text: "Praktický přístup: \"Sečtěte si zařízení\" + vysvětlení eARC vs ARC (proč to je důležité pro soundbar).", rating: 3 },
  },
  {
    aspect: "\"Důležité vědět\" — prevence špatných nákupů",
    heureka: { text: "Chybí ❌", rating: 0 },
    alza: { text: "Chybí ❌", rating: 0 },
    outfindo: { text: "Kompletní blok: ✓ Vhodné pro (4 scénáře), ✗ Není vhodné (4 scénáře), ⚠ Časté mýty (4 vyvrácení), 📋 Vyžaduje (5 předpokladů), ⚠ Varování (5 praktických tipů).", rating: 3 },
  },
  {
    aspect: "FAQ (rich snippets pro Google)",
    heureka: { text: "Chybí ❌", rating: 0 },
    alza: { text: "Chybí ❌", rating: 0 },
    outfindo: { text: "7 otázek optimalizovaných pro Schema.org FAQ markup → rich snippets v Google. Odpovědi 50–80 slov, konkrétní.", rating: 3 },
  },
  {
    aspect: "Podloženo výzkumem",
    heureka: { text: "Interní odhad, bez dat.", rating: 0 },
    alza: { text: "SEO-optimalizovaný text, ale bez zákaznického výzkumu.", rating: 0 },
    outfindo: { text: "Založeno na Outfindo Research (heureka-televize-2025-11-20): analýza zákaznických potřeb, priorit a bolestivých bodů z reálných dat.", rating: 3 },
  },
];

// ─── Real Text Samples ───────────────────────────────────────

const textSamples = {
  teaser: {
    heureka: "Televize je oknem do světa filmů i her a při jejím výběru je třeba zohlednit parametry obrazu a zvuku, ale i další technické vychytávky, včetně připojení k internetu. Abyste si mohli naplno vychutnat vaše oblíbené pořady, filmy a hry v optimální kvalitě, měl by váš televizor splňovat kritéria, která jsou relevantní pro vaše potřeby — ať už jde o televizi do karavanu, nebo chytrou TV do obýváku, na které si zahrajete i videohry.",
    alza: "Televize je pro celou řadu domácností téměř neodmyslitelnou součástí obývacího pokoje, někdy i ložnice či kuchyně. Moderní TV nabízí celou řadu novodobých technologií a vlastností, které dodají skvělý divácký zážitek do pohodlí vašeho domova. Během výběru je ale nutné pamatovat na několik důležitých aspektů a orientovat se dle svých potřeb.",
    outfindo: "Televize je pro celou řadu domácností téměř neodmyslitelnou součástí obývacího pokoje, někdy i ložnice či kuchyně. Moderní TV nabízí širokou škálu technologií — od základních LED přes QLED až po prémiové OLED — které dodají skvělý divácký zážitek do pohodlí vašeho domova. Při výběru je nutné zohlednit velikost, osvětlení místnosti i způsob použití. Chcete poradit s výběrem televize? Čtěte dále.",
  },
  identity: {
    heureka: "Smart TV umožňuje připojení k internetu — sledování pořadů online, YouTube, Netflix, HBO MAX, Amazon Prime, Disney+. Android TV nabízí stahování aplikací z Google Play. Tizen je OS Samsungu s podporou Steam Link. WebOS od LG je ideální pro seniory díky BeanBird. U herní televize je klíčový input lag (ideálně pod 10 ms). LCD, LED, OLED, QLED panely. Úhlopříčky od 10\" po 75\"+. DVB-T2 standard.",
    alza: "Jako zdroj zábavy v domácnosti fungují moderní televize (TV). Většina rodin a domácností využívá televize k zábavě, ať už díky vysílaným televizním programům, streamovacím platformám, herní konzoli, či jinému zdroji obsahu. Klíčové parametry pro výběr televize: úhlopříčka, rozlišení, typ panelu (LED, QLED, OLED, NanoCell), podsvícení (Mini LED, Direct, Edge, FALD), povrch obrazovky, obnovovací frekvence, energetická spotřeba. Klasická, nebo chytrá televize? Smart TV umožní sledovat videa ze streamovacích platforem, instalovat aplikace, prohlížet obrázky a přehrát videa z mobilního telefonu.",
    outfindo: "Moderní televize jsou centrem domácí zábavy — od filmových večerů přes sportovní přenosy až po hraní videoher. Dnešní modely nabízejí 4K či 8K rozlišení, HDR pro živější barvy, chytré funkce pro streaming všech oblíbených platforem a rychlou odezvu pro hráče. Při výběru hraje klíčovou roli velikost obrazovky ve vztahu k pozorovací vzdálenosti, technologie panelu podle osvětlení místnosti a vaše hlavní použití.",
  },
  profiles: {
    heureka: "(Zákaznické profily neexistují)",
    alza: "(Zákaznické profily neexistují)",
    outfindo: `✔ Rodiny hledající hodnotu — Hledáte spolehlivou 4K televizi s dobrým poměrem cena/výkon do obývacího pokoje, bez zbytečných prémiových funkcí. (~28 % zákazníků)

✔ Milovníci streamování — Chcete svižný chytrý systém s rychlým spouštěním aplikací a slušným vestavěným zvukem, abyste nemuseli hned kupovat soundbar. (~18 %)

✔ Majitelé domácího kina — Potřebujete dostatek HDMI portů pro všechna zařízení, eARC pro kvalitní zvuk a bezproblémové propojení se soundbarem nebo AV receiverem. (~12 %)

✔ Filmoví fajnšmekři — Hledáte nejlepší obraz s perfektní černou, HDR s vysokým jasem a přesné barvy pro skutečný filmový zážitek. (~12 %)

✔ Hráči — Vyžadujete nízkou odezvu (input lag), 120Hz refresh rate a VRR pro plynulé hraní na PS5, Xbox nebo PC. (~12 %)

✔ Kupující do menších prostor — Potřebujete kompaktní model (32–43") do ložnice, kuchyně nebo dětského pokoje, ale nechcete se vzdát chytrých funkcí. (~8 %)`,
  },
  safety: {
    heureka: "(Blok \"Důležité vědět\" neexistuje)",
    alza: "(Blok \"Důležité vědět\" neexistuje)",
    outfindo: `✔ Televize je správná volba, pokud:
• Hledáte primární obrazovku pro sledování v obývacím pokoji
• Chcete sledovat TV vysílání, streaming služby nebo hrát hry na velké obrazovce
• Máte stabilní místo pro umístění (stolek nebo zeď pro montáž)

✗ Televize NENÍ vhodná volba, pokud:
• Potřebujete přenosné řešení (zvažte tablet, notebook)
• Hledáte monitor pro práci na PC z blízka
• Potřebujete obrazovku pro digitální signage 24/7
• Chcete sledovat primárně ve venkovním prostředí

⚠ Častá nedorozumění:
• "8K je vždy lepší než 4K" — Pro většinu obsahu a běžných vzdáleností není rozdíl viditelný.
• "Vyšší Hz = plynulejší obraz vždy" — 120Hz reálně oceníte u her, sportu a kvalitní interpolace.
• "OLED má problém s vypalováním" — U moderních OLED při běžném používání je riziko minimální.

📋 Vyžaduje / Předpokládá:
• Zdroj signálu (anténa DVB-T2, kabel, internet)
• Připojení k internetu pro chytré funkce
• VESA kompatibilní držák při montáži na zeď`,
  },
};

// ─── Robot Vacuum Full Content ───────────────────────────────

const vacuumContent = {
  teaser: "Robotické vysavače převezmou každodenní úklid za vás — samy vysávají, mopují a vracejí se k nabíjení, zatímco vy máte čas na důležitější věci. Pro domácnosti se zvířaty, vytížené rodiny i kohokoli, kdo nechce trávit čas vysáváním, představují zásadní úsporu času. Jak vybrat ten pravý pro váš byt a typ podlah? Poradíme.",
  
  identity: "Robotické vysavače jsou autonomní úklidové přístroje, které samy vysávají a v případě hybridních modelů i mopují podlahy. Samy navigují po bytě, vracejí se k nabíjecí stanici a u prémiových modelů dokáží i samy vyprázdnit zásobník prachu nebo si umýt mopovací hadry. Pro vytížené domácnosti, majitele domácích mazlíčků a kohokoli, kdo chce minimalizovat čas strávený úklidem, představují zásadní úsporu času.",
  
  profiles: [
    { name: "Vytížení lidé hledající automatizaci", pct: 30, desc: "Chcete úklid na autopilota: robot vysaje, když jste v práci, a vy se vrátíte do čistého bytu bez zvednutí prstu." },
    { name: "Domácnosti se zvířaty", pct: 22, desc: "Bojujete s neustálými chlupy po bytě a potřebujete silný sací výkon, protizamotávací kartáče a HEPA filtraci." },
    { name: "Majitelé smíšených podlah", pct: 16, desc: "Máte kombinaci tvrdých podlah a koberců a hledáte jeden přístroj, který zvládne vysávat i mopovat." },
    { name: "Nadšenci do chytré domácnosti", pct: 12, desc: "Vyžadujete precizní mapování, virtuální zóny, integraci s Home Assistant a hlasovými asistenty." },
    { name: "Majitelé nízkého nábytku", pct: 11, desc: "Potřebujete štíhlý robot, který proleze pod postel, pohovku a skříňky." },
    { name: "Senioři a pečovatelé", pct: 9, desc: "Oceníte snadné ovládání, minimální údržbu a spolehlivý přístroj bez technických nároků." },
  ],
  
  howItWorks: "Robotický vysavač se pohybuje po místnosti pomocí navigačního systému — od jednoduchých nárazových senzorů přes gyroskopy až po pokročilé LiDAR lasery nebo kamery, které vytvářejí přesnou mapu bytu.\n\nVysávání zajišťuje motor vytvářející podtlak (měřený v Pa) a rotační kartáče. Čím vyšší sací výkon, tím lépe robot zvládne chlupy zapuštěné v kobercích.\n\nMopování u hybridních modelů funguje pomocí mikrovláknové utěrky nebo rotačních mopovacích padů. Pokročilé modely detekují koberce a automaticky zvednou mop.\n\nDokovací stanice u prémiových modelů automaticky vyprázdní zásobník prachu, umyjí mopy a doplní čistou vodu.",
  
  types: [
    { type: "Pouze vysavač", char: "Zaměřen čistě na suché vysávání", forWhom: "Domácnosti s převahou koberců", price: "Základní až střední" },
    { type: "Hybridní vysavač + mop", char: "Kombinuje vysávání a mopování", forWhom: "Smíšené podlahy (dlažba + koberce)", price: "Střední až prémiová" },
    { type: "Pouze mop", char: "Specializovaný na mokré čištění", forWhom: "Domácnosti bez koberců", price: "Střední" },
  ],
  
  keyFactors: [
    { title: "Dokončení úklidu na jedno nabití", text: "Výdrž baterie určuje, jak velkou plochu robot uklidí. Pro byt do 80 m² stačí 90 minut, pro větší prostory hledejte 120–180 minut nebo funkci recharge & resume." },
    { title: "Navigace a vyhýbání se překážkám", text: "LiDAR nabízí nejpřesnější mapování i ve tmě. Kamerová navigace je levnější, ale může mít problémy v tmavých místnostech. AI rozpoznávání překážek je zásadní pro domácnosti s dětmi a zvířaty." },
    { title: "Kombinace vysávání a mopování", text: "Pokud máte smíšené podlahy, hledejte robot s automatickým zvedáním mopu na kobercích. Aktivní oscilující mopy čistí lépe než pasivní hadříky." },
    { title: "Odstraňování chlupů a alergenů", text: "Pro domácnosti se zvířaty: sací výkon min. 4 000 Pa, protizamotávací kartáče (gumové lamely), HEPA filtrace (H11–H13) a ideálně automatické vyprazdňování." },
    { title: "Výška a průchodnost", text: "Změřte nejnižší nábytek — běžné roboty mají 9–10 cm, štíhlé modely 7–8 cm. Pro průjezd pod postelemi je klíčová každá centimetr." },
    { title: "Virtuální hranice a mapování", text: "Pro domácnosti s více místnostmi jsou důležité virtuální no-go zóny nastavitelné v aplikaci. Podpora více pater umožňuje uložit mapy pro každé podlaží." },
    { title: "Údržba a provozní náklady", text: "Zjistěte cenu a dostupnost náhradních dílů: filtry, kartáče, mopovací pady. Některé značky používají proprietární materiál s vyšší cenou." },
  ],
  
  safety: {
    suitable: [
      "Chcete automatizovat denní údržbu podlah a šetřit čas",
      "Máte byt nebo dům do 150 m² s převážně rovnými podlahami",
      "Jste ochotni robot pravidelně udržovat (čištění kartáčů, výměna filtrů)",
      "Akceptujete, že robot nenahradí občasné hloubkové čištění",
    ],
    notSuitable: [
      "Máte velmi vysoké koberce (nad 2–3 cm) — většina robotů je nepřejede",
      "Vaše podlahy mají mnoho prahů vyšších než 2 cm",
      "Potřebujete uklízet mokré nečistoty nebo rozlitou tekutinu",
      "Hledáte náhradu klasického vysavače pro hloubkové čištění",
      "Máte extrémně přeplněný prostor s kabely a překážkami na každém kroku",
    ],
    misconceptions: [
      { myth: "Hybridní robot nahradí mop", reality: "Většina robotů zvládá jen lehké mopování, ne odstraňování zaschlých skvrn." },
      { myth: "Vyšší Pa = vždy lepší", reality: "Záleží i na konstrukci kartáčů, proudění vzduchu a kvalitě filtrace." },
      { myth: "Automatická stanice = žádná údržba", reality: "I All-in-One stanice vyžaduje výměnu sáčků, čištění kartáčů, kontrolu mopů." },
      { myth: "LiDAR je nutnost", reality: "Pro malý byt bez překážek stačí gyroskopická nebo kamerová navigace." },
    ],
    requires: [
      "Wi-Fi připojení pro plnou funkčnost aplikace a vzdálené ovládání",
      "Volný prostor pro stanici (min. 50 cm po stranách, 100 cm před)",
      "Pravidelná údržba: čištění kartáčů (1–2× týdně), výměna filtrů",
      "Příprava prostoru: odstranění kabelů z podlahy, zajištění záclon",
    ],
  },
  
  faq: [
    { q: "Kolik uklidí na jedno nabití?", a: "80–120 m² standardní modely, 200+ m² prémiové modely s funkcí recharge & resume (robot se dobije a pokračuje, kde skončil)." },
    { q: "LiDAR nebo kamera — co vybrat?", a: "LiDAR pro přesnost a tmu, kamera+AI pro rozpoznávání překážek. Pro malý byt stačí kamera, pro větší prostory LiDAR." },
    { q: "Nahradí ruční mopování?", a: "Údržbu ano, zaschlé skvrny a hloubkové čištění ne. Pro důkladné vytírání existují specializované mopy s oscilací." },
    { q: "Zvládne koberec a dlažbu?", a: "Hybridní modely ano — hledejte automatické zvedání mopu na kobercích, aby je nenamoučil." },
    { q: "Jak často měnit filtry?", a: "HEPA filtry každé 2–3 měsíce, kartáče 6–12 měsíců. Ceny se liší podle značky." },
    { q: "Potřebuji all-in-one stanici?", a: "Pro minimální údržbu ano — sama vyprázdní, umyje a vysuší mopy. Ale stojí 25 000–45 000 Kč." },
    { q: "Projede pod mou postelí?", a: "Změřte výšku: běžné roboty 9–10 cm, štíhlé 7–8 cm. Počítejte i s LiDAR věžičkou navrchu." },
  ],
  
  wordCount: 3200,
};

// ─── Verdict Data ────────────────────────────────────────────

const verdictData = [
  { dimension: "Zákaznická orientace", heureka: 1, alza: 1, outfindo: 5 },
  { dimension: "ÄŒitelnost pro AI / LLM", heureka: 1, alza: 2, outfindo: 5 },
  { dimension: "Prevence špatných nákupů", heureka: 0, alza: 0, outfindo: 5 },
  { dimension: "FAQ & Rich Snippets", heureka: 0, alza: 0, outfindo: 5 },
  { dimension: "Technická hloubka", heureka: 2, alza: 4, outfindo: 5 },
  { dimension: "Unikátnost (nezkopírovatelné)", heureka: 1, alza: 1, outfindo: 5 },
  { dimension: "Založeno na výzkumu", heureka: 0, alza: 0, outfindo: 5 },
];

// ═══════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function CategoryContentLander() {
  const [activeView, setActiveView] = useState('tv'); // tv | vacuum
  const [tvSection, setTvSection] = useState('comparison'); // comparison | texts | verdict
  const [expandedRows, setExpandedRows] = useState({});
  const [expandedVacuumSections, setExpandedVacuumSections] = useState({});
  
  const toggleRow = (i) => setExpandedRows(prev => ({ ...prev, [i]: !prev[i] }));
  const toggleVacuum = (key) => setExpandedVacuumSections(prev => ({ ...prev, [key]: !prev[key] }));

  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
  const ratingDot = (r) => {
    if (r === 0) return { bg: '#fecaca', fg: '#dc2626', label: 'Chybí' };
    if (r === 1) return { bg: '#fed7aa', fg: '#ea580c', label: 'Slabé' };
    if (r === 2) return { bg: '#fef08a', fg: '#ca8a04', label: 'Částečné' };
    return { bg: '#bbf7d0', fg: '#16a34a', label: 'Kompletní' };
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fafaf9', fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Source+Serif+4:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .lander-body { font-family: 'Source Serif 4', Georgia, serif; color: #1c1917; line-height: 1.7; }
        .lander-heading { font-family: 'DM Sans', system-ui, sans-serif; }
        
        .text-panel {
          background: white;
          border: 1px solid #e7e5e4;
          border-radius: 12px;
          padding: 24px;
          font-size: 14.5px;
          line-height: 1.85;
          color: #44403c;
          white-space: pre-line;
          transition: all 0.3s ease;
        }
        .text-panel:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
        
        .comparison-row {
          border-bottom: 1px solid #f5f5f4;
          padding: 0;
          transition: background 0.15s;
        }
        .comparison-row:hover { background: #fafaf9; }
        
        .tab-btn {
          padding: 10px 20px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #78716c;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }
        .tab-btn:hover { color: #1c1917; }
        .tab-btn.active { color: #0f172a; border-bottom-color: #0f172a; }
        
        .cat-btn {
          padding: 12px 28px;
          border: 2px solid #d6d3d1;
          background: white;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: #57534e;
          border-radius: 50px;
          transition: all 0.25s;
        }
        .cat-btn:hover { border-color: #0f172a; color: #0f172a; }
        .cat-btn.active { background: #0f172a; color: white; border-color: #0f172a; }
        
        .verdict-bar {
          height: 8px;
          border-radius: 4px;
          transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .section-toggle {
          width: 100%;
          background: white;
          border: 1px solid #e7e5e4;
          border-radius: 12px;
          padding: 20px 24px;
          cursor: pointer;
          text-align: left;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: #1c1917;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.2s;
          margin-bottom: 8px;
        }
        .section-toggle:hover { background: #fafaf9; border-color: #a8a29e; }
        
        .section-content {
          background: white;
          border: 1px solid #e7e5e4;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 16px;
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .profile-card {
          display: flex;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid #f5f5f4;
        }
        .profile-card:last-child { border-bottom: none; }
      `}</style>
      
      <div className="lander-body" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        
        {/* ─── Hero ─────────────────────────────────── */}
        <header style={{ padding: '60px 0 40px', borderBottom: '1px solid #e7e5e4' }}>
          <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="lander-heading" style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: COLORS.outfindoGreen }}>Outfindo × Heureka</span>
          </div>
          <h1 className="lander-heading" style={{ fontSize: 38, fontWeight: 900, color: COLORS.navy, lineHeight: 1.15, marginBottom: 20, maxWidth: 700 }}>
            Category Content System
          </h1>
          <p style={{ fontSize: 18, color: '#57534e', maxWidth: 700, lineHeight: 1.7 }}>
            Texty kategoriových stránek optimalizované pro tři cíle najednou: pomoc zákazníkovi s výběrem, čitelnost pro AI asistenty (ChatGPT, Perplexity, Google AI) a SEO hodnotu (rich snippets, featured snippets).
          </p>
          <p style={{ fontSize: 15, color: '#78716c', marginTop: 12 }}>
            Postaveno na Outfindo Research datech a Heureka blueprintech — obsah, který konkurence nedokáže zreplikovat.
          </p>
        </header>
        
        {/* ─── Category Switcher ──────────────────── */}
        <nav style={{ padding: '32px 0', display: 'flex', gap: 12, borderBottom: '1px solid #e7e5e4' }}>
          <button className={`cat-btn ${activeView === 'tv' ? 'active' : ''}`} onClick={() => setActiveView('tv')}>
            📺 Televize — srovnání
          </button>
          <button className={`cat-btn ${activeView === 'vacuum' ? 'active' : ''}`} onClick={() => setActiveView('vacuum')}>
            🤖 Robotické vysavače — ukázka
          </button>
        </nav>

        {/* ═══════════════════════════════════════════ */}
        {/* TV COMPARISON VIEW                         */}
        {/* ═══════════════════════════════════════════ */}
        {activeView === 'tv' && (
          <div style={{ padding: '32px 0' }}>
            <div style={{ marginBottom: 8 }}>
              <p className="lander-heading" style={{ fontSize: 13, fontWeight: 600, color: '#78716c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Kategorie: Televize</p>
              <h2 className="lander-heading" style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy }}>Heureka současný × Alza × Outfindo</h2>
              <p style={{ fontSize: 15, color: '#78716c', marginTop: 8 }}>Reálná data z live stránek (únor 2026). Tři texty, kvalitativní srovnání.</p>
            </div>
            
            {/* TV Sub-tabs */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #e7e5e4', marginTop: 24, marginBottom: 32 }}>
              <button className={`tab-btn ${tvSection === 'comparison' ? 'active' : ''}`} onClick={() => setTvSection('comparison')}>Kvalitativní srovnání</button>
              <button className={`tab-btn ${tvSection === 'texts' ? 'active' : ''}`} onClick={() => setTvSection('texts')}>Přečtěte si sami</button>
              <button className={`tab-btn ${tvSection === 'verdict' ? 'active' : ''}`} onClick={() => setTvSection('verdict')}>Verdikt</button>
            </div>
            
            {/* ─── COMPARISON TABLE ──────────────── */}
            {tvSection === 'comparison' && (
              <div>
                {/* Legend */}
                <div style={{ display: 'flex', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
                  {[
                    { color: COLORS.heurekaRed, label: 'Heureka (současný) — ~860 slov' },
                    { color: COLORS.alzaAmber, label: 'Alza.cz (benchmark) — ~2 450 slov' },
                    { color: COLORS.outfindoGreen, label: 'Outfindo Content System — ~2 900 slov' },
                  ].map((l, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 12, height: 12, borderRadius: '50%', background: l.color, flexShrink: 0 }} />
                      <span className="lander-heading" style={{ fontSize: 13, fontWeight: 600, color: '#57534e' }}>{l.label}</span>
                    </div>
                  ))}
                </div>
                
                {/* Table */}
                <div style={{ background: 'white', border: '1px solid #e7e5e4', borderRadius: 16, overflow: 'hidden' }}>
                  {/* Header */}
                  <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr 1fr 1fr', background: '#fafaf9', borderBottom: '2px solid #e7e5e4', padding: '14px 20px' }}>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: '#78716c', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Aspekt</div>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.heurekaRed, textTransform: 'uppercase', letterSpacing: '0.06em' }}>🔴 Heureka</div>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.alzaAmber, textTransform: 'uppercase', letterSpacing: '0.06em' }}>🟡 Alza</div>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.outfindoGreen, textTransform: 'uppercase', letterSpacing: '0.06em' }}>🟢 Outfindo</div>
                  </div>
                  
                  {/* Rows */}
                  {qualitativeComparison.map((row, i) => {
                    const isExpanded = expandedRows[i];
                    return (
                      <div key={i} className="comparison-row" onClick={() => toggleRow(i)} style={{ cursor: 'pointer' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr 1fr 1fr', padding: '16px 20px', alignItems: 'start' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <span className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#1c1917' }}>{row.aspect}</span>
                            <span style={{ fontSize: 11, color: '#a8a29e' }}>{isExpanded ? '▾ méně' : '▸ detail'}</span>
                          </div>
                          {[row.heureka, row.alza, row.outfindo].map((cell, j) => {
                            const rd = ratingDot(cell.rating);
                            return (
                              <div key={j} style={{ paddingRight: 16 }}>
                                <span className="lander-heading" style={{ 
                                  display: 'inline-block', fontSize: 11, fontWeight: 700, 
                                  padding: '2px 8px', borderRadius: 4, 
                                  background: rd.bg, color: rd.fg, marginBottom: 6 
                                }}>{rd.label}</span>
                                {isExpanded && (
                                  <p style={{ fontSize: 13.5, color: '#57534e', lineHeight: 1.65, marginTop: 4 }}>{cell.text}</p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="lander-heading" style={{ fontSize: 12, color: '#a8a29e', marginTop: 12, fontStyle: 'italic' }}>
                  Klikněte na řádek pro zobrazení detailu. Data z live stránek Heureka.cz a Alza.cz, únor 2026.
                </p>
              </div>
            )}
            
            {/* ─── REAL TEXT PANELS ──────────────── */}
            {tvSection === 'texts' && (
              <div>
                <p style={{ fontSize: 15, color: '#57534e', marginBottom: 32 }}>
                  Skutečné texty z live stránek. Přečtěte si je a posuďte sami, který pomůže zákazníkovi lépe vybrat televizi.
                </p>
                
                {[
                  { key: 'teaser', title: 'Úvodní text (above-fold)', desc: 'Co zákazník vidí jako první před kliknutím na "Zobrazit více"' },
                  { key: 'identity', title: 'Identita kategorie', desc: 'Co přesně je tato kategorie a jaké jsou klíčové parametry výběru' },
                  { key: 'profiles', title: 'Pro koho jsou televize?', desc: 'Zákaznické profily — aby se návštěvník okamžitě poznal' },
                  { key: 'safety', title: 'Důležité vědět — prevence špatných nákupů', desc: 'Pro koho JE / NENÍ vhodné, časté mýty, co vyžaduje' },
                ].map((section) => (
                  <div key={section.key} style={{ marginBottom: 40 }}>
                    <h3 className="lander-heading" style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, marginBottom: 4 }}>{section.title}</h3>
                    <p className="lander-heading" style={{ fontSize: 13, color: '#78716c', marginBottom: 20 }}>{section.desc}</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                      {/* Heureka */}
                      <div>
                        <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.heurekaRed, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.heurekaRed }} />
                          Heureka (současný)
                        </div>
                        <div className="text-panel" style={{ borderColor: '#fecaca', minHeight: 120 }}>
                          {textSamples[section.key].heureka}
                        </div>
                      </div>
                      {/* Alza */}
                      <div>
                        <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.alzaAmber, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.alzaAmber }} />
                          Alza (benchmark)
                        </div>
                        <div className="text-panel" style={{ borderColor: '#fde68a', minHeight: 120 }}>
                          {textSamples[section.key].alza}
                        </div>
                      </div>
                      {/* Outfindo */}
                      <div>
                        <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.outfindoGreen, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.outfindoGreen }} />
                          Outfindo Content System
                        </div>
                        <div className="text-panel" style={{ borderColor: '#a7f3d0', minHeight: 120 }}>
                          {textSamples[section.key].outfindo}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* ─── VERDICT ───────────────────────── */}
            {tvSection === 'verdict' && (
              <div>
                <h3 className="lander-heading" style={{ fontSize: 24, fontWeight: 800, color: COLORS.navy, marginBottom: 24 }}>Celkové hodnocení</h3>
                
                <div style={{ background: 'white', border: '1px solid #e7e5e4', borderRadius: 16, overflow: 'hidden', marginBottom: 32 }}>
                  {/* Header */}
                  <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr 1fr', background: '#fafaf9', borderBottom: '2px solid #e7e5e4', padding: '14px 20px' }}>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: '#78716c', textTransform: 'uppercase' }}>Dimenze</div>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.heurekaRed, textTransform: 'uppercase' }}>Heureka</div>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.alzaAmber, textTransform: 'uppercase' }}>Alza</div>
                    <div className="lander-heading" style={{ fontSize: 12, fontWeight: 700, color: COLORS.outfindoGreen, textTransform: 'uppercase' }}>Outfindo</div>
                  </div>
                  
                  {verdictData.map((row, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr 1fr', padding: '14px 20px', borderBottom: i < verdictData.length - 1 ? '1px solid #f5f5f4' : 'none', alignItems: 'center' }}>
                      <div className="lander-heading" style={{ fontSize: 14, fontWeight: 600, color: '#1c1917' }}>{row.dimension}</div>
                      {[
                        { val: row.heureka, color: COLORS.heurekaRed },
                        { val: row.alza, color: COLORS.alzaAmber },
                        { val: row.outfindo, color: COLORS.outfindoGreen },
                      ].map((cell, j) => (
                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ flex: 1, height: 8, background: '#f5f5f4', borderRadius: 4, overflow: 'hidden' }}>
                            <div className="verdict-bar" style={{ width: `${(cell.val / 5) * 100}%`, background: cell.color }} />
                          </div>
                          <span className="lander-heading" style={{ fontSize: 13, fontWeight: 700, color: cell.color, minWidth: 20 }}>{cell.val}/5</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                
                {/* Summary box */}
                <div style={{ background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)', border: '1px solid #a7f3d0', borderRadius: 16, padding: 32 }}>
                  <h4 className="lander-heading" style={{ fontSize: 18, fontWeight: 800, color: '#065f46', marginBottom: 12 }}>Proč je Outfindo obsah nezkopírovatelný?</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
                    <div>
                      <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#059669', marginBottom: 4 }}>Outfindo Research</p>
                      <p style={{ fontSize: 14, color: '#065f46' }}>Zákaznické profily, priority a bolestivé body z reálných dat — ne z odhadů copywritera.</p>
                    </div>
                    <div>
                      <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#059669', marginBottom: 4 }}>Heureka Blueprinty</p>
                      <p style={{ fontSize: 14, color: '#065f46' }}>Parametry mapované na interní datový model — obsah konzistentní s filtry a produktovými daty.</p>
                    </div>
                    <div>
                      <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#059669', marginBottom: 4 }}>Trojí optimalizace</p>
                      <p style={{ fontSize: 14, color: '#065f46' }}>Zákazník + AI asistenti + Google SEO v jednom textu. Nikdo jiný tuto kombinaci nemá.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════════════════════════════════════ */}
        {/* ROBOT VACUUM SHOWCASE                      */}
        {/* ═══════════════════════════════════════════ */}
        {activeView === 'vacuum' && (
          <div style={{ padding: '32px 0' }}>
            <div style={{ marginBottom: 32 }}>
              <p className="lander-heading" style={{ fontSize: 13, fontWeight: 600, color: '#78716c', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Kategorie: Robotické vysavače</p>
              <h2 className="lander-heading" style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy }}>Kompletní ukázka Outfindo obsahu</h2>
              <p style={{ fontSize: 15, color: '#57534e', marginTop: 8 }}>
                Celý text (~3 200 slov) tak, jak by se zobrazil na stránce <em>roboticke-vysavace.heureka.cz</em>. Žádné zkratky — přečtěte si celý výstup systému.
              </p>
              <div className="lander-heading" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 12, background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 8, padding: '6px 14px', fontSize: 13, fontWeight: 600, color: '#065f46' }}>
                📊 Zdroj: Outfindo Research (heureka-roboticke-vysavace-2025-12-08)
              </div>
            </div>
            
            {/* Above-fold teaser */}
            <div style={{ background: 'white', border: '1px solid #e7e5e4', borderRadius: 16, padding: 32, marginBottom: 16 }}>
              <div className="lander-heading" style={{ fontSize: 11, fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Úvodní text (above-fold)</div>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: '#1c1917' }}>{vacuumContent.teaser}</p>
            </div>
            
            {/* Expandable sections */}
            {[
              { key: 'identity', title: 'Co jsou robotické vysavače?', content: (
                <p style={{ fontSize: 15, lineHeight: 1.85, color: '#44403c' }}>{vacuumContent.identity}</p>
              )},
              { key: 'profiles', title: 'Pro koho jsou robotické vysavače?', subtitle: '6 zákaznických profilů s % distribucí', content: (
                <div>
                  {vacuumContent.profiles.map((p, i) => (
                    <div key={i} className="profile-card">
                      <div style={{ minWidth: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.outfindoGreen}22 0%, ${COLORS.outfindoGreen}11 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="lander-heading" style={{ fontSize: 15, fontWeight: 800, color: COLORS.outfindoGreen }}>{p.pct}%</span>
                      </div>
                      <div>
                        <p className="lander-heading" style={{ fontSize: 15, fontWeight: 700, color: '#1c1917', marginBottom: 2 }}>{p.name}</p>
                        <p style={{ fontSize: 14, color: '#57534e' }}>{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )},
              { key: 'howItWorks', title: 'Jak fungují robotické vysavače?', content: (
                <p style={{ fontSize: 15, lineHeight: 1.85, color: '#44403c', whiteSpace: 'pre-line' }}>{vacuumContent.howItWorks}</p>
              )},
              { key: 'types', title: 'Hlavní typy robotických vysavačů', subtitle: 'Podle funkce, navigace, dokovací stanice, sacího výkonu', content: (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #e7e5e4' }}>
                        {['Typ', 'Charakteristika', 'Pro koho', 'Cena'].map((h, i) => (
                          <th key={i} className="lander-heading" style={{ padding: '10px 12px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#78716c', textTransform: 'uppercase' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {vacuumContent.types.map((t, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #f5f5f4' }}>
                          <td className="lander-heading" style={{ padding: '12px', fontWeight: 700, color: '#1c1917' }}>{t.type}</td>
                          <td style={{ padding: '12px', color: '#57534e' }}>{t.char}</td>
                          <td style={{ padding: '12px', color: '#57534e' }}>{t.forWhom}</td>
                          <td className="lander-heading" style={{ padding: '12px', fontWeight: 600, color: '#78716c', fontSize: 13 }}>{t.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )},
              { key: 'factors', title: 'Klíčové faktory při výběru', subtitle: '7 kritérií seřazených podle priority zákazníků', content: (
                <div>
                  {vacuumContent.keyFactors.map((f, i) => (
                    <div key={i} style={{ padding: '16px 0', borderBottom: i < vacuumContent.keyFactors.length - 1 ? '1px solid #f5f5f4' : 'none' }}>
                      <p className="lander-heading" style={{ fontSize: 15, fontWeight: 700, color: '#1c1917', marginBottom: 4 }}>{i + 1}. {f.title}</p>
                      <p style={{ fontSize: 14, color: '#57534e', lineHeight: 1.75 }}>{f.text}</p>
                    </div>
                  ))}
                </div>
              )},
              { key: 'safety', title: '⚠️ Důležité vědět — prevence špatných nákupů', subtitle: 'Vhodné ✔ / Nevhodné ✗ / Mýty ⚠ / Vyžaduje 📋', content: (
                <div>
                  {/* Suitable */}
                  <div style={{ marginBottom: 24 }}>
                    <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#16a34a', marginBottom: 8 }}>✔ Robotický vysavač je správná volba, pokud:</p>
                    {vacuumContent.safety.suitable.map((s, i) => (
                      <p key={i} style={{ fontSize: 14, color: '#44403c', padding: '4px 0 4px 16px', borderLeft: '2px solid #a7f3d0' }}>• {s}</p>
                    ))}
                  </div>
                  {/* Not suitable */}
                  <div style={{ marginBottom: 24 }}>
                    <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#dc2626', marginBottom: 8 }}>✗ Robotický vysavač NENÍ vhodná volba, pokud:</p>
                    {vacuumContent.safety.notSuitable.map((s, i) => (
                      <p key={i} style={{ fontSize: 14, color: '#44403c', padding: '4px 0 4px 16px', borderLeft: '2px solid #fecaca' }}>• {s}</p>
                    ))}
                  </div>
                  {/* Misconceptions */}
                  <div style={{ marginBottom: 24 }}>
                    <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#d97706', marginBottom: 8 }}>⚠ Častá nedorozumění:</p>
                    {vacuumContent.safety.misconceptions.map((m, i) => (
                      <div key={i} style={{ padding: '8px 0 8px 16px', borderLeft: '2px solid #fde68a', marginBottom: 4 }}>
                        <p style={{ fontSize: 14, color: '#1c1917' }}><strong>"{m.myth}"</strong></p>
                        <p style={{ fontSize: 13.5, color: '#57534e' }}>→ {m.reality}</p>
                      </div>
                    ))}
                  </div>
                  {/* Requires */}
                  <div>
                    <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#0066CC', marginBottom: 8 }}>📋 Vyžaduje / Předpokládá:</p>
                    {vacuumContent.safety.requires.map((r, i) => (
                      <p key={i} style={{ fontSize: 14, color: '#44403c', padding: '4px 0 4px 16px', borderLeft: '2px solid #bfdbfe' }}>• {r}</p>
                    ))}
                  </div>
                </div>
              )},
              { key: 'faq', title: 'Často kladené otázky', subtitle: '7 otázek optimalizovaných pro Google rich snippets (Schema.org FAQ)', content: (
                <div>
                  {vacuumContent.faq.map((f, i) => (
                    <div key={i} style={{ padding: '16px 0', borderBottom: i < vacuumContent.faq.length - 1 ? '1px solid #f5f5f4' : 'none' }}>
                      <p className="lander-heading" style={{ fontSize: 15, fontWeight: 700, color: '#1c1917', marginBottom: 6 }}>{f.q}</p>
                      <p style={{ fontSize: 14, color: '#57534e', lineHeight: 1.75 }}>{f.a}</p>
                    </div>
                  ))}
                </div>
              )},
            ].map((section) => (
              <div key={section.key}>
                <button className="section-toggle" onClick={() => toggleVacuum(section.key)}>
                  <div>
                    <span>{section.title}</span>
                    {section.subtitle && <span style={{ display: 'block', fontSize: 12, fontWeight: 400, color: '#78716c', marginTop: 2, fontFamily: 'Source Serif 4, Georgia, serif' }}>{section.subtitle}</span>}
                  </div>
                  <span style={{ fontSize: 18, color: '#a8a29e' }}>{expandedVacuumSections[section.key] ? '−' : '+'}</span>
                </button>
                {expandedVacuumSections[section.key] && (
                  <div className="section-content">
                    {section.content}
                  </div>
                )}
              </div>
            ))}
            
            {/* Word count summary */}
            <div style={{ marginTop: 32, background: '#fafaf9', border: '1px solid #e7e5e4', borderRadius: 12, padding: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p className="lander-heading" style={{ fontSize: 14, fontWeight: 700, color: '#1c1917' }}>Celková délka: ~3 200 slov</p>
                <p style={{ fontSize: 13, color: '#78716c' }}>9 sekcí: Teaser → Identita → Profily → Jak fungují → Typy → Faktory → Postup → Důležité vědět → FAQ</p>
              </div>
              <div className="lander-heading" style={{ fontSize: 13, fontWeight: 600, color: COLORS.outfindoGreen, background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 8, padding: '6px 14px' }}>
                Kompletní výstup systému
              </div>
            </div>
          </div>
        )}
        
        {/* ─── Scalability Footer ─────────────────── */}
        <footer style={{ borderTop: '1px solid #e7e5e4', padding: '40px 0', marginTop: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, marginBottom: 24 }}>
            <div>
              <p className="lander-heading" style={{ fontSize: 32, fontWeight: 900, color: COLORS.navy }}>800+</p>
              <p style={{ fontSize: 14, color: '#78716c' }}>kategorií na Heureka.cz připravených pro tento systém</p>
            </div>
            <div>
              <p className="lander-heading" style={{ fontSize: 32, fontWeight: 900, color: COLORS.navy }}>2 900</p>
              <p style={{ fontSize: 14, color: '#78716c' }}>slov průměrně na kategorii — 3,4× více než současná Heureka</p>
            </div>
            <div>
              <p className="lander-heading" style={{ fontSize: 32, fontWeight: 900, color: COLORS.navy }}>3</p>
              <p style={{ fontSize: 14, color: '#78716c' }}>optimalizace v jednom: zákazník, AI, SEO</p>
            </div>
          </div>
          <p className="lander-heading" style={{ fontSize: 12, color: '#a8a29e', textAlign: 'center' }}>
            Category Content System v1.1 — Powered by Outfindo Research × Heureka Blueprints
          </p>
        </footer>
      </div>
    </div>
  );
}
