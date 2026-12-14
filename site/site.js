// French is written in index.html; Malagasy replaces it when chosen. The choice is kept on this device.
const textes = {
  mg: {
    navHow: "Ahoana no fiasany",
    navInstall: "Hametraka",
    kicker: "Antananarivo",
    heroTitle: "Lazao izay tadiavinao, izahay no mikarakara ny ambiny",
    heroText:
      "Soraty izay tadiavinao. Misy Chasseur Tadiavo mahita ny entana, manolotra vidiny raikitra, mividy azy ary mitondra azy any aminao miaraka amin’ny faktioran’ny magazay.",
    ctaAndroid: "Alaivo ho an’ny Android",
    ctaWeb: "Sokafy ny application",
    heroNote: "Amin’ny iPhone : sokafy ao amin’ny Safari ny application, avy eo « Sur l’écran d’accueil ».",
    mockStatus: "Tolotra voaray",
    mockItem: "Kiraro fanatanjahantena, laharana 42",
    mockStep1: "Voasoratra ny fangatahana",
    mockStep2: "Hita ny entana",
    mockStep3: "Natolotra ny vidiny raikitra",
    mockStep4: "Fanaterana miaraka amin’ny faktiora",
    mockAccept: "Ekena",
    howTitle: "Ahoana no fiasany",
    s1Title: "Soraty izay ilainao",
    s1Text: "Farito ny entana ary safidio ny faritra hanaterana azy.",
    s2Title: "Mahazoa vidiny raikitra",
    s2Text: "Misy Chasseur mahita ny entana ary mandefa ny vidiny aminao. Ekenao na lavinao.",
    s3Title: "Aloavy ny vola mialoha",
    s3Text: "Amin’ny MVola, Orange Money na Airtel Money. Hamarinin’ny ekipa izany, avy eo mividy ny Chasseur.",
    s4Title: "Raiso ny entanao",
    s4Text: "Atolotra miaraka amin’ny faktiora tany amin’ny magazay : io no porofon’ny vidiny naloa.",
    whyTitle: "Nahoana i Tadiavo",
    f1Title: "Valiny ao anatin’ny ora vitsivitsy",
    f1Text: "Hita ny entana ary raikitra ny vidiny, tsy mila miandry andro maromaro amin’ny tambajotra sosialy.",
    f2Title: "Tsy fantatra hoe iza ianao",
    f2Text: "Tsy fantatry ny mpivarotra hoe iza ny mpanjifa.",
    f3Title: "Ny laharanao ihany no ilaina",
    f3Text: "Miditra amin’ny laharan’ny findainao ianao, tsy misy teny miafina.",
    f4Title: "Arahinao tsikelikely",
    f4Text: "Hita ao amin’ny application ny dingana tsirairay, ary misy fampandrenesana amin’ny findainao.",
    installTitle: "Hametraka an’i Tadiavo",
    androidTitle: "Amin’ny Android",
    androidText: "Alaivo ny rakitra, avy eo sokafy izy. Indray mandeha ihany no atao.",
    warnTitle: "Hanome fampitandremana ny Android",
    warnText: "Mahazatra izany : mbola tsy ao amin’ny Play Store i Tadiavo.",
    a1: "Sokafy ny rakitra voaray",
    a2: "Avelao hapetraka raha manontany ny Android",
    a3: "Tsindrio ny Installer, avy eo « Installer quand même » raha misy fampitandremana",
    a4: "Sokafy i Tadiavo ary midira amin’ny laharanao",
    iphoneTitle: "Amin’ny iPhone",
    iphoneText: "Sokafy ao amin’ny Safari ny application : tsy misy alaina.",
    i1: "Tsindrio ny Hizara, eo ambany amin’ny Safari",
    i2: "Misafidiana « Sur l’écran d’accueil »",
    i3: "Sokafy i Tadiavo avy amin’ny sary, avy eo alefaso ny fampandrenesana",
    allVersions: "Ireo dika rehetra",
  },
};

const elements = document.querySelectorAll("[data-t]");
const francais = new Map([...elements].map((el) => [el, el.textContent]));

function choisir(langue) {
  const dico = textes[langue];
  for (const el of elements) {
    el.textContent = (dico && dico[el.dataset.t]) || francais.get(el);
  }
  document.documentElement.lang = langue;
  for (const bouton of document.querySelectorAll("[data-lang]")) {
    bouton.setAttribute("aria-pressed", String(bouton.dataset.lang === langue));
  }
  try {
    localStorage.setItem("tadiavo-langue", langue);
  } catch {}
}

for (const bouton of document.querySelectorAll("[data-lang]")) {
  bouton.addEventListener("click", () => choisir(bouton.dataset.lang));
}

let depart = "fr";
try {
  depart = localStorage.getItem("tadiavo-langue") || (navigator.language.startsWith("mg") ? "mg" : "fr");
} catch {}
if (depart !== "fr") choisir(depart);
