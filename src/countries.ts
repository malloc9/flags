export type Continent = 'africa' | 'asia' | 'europe' | 'northAmerica' | 'southAmerica' | 'oceania';

export interface Country {
  /** ISO 3166-1 alpha-2 code in lower case (xk for Kosovo); also the flag's file name. */
  code: string;
  name: string;
  continent: Continent;
}

const NAMES: Record<Continent, Record<string, string>> = {
  africa: {
    dz: 'Algéria', ao: 'Angola', bj: 'Benin', bw: 'Botswana', bf: 'Burkina Faso', bi: 'Burundi',
    cv: 'Zöld-foki Köztársaság', cm: 'Kamerun', cf: 'Közép-afrikai Köztársaság', td: 'Csád',
    km: 'Comore-szigetek', cg: 'Kongói Köztársaság', cd: 'Kongói Demokratikus Köztársaság',
    ci: 'Elefántcsontpart', dj: 'Dzsibuti', eg: 'Egyiptom', gq: 'Egyenlítői-Guinea', er: 'Eritrea',
    sz: 'Szváziföld', et: 'Etiópia', ga: 'Gabon', gm: 'Gambia', gh: 'Ghána', gn: 'Guinea',
    gw: 'Bissau-Guinea', ke: 'Kenya', ls: 'Lesotho', lr: 'Libéria', ly: 'Líbia', mg: 'Madagaszkár',
    mw: 'Malawi', ml: 'Mali', mr: 'Mauritánia', mu: 'Mauritius', ma: 'Marokkó', mz: 'Mozambik',
    na: 'Namíbia', ne: 'Niger', ng: 'Nigéria', rw: 'Ruanda', st: 'São Tomé és Príncipe',
    sn: 'Szenegál', sc: 'Seychelle-szigetek', sl: 'Sierra Leone', so: 'Szomália',
    za: 'Dél-afrikai Köztársaság', ss: 'Dél-Szudán', sd: 'Szudán', tz: 'Tanzánia', tg: 'Togo',
    tn: 'Tunézia', ug: 'Uganda', zm: 'Zambia', zw: 'Zimbabwe',
  },
  asia: {
    af: 'Afganisztán', am: 'Örményország', az: 'Azerbajdzsán', bh: 'Bahrein', bd: 'Banglades',
    bt: 'Bhután', bn: 'Brunei', kh: 'Kambodzsa', cn: 'Kína', cy: 'Ciprus', ge: 'Grúzia', in: 'India',
    id: 'Indonézia', ir: 'Irán', iq: 'Irak', il: 'Izrael', jp: 'Japán', jo: 'Jordánia',
    kz: 'Kazahsztán', kw: 'Kuvait', kg: 'Kirgizisztán', la: 'Laosz', lb: 'Libanon', my: 'Malajzia',
    mv: 'Maldív-szigetek', mn: 'Mongólia', mm: 'Mianmar', np: 'Nepál', kp: 'Észak-Korea', om: 'Omán',
    pk: 'Pakisztán', ps: 'Palesztina', ph: 'Fülöp-szigetek', qa: 'Katar', sa: 'Szaúd-Arábia',
    sg: 'Szingapúr', kr: 'Dél-Korea', lk: 'Srí Lanka', sy: 'Szíria', tw: 'Tajvan', tj: 'Tádzsikisztán',
    th: 'Thaiföld', tl: 'Kelet-Timor', tr: 'Törökország', tm: 'Türkmenisztán',
    ae: 'Egyesült Arab Emírségek', uz: 'Üzbegisztán', vn: 'Vietnám', ye: 'Jemen',
  },
  europe: {
    al: 'Albánia', ad: 'Andorra', at: 'Ausztria', by: 'Fehéroroszország', be: 'Belgium',
    ba: 'Bosznia-Hercegovina', bg: 'Bulgária', hr: 'Horvátország', cz: 'Csehország', dk: 'Dánia',
    ee: 'Észtország', fi: 'Finnország', fr: 'Franciaország', de: 'Németország', gr: 'Görögország',
    hu: 'Magyarország', is: 'Izland', ie: 'Írország', it: 'Olaszország', xk: 'Koszovó', lv: 'Lettország',
    li: 'Liechtenstein', lt: 'Litvánia', lu: 'Luxemburg', mt: 'Málta', md: 'Moldova', mc: 'Monaco',
    me: 'Montenegró', nl: 'Hollandia', mk: 'Észak-Macedónia', no: 'Norvégia', pl: 'Lengyelország',
    pt: 'Portugália', ro: 'Románia', ru: 'Oroszország', sm: 'San Marino', rs: 'Szerbia', sk: 'Szlovákia',
    si: 'Szlovénia', es: 'Spanyolország', se: 'Svédország', ch: 'Svájc', ua: 'Ukrajna',
    gb: 'Egyesült Királyság', va: 'Vatikán',
  },
  northAmerica: {
    ag: 'Antigua és Barbuda', bs: 'Bahama-szigetek', bb: 'Barbados', bz: 'Belize', ca: 'Kanada',
    cr: 'Costa Rica', cu: 'Kuba', dm: 'Dominikai Közösség', do: 'Dominikai Köztársaság', sv: 'Salvador',
    gd: 'Grenada', gt: 'Guatemala', ht: 'Haiti', hn: 'Honduras', jm: 'Jamaica', mx: 'Mexikó',
    ni: 'Nicaragua', pa: 'Panama', kn: 'Saint Kitts és Nevis', lc: 'Saint Lucia',
    vc: 'Saint Vincent és a Grenadine-szigetek', tt: 'Trinidad és Tobago', us: 'Egyesült Államok',
  },
  southAmerica: {
    ar: 'Argentína', bo: 'Bolívia', br: 'Brazília', cl: 'Chile', co: 'Kolumbia', ec: 'Ecuador',
    gy: 'Guyana', py: 'Paraguay', pe: 'Peru', sr: 'Suriname', uy: 'Uruguay', ve: 'Venezuela',
  },
  oceania: {
    au: 'Ausztrália', fj: 'Fidzsi-szigetek', ki: 'Kiribati', mh: 'Marshall-szigetek', fm: 'Mikronézia',
    nr: 'Nauru', nz: 'Új-Zéland', pw: 'Palau', pg: 'Pápua Új-Guinea', ws: 'Szamoa',
    sb: 'Salamon-szigetek', to: 'Tonga', tv: 'Tuvalu', vu: 'Vanuatu',
  },
};

export const COUNTRIES: Country[] = (Object.keys(NAMES) as Continent[]).flatMap((continent) =>
  Object.entries(NAMES[continent]).map(([code, name]) => ({ code, name, continent })),
);
