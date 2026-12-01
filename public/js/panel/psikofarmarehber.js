// ÇRS Psikofarmakoloji Rehberi (miracbarisusta.com/psikofarmakoloji-rehberi)
// çapraz bağlantıları: Türkçede eşleşen etken maddelerin ayrıntı panelinde
// başlangıç, titrasyon, izlem ve onay yaşları sayfasına doğrudan bağlantı açar.

export const PSIKOFARMA_BASE = "https://miracbarisusta.com/psikofarmakoloji-rehberi/#/ilac/";

/** @type {Record<string, string>} */
export const PSIKOFARMA_SLUGS = {
  // Antidepresanlar
  fluoxetine: "fluoksetin",
  sertraline: "sertralin",
  escitalopram: "essitalopram",
  citalopram: "sitalopram",
  fluvoxamine: "fluvoksamin",
  paroxetine: "paroksetin",
  venlafaxine: "venlafaksin",
  duloxetine: "duloksetin",
  mirtazapine: "mirtazapin",
  bupropion: "bupropion",
  trazodone: "trazodon",
  vortioxetine: "vortioksetin",
  clomipramine: "klomipramin",
  imipramine: "imipramin",
  amitriptyline: "amitriptilin",
  desvenlafaxine: "desvenlafaksin",
  agomelatine: "agomelatin",
  tianeptine: "tianeptin",

  // Antipsikotikler
  risperidone: "risperidon",
  aripiprazole: "aripiprazol",
  olanzapine: "olanzapin",
  quetiapine: "ketiapin",
  clozapine: "klozapin",
  haloperidol: "haloperidol",
  paliperidone: "paliperidon",
  ziprasidone: "ziprasidon",
  lurasidone: "lurasidon",
  amisulpride: "amisulpirid",
  chlorpromazine: "klorpromazin",
  asenapine: "asenapin",
  brexpiprazole: "brekspiprazol",
  cariprazine: "kariprazin",
  pimozide: "pimozid",
  zuclopenthixol: "zuklopentiksol",
  flupenthixol: "flupentiksol-dekanoat",

  // DEHB ilaçları
  methylphenidate_dl: "metilfenidat",
  methylphenidate_d: "deksmetilfenidat",
  lisdexamfetamine: "lisdeksamfetamin",
  atomoxetine: "atomoksetin",
  guanfacine: "guanfasin",
  clonidine: "klonidin",
  amphetamine_dl: "amfetamin",
  amphetamine_d: "amfetamin",
  viloxazine: "viloksazin",
  modafinil: "modafinil",

  // Duygudurum düzenleyiciler, anksiyolitikler ve diğerleri
  lithium: "lityum",
  valproate: "valproat",
  lamotrigine: "lamotrijin",
  carbamazepine: "karbamazepin",
  oxcarbazepine: "okskarbazepin",
  melatonin: "melatonin",
  hydroxyzine: "hidroksizin",
  clonazepam: "klonazepam",
  lorazepam: "lorazepam",
  buspirone: "buspiron",
  diazepam: "diazepam",
  alprazolam: "alprazolam",
  pregabalin: "pregabalin",
  topiramate: "topiramat",
  gabapentin: "gabapentin",
  mianserin: "mianserin",
  sulpiride: "sulpirid",
  tetrabenazine: "tetrabenazin",
};

/**
 * Verilen neurarium ilaç kimliği için Psikofarmakoloji Rehberi URL'sini döndürür.
 * @param {string} drugId
 * @returns {string | null}
 */
export function psikofarmarehberUrl(drugId) {
  const slug = Object.prototype.hasOwnProperty.call(PSIKOFARMA_SLUGS, drugId)
    ? PSIKOFARMA_SLUGS[drugId]
    : null;
  return slug ? PSIKOFARMA_BASE + slug : null;
}
