import './style.css';
import catalogPart1 from './catalog-data-1.json';
import catalogPart2 from './catalog-data-2.json';
import catalogPart3 from './catalog-data-3.json';
import catalogPart4 from './catalog-data-4.json';
import catalogPart5 from './catalog-data-5.json';
import catalogPart6 from './catalog-data-6.json';
import catalogPart7 from './catalog-data-7.json';
import catalogPart8 from './catalog-data-8.json';
import catalogPart9 from './catalog-data-9.json';
import catalogPart10 from './catalog-data-10.json';
import catalogPart11 from './catalog-data-11.json';
import catalogPart12 from './catalog-data-12.json';
import catalogPart13 from './catalog-data-13.json';
import catalogPart14 from './catalog-data-14.json';
import catalogPart15 from './catalog-data-15.json';
import catalogPart16 from './catalog-data-16.json';
import catalogPart17 from './catalog-data-17.json';

interface OfficialDataset {
  title: string; name: string; org: string; groups: string[]; tags: string[];
  modified: string; frequency: string; temporal: string; spatial: string;
  formats: string[]; licenses: string[]; resources: number;
}
const OFFICIAL = {
  source: 'data.go.jp（e-Govデータポータル）データカタログAPI',
  sourceUrl: 'https://www.data.go.jp/',
  fetchedAt: '2026-12-21',
  catalogTotal: 18965,
  method: '分野（グループ）17分類ごとに、メタデータ更新日の新しい順の先頭100件・121件目からの30件・301件目からの20件を取得し、重複を除いたもの（2026-12-21に再取得）',
  datasets: [
    ...(catalogPart1 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart2 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart3 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart4 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart5 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart6 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart7 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart8 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart9 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart10 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart11 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart12 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart13 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart14 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart15 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart16 as unknown as { datasets: OfficialDataset[] }).datasets,
    ...(catalogPart17 as unknown as { datasets: OfficialDataset[] }).datasets,
  ],
};
const CHECKED_DATE = '2026-12-21';
const PROJECT_CHECKED_DATE = '2026-12-22';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES: Array<[string, string]> = [
  ['01','北海道'],['02','青森県'],['03','岩手県'],['04','宮城県'],['05','秋田県'],['06','山形県'],['07','福島県'],
  ['08','茨城県'],['09','栃木県'],['10','群馬県'],['11','埼玉県'],['12','千葉県'],['13','東京都'],['14','神奈川県'],
  ['15','新潟県'],['16','富山県'],['17','石川県'],['18','福井県'],['19','山梨県'],['20','長野県'],['21','岐阜県'],
  ['22','静岡県'],['23','愛知県'],['24','三重県'],['25','滋賀県'],['26','京都府'],['27','大阪府'],['28','兵庫県'],
  ['29','奈良県'],['30','和歌山県'],['31','鳥取県'],['32','島根県'],['33','岡山県'],['34','広島県'],['35','山口県'],
  ['36','徳島県'],['37','香川県'],['38','愛媛県'],['39','高知県'],['40','福岡県'],['41','佐賀県'],['42','長崎県'],
  ['43','熊本県'],['44','大分県'],['45','宮崎県'],['46','鹿児島県'],['47','沖縄県'],
];

interface ProjectInfo { name: string; field: string; url: string; data: string; status: number; checked: string }
// 公開URLの到達確認は PROJECT_CHECKED_DATE に実施（全件HTTP 200）。確認結果はその時点のもので、現在の稼働を保証しません。
const PROJECTS: ProjectInfo[] = [
  { name: 'AI AUTO FACTORY', field: '開発基盤', url: 'https://ai-auto-factory.pages.dev', data: '開発状況・テスト結果・プロジェクト情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN FUTURE LAB', field: '統計・地域課題', url: 'https://japan-future-lab.pages.dev', data: '統計・地域課題・将来シミュレーション情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN TRAVEL MAP', field: '観光', url: 'https://japan-travel-map-eny.pages.dev', data: '観光・イベント・宿泊情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN SAFETY NETWORK', field: '防災・安全', url: 'https://japan-safety-network.pages.dev', data: '防災・避難所・安全情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN AGRI INTELLIGENCE', field: '農業', url: 'https://japan-agri-intelligence.pages.dev', data: '農業・農地・作物・生産情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN BUSINESS HUB', field: '企業・事業者', url: 'https://japan-business-hub.pages.dev', data: '企業・事業者情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN INDUSTRY LINK', field: '製造・産業', url: 'https://japan-industry-link.pages.dev', data: '工場・製造・設備・技術情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN LOGISTICS INTELLIGENCE', field: '物流', url: 'https://japan-logistics-intelligence.pages.dev', data: '物流・倉庫・輸送情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN WORK NETWORK', field: '雇用', url: 'https://japan-work-network.pages.dev', data: '求人・雇用・職種情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN STARTUP ENGINE', field: '起業支援', url: 'https://japan-startup-engine.pages.dev', data: '起業・支援制度・スタートアップ情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN LEARNING OS', field: '教育・学習', url: 'https://japan-learning-os.pages.dev', data: '教育・講座・資格・学習情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN TECH DISCOVERY', field: '技術・研究', url: 'https://japan-tech-discovery.pages.dev', data: '論文・特許・研究・技術情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'SKILL PASSPORT JAPAN', field: 'スキル・資格', url: 'https://skill-passport-japan.pages.dev', data: 'スキル・資格・実績情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN ENERGY INTELLIGENCE', field: 'エネルギー', url: 'https://japan-energy-intelligence.pages.dev', data: '電力・エネルギー・再生可能エネルギー情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN ECO INTELLIGENCE', field: '環境', url: 'https://japan-eco-intelligence.pages.dev', data: '環境・気候・自然情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN RESOURCE LOOP', field: '資源循環', url: 'https://japan-resource-loop.pages.dev', data: '資源・廃棄物・リサイクル情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN LIVING MAP', field: '生活情報', url: 'https://japan-living-map.pages.dev', data: '生活施設・行政サービス情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN CARE NETWORK', field: '医療・介護・福祉', url: 'https://japan-care-network.pages.dev', data: '医療・介護・福祉情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN CIVIC CONNECT', field: '市民参加・行政', url: 'https://japan-civic-connect.pages.dev', data: '市民参加・地域課題情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN CULTURE ARCHIVE', field: '文化・歴史', url: 'https://japan-culture-archive.pages.dev', data: '文化財・歴史・文化情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN DATA COMMONS', field: 'データ基盤', url: 'https://japan-data-commons.pages.dev', data: 'データカタログ・連携プロジェクト情報（このサイト）', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN MOBILITY NETWORK', field: '交通・移動', url: 'https://japan-mobility-network.pages.dev', data: '交通・移動情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN INFRASTRUCTURE INTELLIGENCE', field: 'インフラ', url: 'https://japan-infrastructure-intelligence.pages.dev', data: 'インフラ・維持管理情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN HOUSING NETWORK', field: '住宅', url: 'https://japan-housing-network.pages.dev', data: '住宅・住まい情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN FINANCE INTELLIGENCE', field: '金融・経済', url: 'https://japan-finance-intelligence.pages.dev', data: '企業・地域経済・金融・補助金情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN WATER INTELLIGENCE', field: '水資源', url: 'https://japan-water-intelligence.pages.dev', data: '河川・水道・水質・渇水情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN FOOD NETWORK', field: '食・食品', url: 'https://japan-food-network.pages.dev', data: '生産・食品加工・流通・販売情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN TOURISM ECONOMY', field: '観光経済', url: 'https://japan-tourism-economy.pages.dev', data: '観光消費・宿泊需要・観光産業情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN TRADE INTELLIGENCE', field: '貿易', url: 'https://japan-trade-intelligence.pages.dev', data: '貿易・国際取引・海外市場情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN MARINE INTELLIGENCE', field: '水産・海洋', url: 'https://japan-marine-intelligence.pages.dev', data: '漁業・養殖・海洋資源情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN CYBER INTELLIGENCE', field: 'サイバーセキュリティ', url: 'https://japan-cyber-intelligence.pages.dev', data: '脅威・脆弱性・セキュリティ情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN CONSUMER INTELLIGENCE', field: '消費者保護・製品安全', url: 'https://japan-consumer-intelligence.pages.dev', data: 'リコール・製品事故・行政処分・相談窓口情報', status: 200, checked: PROJECT_CHECKED_DATE },
  { name: 'JAPAN SPACE INTELLIGENCE', field: '宇宙産業', url: 'https://japan-space-intelligence.pages.dev', data: '宇宙関連企業・衛星・ロケット・宇宙開発情報', status: 200, checked: PROJECT_CHECKED_DATE },
];

const SOURCES = [
  {
    name: 'data.go.jp（e-Govデータポータル）', url: 'https://www.data.go.jp/',
    note: '政府オープンデータのカタログサイトです。公式カタログAPIからメタデータを取得し、このサイトのデータカタログに掲載しています。',
    confirmed: `カタログAPIから公式データセット${OFFICIAL.datasets.length}件のメタデータを取得済み（取得日 ${OFFICIAL.fetchedAt}、取得時点のカタログ総数${OFFICIAL.catalogTotal.toLocaleString('ja-JP')}件）。公共データ利用規約（PDL1.0）は令和6年7月5日に定められ、出典を記載すれば商用利用も可能です（デジタル庁「公共データ利用規約（第1.0版）」https://www.digital.go.jp/resources/open_data/public_data_license_v1.0 で確認）。各リソースのライセンス表示が優先します。`,
  },
  {
    name: 'e-Stat（政府統計の総合窓口）', url: 'https://www.e-stat.go.jp/',
    note: '各府省の政府統計を横断検索できる総合窓口です。統計表の検索・閲覧と、APIによる統計データ取得が提供されています。',
    confirmed: 'API機能は利用登録をした利用者のみが使え、アプリケーションIDが発行されます（e-Stat API機能利用規約 第2条・第3条、https://www.e-stat.go.jp/api/node/16 で確認）。コンテンツの利用条件は政府標準利用規約（第2.0版）準拠でCC BY 4.0互換、出典記載が必要です。このサイトではアプリケーションIDを公開サイトに置かないため自動取得は行わず、公式ページへのリンクで案内します。',
  },
  {
    name: 'デジタル庁（オープンデータ政策）', url: 'https://www.digital.go.jp/',
    note: 'オープンデータ基本指針や公共データ利用規約など、公共データの公開・二次利用のルールを定める府省です。',
    confirmed: 'オープンデータ基本指針は令和6年7月5日に改正され、オープンデータを「二次利用可能なルールが適用され、機械判読に適し、無償で利用できる形で公開されたデータ」と定義しています。各府省庁の公開データには原則として公共データ利用規約を適用するとされています（デジタル庁公表資料で確認）。',
  },
  {
    name: '総務省（全国地方公共団体コード）', url: 'https://www.soumu.go.jp/denshijiti/code.html',
    note: '都道府県コード及び市区町村コードの公式一覧を公表するページです。このサイトの共通地域コードの基準にしています。',
    confirmed: '都道府県コード及び市区町村コードは、総務省（当時：自治省）が昭和43年に設定し、変更の都度更新されています。公式ページでは令和6年1月1日更新の一覧表（PDF・Excel）が公表されています（総務省公式ページで確認）。',
  },
];

interface Dataset { name: string; provider: string; format: string; license: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN DATA COMMONS</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/catalog">データカタログ</a>
        <a href="#/projects">連携プロジェクト</a>
        <a href="#/regions">地域コード</a>
        <a href="#/register">データ登録</a>
        <a href="#/api">API</a>
        <a href="#/ai">AIデータ案内</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN DATA COMMONS — 全国統合データ基盤・データ連携プラットフォーム</p>
    <p>開発・運用は完全無料です。出典・更新日・利用条件を管理します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '全データを無条件に一元化しません。各プロジェクトの独立性を維持し、出典・更新日・利用条件を引き継いで連携します。ライセンスが不明なデータは複製・再配布しません。');
}

function loadDatasets(): Dataset[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-data-commons:datasets') ?? '[]') as Dataset[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note),
      el('p', '', `確認した内容：${source.confirmed}`),
      el('p', 'meta', `出典：${source.name}（${source.url}）／確認日：${CHECKED_DATE}／確認状態：公式情報で確認`), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全プロジェクトをつなぐ、全国共通データ基盤'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['データカタログ', `公式データセット${OFFICIAL.datasets.length}件（data.go.jp取得分）と連携データを横断検索`, '#/catalog'],
    ['連携プロジェクト', `連携${PROJECTS.length}プロジェクトと公開URL確認結果`, '#/projects'],
    ['共通地域コード', '都道府県コード一覧', '#/regions'],
    ['データ登録', 'データセットのメタデータ登録（このブラウザ内）', '#/register'],
    ['共通API', 'API仕様と利用条件', '#/api'],
    ['AIデータ案内', 'データ検索・分析の補助', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
    ['運用方針', 'データ分類と無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function licenseLabel(licenses: string[]): string {
  if (!licenses.length) return '未確認（リソースにライセンス表示なし。利用前に提供元で要確認）';
  const map: Record<string, string> = {
    'cc-by': 'CC BY', 'CC-BY': 'CC BY', 'cc-by-4.0': 'CC BY 4.0',
    'gjstu': '政府標準利用規約（第2.0版）', 'pdl-1.0': '公共データ利用規約（PDL1.0）',
    'other-open': 'その他（オープンライセンス）',
  };
  return [...new Set(licenses.map((l) => map[l] ?? l))].join('／');
}


function qualitySummary(): HTMLElement {
  const ds = OFFICIAL.datasets;
  const wrap = el('section', '');
  const hasLicense = ds.filter((d) => d.licenses.length).length;
  const hasFrequency = ds.filter((d) => d.frequency).length;
  const hasSpatial = ds.filter((d) => d.spatial).length;
  const hasTemporal = ds.filter((d) => d.temporal).length;
  const orgs = new Set(ds.map((d) => d.org).filter(Boolean)).size;
  const pct = (n: number) => `${((n / ds.length) * 100).toFixed(1)}%`;
  wrap.append(el('h2', '', 'メタデータ品質チェック（掲載分）'),
    el('p', '', `掲載${ds.length}件のメタデータ記載状況を集計しました。提供元は${orgs}機関です。これは記載の有無の集計であり、データ内容の正確性を保証するものではありません。ライセンス表示がないものは利用前に提供元で確認してください。`));
  const grid = el('div', 'card-grid');
  const stats: Array<[string, string]> = [
    [`${hasLicense}件（${pct(hasLicense)}）`, 'ライセンス表示あり'],
    [`${ds.length - hasLicense}件（${pct(ds.length - hasLicense)}）`, 'ライセンス表示なし（未確認）'],
    [`${hasFrequency}件（${pct(hasFrequency)}）`, '更新頻度の記載あり'],
    [`${hasSpatial}件（${pct(hasSpatial)}）`, '対象地域の記載あり'],
    [`${hasTemporal}件（${pct(hasTemporal)}）`, '対象期間の記載あり'],
  ];
  for (const [value, label] of stats) {
    const card = el('article', 'card stat-card');
    card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
    grid.append(card);
  }
  wrap.append(grid);
  const barChart = (title: string, counts: Array<[string, number]>) => {
    const box = el('div', 'card');
    box.append(el('h3', '', title));
    const max = Math.max(...counts.map(([, n]) => n), 1);
    for (const [label, n] of counts) {
      const row = el('div', 'bar-row');
      const bar = el('div', 'bar');
      bar.style.width = `${Math.max(2, (n / max) * 100)}%`;
      row.append(el('span', 'bar-label', label), bar, el('span', 'bar-value', `${n}件`));
      box.append(row);
    }
    return box;
  };
  const countBy = (values: string[]) => {
    const map = new Map<string, number>();
    for (const v of values) map.set(v, (map.get(v) ?? 0) + 1);
    return [...map.entries()].sort((a, b) => b[1] - a[1]) as Array<[string, number]>;
  };
  const charts = el('div', 'card-grid');
  charts.append(
    barChart('分野別データセット数（重複分野は各分野に計上）', countBy(ds.flatMap((d) => d.groups))),
    barChart('形式別データセット数（上位10形式・重複形式は各形式に計上）', countBy(ds.flatMap((d) => d.formats)).slice(0, 10)),
  );
  wrap.append(charts,
    el('p', 'meta', `出典：data.go.jp（e-Govデータポータル）カタログAPI／取得日：${OFFICIAL.fetchedAt}／集計は掲載メタデータに基づくもので、正確性の保証ではありません。`));
  return wrap;
}


function datasetQuality(d: OfficialDataset): Array<[string, boolean, string]> {
  return [
    ['提供元', Boolean(d.org), d.org || '未掲載'],
    ['分野', d.groups.length > 0, d.groups.join('、') || '未掲載'],
    ['メタデータ更新日', Boolean(d.modified), d.modified || '未掲載'],
    ['更新頻度', Boolean(d.frequency), d.frequency || '未掲載'],
    ['対象期間', Boolean(d.temporal), d.temporal || '未掲載'],
    ['対象地域', Boolean(d.spatial), d.spatial || '未掲載'],
    ['形式', d.formats.length > 0, d.formats.join('、') || '未掲載'],
    ['ライセンス表示', d.licenses.length > 0, licenseLabel(d.licenses)],
    ['リソース', d.resources > 0, `${d.resources}件`],
    ['タグ', d.tags.length > 0, d.tags.join('、') || '未掲載'],
  ];
}
function qualityScore(d: OfficialDataset): number {
  return datasetQuality(d).filter(([, ok]) => ok).length;
}

function renderDatasetDetail(name: string): void {
  const page = el('section', '');
  const back = el('a', 'button secondary', 'データカタログに戻る');
  back.href = '#/catalog';
  const d = OFFICIAL.datasets.find((x) => x.name === name);
  if (!d) {
    page.append(el('h1', '', 'データセット詳細'), notice(),
      el('p', '', '指定されたデータセットは掲載分（取得日 ' + OFFICIAL.fetchedAt + '）に見つかりませんでした。カタログ全体には存在する可能性があります。'), back);
    root.replaceChildren(page);
    return;
  }
  const score = qualityScore(d);
  const external = el('a', 'button', '公式データセットページを開く');
  external.href = `https://data.e-gov.go.jp/data/dataset/${encodeURIComponent(d.name)}`;
  external.target = '_blank'; external.rel = 'noopener noreferrer';
  page.append(el('h1', '', d.title), notice(),
    el('p', '', `提供元：${d.org || '未掲載（メタデータに記載なし）'}／分野：${d.groups.join('、') || '未掲載'}／形式：${d.formats.join('、') || '未掲載'}／リソース数：${d.resources}`),
    el('p', '', `利用条件（リソース表示）：${licenseLabel(d.licenses)}`),
    d.licenses.length
      ? el('p', 'meta', '利用時は公式データセットページで最新の利用条件と出典表記を確認してください。')
      : el('p', 'notice card', '注意：リソースにライセンス表示がありません（未確認）。利用・複製・再配布の前に、提供元で利用条件を必ず確認してください。'),
    el('h2', '', 'メタデータ品質チェック（このデータセット）'),
    el('p', '', `メタデータ10項目中${score}項目に記載があります。これは記載の有無の集計であり、データ内容の正確性を保証するものではありません。`));
  const checks = el('div', 'card-grid');
  for (const [label, ok, value] of datasetQuality(d)) {
    const card = el('article', 'card');
    card.append(el('h3', '', `${ok ? '記載あり' : '未掲載'}：${label}`), el('p', 'meta', value));
    checks.append(card);
  }
  page.append(checks,
    el('p', 'meta', `出典：data.go.jp（e-Govデータポータル）／取得日：${OFFICIAL.fetchedAt}／メタデータのみ掲載し、データ本文は複製していません。`),
    external, el('p', '', ''), back);
  const related = OFFICIAL.datasets
    .filter((x) => x.name !== d.name)
    .map((x) => ({ x, pts: (x.org && x.org === d.org ? 2 : 0) + x.groups.filter((g) => d.groups.includes(g)).length + x.tags.filter((t) => d.tags.includes(t)).length * 2 }))
    .filter((r) => r.pts > 0)
    .sort((a, b) => b.pts - a.pts || b.x.modified.localeCompare(a.x.modified))
    .slice(0, 6);
  if (related.length) {
    page.append(el('h2', '', '関連データセット（同じ提供元・分野・タグ）'));
    const grid = el('div', 'card-grid');
    for (const { x } of related) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '詳細を見る');
      link.href = `#/catalog/${encodeURIComponent(x.name)}`;
      card.append(el('h3', '', x.title),
        el('p', 'meta', `提供元：${x.org || '未掲載'}／メタデータ更新日：${x.modified || '未掲載'}／利用条件（リソース表示）：${licenseLabel(x.licenses)}`),
        link);
      grid.append(card);
    }
    page.append(grid);
  }
  root.replaceChildren(page);
}

function renderCatalog(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国統合データカタログ'), notice(),
    el('p', '', `公式データセット${OFFICIAL.datasets.length}件を掲載しています。出典：${OFFICIAL.source}（${OFFICIAL.sourceUrl}）のカタログAPI、取得日：${OFFICIAL.fetchedAt}。取得時点のカタログ総数は${OFFICIAL.catalogTotal.toLocaleString('ja-JP')}件で、掲載分はその一部です。取得方法：${OFFICIAL.method}。`),
    el('p', 'meta', '利用条件：サイトのコンテンツには公共データ利用規約（PDL1.0）が適用され、各データセットのリソースごとにライセンス表示があります。ここではメタデータ（名称・提供元・更新日等）のみを出典明記のうえ掲載し、データ本文は複製していません。利用時は各データセットページで最新の利用条件を確認してください。対象期間・更新頻度はメタデータに記載がある場合のみ表示し、ない場合は「未掲載」と表示します。'));
  const filters = el('div', 'filters');
  const search = el('input', 'input');
  search.placeholder = 'データセット名・提供元・タグで検索';
  search.setAttribute('aria-label', 'データセット名・提供元・タグで検索');
  const groupSelect = el('select', 'input');
  groupSelect.setAttribute('aria-label', '分野で絞り込み');
  const allGroup = el('option', '', 'すべての分野'); allGroup.value = ''; groupSelect.append(allGroup);
  for (const g of [...new Set(OFFICIAL.datasets.flatMap((d) => d.groups))].sort()) {
    const opt = el('option', '', g); opt.value = g; groupSelect.append(opt);
  }
  const formatSelect = el('select', 'input');
  formatSelect.setAttribute('aria-label', '形式で絞り込み');
  const allFormat = el('option', '', 'すべての形式'); allFormat.value = ''; formatSelect.append(allFormat);
  for (const f of [...new Set(OFFICIAL.datasets.flatMap((d) => d.formats))].sort()) {
    const opt = el('option', '', f); opt.value = f; formatSelect.append(opt);
  }
  const orgSelect = el('select', 'input');
  orgSelect.setAttribute('aria-label', '提供元で絞り込み');
  const allOrg = el('option', '', 'すべての提供元'); allOrg.value = ''; orgSelect.append(allOrg);
  for (const o of [...new Set(OFFICIAL.datasets.map((d) => d.org).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ja'))) {
    const opt = el('option', '', o); opt.value = o; orgSelect.append(opt);
  }
  const licenseSelect = el('select', 'input');
  licenseSelect.setAttribute('aria-label', 'ライセンス表示で絞り込み');
  for (const [value, label] of [['', 'ライセンス表示：すべて'], ['has', 'ライセンス表示あり'], ['none', 'ライセンス表示なし（未確認）']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = value; licenseSelect.append(opt);
  }
  const sortSelect = el('select', 'input');
  sortSelect.setAttribute('aria-label', '並び順');
  for (const [value, label] of [['listed', '並び順：掲載順'], ['modified-desc', 'メタデータ更新日：新しい順'], ['modified-asc', 'メタデータ更新日：古い順'], ['title', 'タイトル順']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = value; sortSelect.append(opt);
  }
  const csvButton = el('button', 'button secondary', '絞り込み結果をCSVで保存（メタデータのみ）');
  csvButton.type = 'button';
  filters.append(search, groupSelect, orgSelect, formatSelect, licenseSelect, sortSelect);
  const count = el('p', 'meta', '');
  const list = el('div', 'card-grid');
  const more = el('button', 'button secondary', 'さらに表示');
  more.type = 'button';
  let shown = 60;
  let currentFiltered: OfficialDataset[] = [];
  const draw = () => {
    const q = search.value.trim().toLowerCase();
    const filtered = OFFICIAL.datasets.filter((d) =>
      (!q || d.title.toLowerCase().includes(q) || d.org.toLowerCase().includes(q) || d.tags.some((t) => t.toLowerCase().includes(q)))
      && (!groupSelect.value || d.groups.includes(groupSelect.value))
      && (!orgSelect.value || d.org === orgSelect.value)
      && (!formatSelect.value || d.formats.includes(formatSelect.value))
      && (!licenseSelect.value || (licenseSelect.value === 'has' ? d.licenses.length > 0 : d.licenses.length === 0)));
    if (sortSelect.value === 'modified-desc') filtered.sort((a, b) => b.modified.localeCompare(a.modified));
    else if (sortSelect.value === 'modified-asc') filtered.sort((a, b) => a.modified.localeCompare(b.modified));
    else if (sortSelect.value === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title, 'ja'));
    currentFiltered = filtered;
    count.textContent = `該当 ${filtered.length}件（掲載 ${OFFICIAL.datasets.length}件中）／ ${Math.min(shown, filtered.length)}件を表示中`;
    list.replaceChildren();
    for (const d of filtered.slice(0, shown)) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', 'データセットページを開く');
      link.href = `https://data.e-gov.go.jp/data/dataset/${encodeURIComponent(d.name)}`;
      link.target = '_blank'; link.rel = 'noopener noreferrer';
      const detailLink = el('a', 'button secondary', '詳細・品質チェック');
      detailLink.href = `#/catalog/${encodeURIComponent(d.name)}`;
      card.append(el('h3', '', d.title),
        el('p', '', `提供元：${d.org || '未掲載（メタデータに記載なし）'}／分野：${d.groups.join('、') || '未掲載'}`),
        el('p', 'meta', `メタデータ更新日：${d.modified || '未掲載'}／更新頻度：${d.frequency || '未掲載'}／対象期間：${d.temporal || '未掲載'}${d.spatial ? `／対象地域：${d.spatial}` : ''}`),
        el('p', 'meta', `形式：${d.formats.join('、') || '未掲載'}／リソース数：${d.resources}／利用条件（リソース表示）：${licenseLabel(d.licenses)}`),
        el('p', 'meta', `出典：data.go.jp（e-Govデータポータル）／取得日：${OFFICIAL.fetchedAt}／メタデータ記載：${qualityScore(d)}/10項目${d.tags.length ? `／タグ：${d.tags.join('、')}` : ''}`),
        detailLink, link);
      list.append(card);
    }
    if (!filtered.length) list.append(el('p', '', '該当するデータセットがありません。'));
    more.style.display = filtered.length > shown ? '' : 'none';
  };
  const reset = () => { shown = 60; draw(); };
  search.addEventListener('input', reset);
  groupSelect.addEventListener('change', reset);
  orgSelect.addEventListener('change', reset);
  formatSelect.addEventListener('change', reset);
  licenseSelect.addEventListener('change', reset);
  sortSelect.addEventListener('change', reset);
  csvButton.addEventListener('click', () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const header = ['タイトル', '提供元', '分野', 'メタデータ更新日', '更新頻度', '対象期間', '対象地域', '形式', 'リソース数', '利用条件（リソース表示）', 'メタデータ記載項目数（10項目中）', 'データセットページ', '出典', '取得日'];
    const lines = [header.map(esc).join(',')];
    for (const d of currentFiltered) {
      lines.push([d.title, d.org, d.groups.join('、'), d.modified, d.frequency, d.temporal, d.spatial, d.formats.join('、'), String(d.resources), licenseLabel(d.licenses), String(qualityScore(d)), `https://data.e-gov.go.jp/data/dataset/${d.name}`, 'data.go.jp（e-Govデータポータル）', OFFICIAL.fetchedAt].map(esc).join(','));
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'japan-data-commons-catalog.csv';
    a.click();
    URL.revokeObjectURL(url);
  });
  more.addEventListener('click', () => { shown += 60; draw(); });
  draw();
  const local = loadDatasets();
  page.append(qualitySummary(), filters, count, csvButton, list, more,
    el('h2', '', '連携プロジェクトのデータ'),
    el('p', '', `連携${PROJECTS.length}プロジェクトのデータは各プロジェクトで管理されています。一覧と公開URL確認結果は「連携プロジェクト」ページで検索できます。`),
    el('h2', '', 'このブラウザ内の登録'),
    el('p', '', local.length ? `${local.length}件のデータセットがこのブラウザ内に登録されています（未公開）。` : 'このブラウザ内に登録されたデータセットはまだありません。登録は「データ登録」ページから行えます（未公開）。'));
  root.replaceChildren(page);
}

function renderProjects(): void {
  const page = el('section', '');
  const okCount = PROJECTS.filter((p) => p.status === 200).length;
  page.append(el('h1', '', '連携プロジェクト一覧'), notice(),
    el('p', '', `連携プロジェクトは${PROJECTS.length}件です。各プロジェクトは独立して動作し、データの管理責任を維持します。公開URLの到達確認は${PROJECT_CHECKED_DATE}に実施し、${okCount}件がHTTP 200（到達確認）でした。確認結果はその時点のもので、現在の稼働を保証するものではありません。`));
  const filters = el('div', 'filters');
  const search = el('input', 'input');
  search.placeholder = 'プロジェクト名・分野・データ内容で検索';
  search.setAttribute('aria-label', 'プロジェクト名・分野・データ内容で検索');
  const fieldSelect = el('select', 'input');
  fieldSelect.setAttribute('aria-label', '分野で絞り込み');
  const allField = el('option', '', 'すべての分野'); allField.value = ''; fieldSelect.append(allField);
  for (const f of [...new Set(PROJECTS.map((p) => p.field))]) {
    const opt = el('option', '', f); opt.value = f; fieldSelect.append(opt);
  }
  const statusSelect = el('select', 'input');
  statusSelect.setAttribute('aria-label', '確認結果で絞り込み');
  for (const [value, label] of [['', 'すべての確認結果'], ['200', '到達確認（HTTP 200）'], ['other', '到達未確認・エラー']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = value; statusSelect.append(opt);
  }
  filters.append(search, fieldSelect, statusSelect);
  const csvButton = el('button', 'button secondary', '連携プロジェクト一覧をCSVで保存');
  csvButton.type = 'button';
  const count = el('p', 'meta', '');
  const grid = el('div', 'card-grid');
  let currentFiltered: ProjectInfo[] = [];
  const draw = () => {
    const q = search.value.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) =>
      (!q || p.name.toLowerCase().includes(q) || p.field.includes(q) || p.data.includes(q))
      && (!fieldSelect.value || p.field === fieldSelect.value)
      && (!statusSelect.value || (statusSelect.value === '200' ? p.status === 200 : p.status !== 200)));
    currentFiltered = filtered;
    count.textContent = `該当 ${filtered.length}件（全${PROJECTS.length}件中）`;
    grid.replaceChildren();
    for (const project of filtered) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '開く');
      link.href = project.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', project.name),
        el('p', '', `分野：${project.field}／連携データ：${project.data}`),
        el('p', 'meta', `公開URL：${project.url}`),
        el('p', 'meta', `確認日：${project.checked}／確認結果：${project.status === 200 ? '到達確認（HTTP 200）' : `到達未確認（HTTP ${project.status}）`}`),
        link);
      grid.append(card);
    }
    if (!filtered.length) grid.append(el('p', '', '該当するプロジェクトがありません。'));
  };
  search.addEventListener('input', draw);
  fieldSelect.addEventListener('change', draw);
  statusSelect.addEventListener('change', draw);
  csvButton.addEventListener('click', () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = [['プロジェクト名', '分野', '連携データ', '公開URL', '確認日', '確認結果'].map(esc).join(',')];
    for (const p of currentFiltered) {
      lines.push([p.name, p.field, p.data, p.url, p.checked, p.status === 200 ? '到達確認（HTTP 200）' : `到達未確認（HTTP ${p.status}）`].map(esc).join(','));
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'japan-data-commons-projects.csv';
    a.click();
    URL.revokeObjectURL(url);
  });
  draw();
  page.append(filters, count, csvButton, grid);
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '共通地域コード'), notice(),
    el('p', '', '都道府県コード（2桁）は、総務省が公表する全国地方公共団体コードの都道府県コードを基準にしています。市区町村コードは都道府県コードに3桁を続けた5桁で、都道府県自身には「000」が続きます（例：北海道は01000）。公式一覧表は令和6年1月1日更新分が総務省公式ページでPDF・Excel形式で公表されています。地域コードが一致しないデータを名称だけで結合しません。'),
    el('p', 'meta', `出典：総務省「全国地方公共団体コード」（https://www.soumu.go.jp/denshijiti/code.html）／確認日：${CHECKED_DATE}／確認状態：公式情報で確認。市区町村の一覧そのものは公式一覧表を参照してください。`));
  const search = el('input', 'input');
  search.placeholder = '都道府県名・コードで検索';
  search.setAttribute('aria-label', '都道府県名・コードで検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const [code, name] of PREFECTURES.filter(([c, n]) => !q || n.includes(q) || c === q)) {
      const card = el('article', 'card');
      card.append(el('h3', '', `${code} ${name}`),
        el('p', '', `都道府県コード：${code}／全国地方公共団体コード（都道府県）：${code}000`),
        el('p', 'meta', `市区町村コードは「${code}」に3桁を続けた5桁です。出典：総務省「全国地方公共団体コード」／確認日：${CHECKED_DATE}／確認状態：公式情報で確認`));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  const checker = el('div', 'card');
  const codeInput = el('input', 'input');
  codeInput.placeholder = '地域コードを入力（例：13、13101、01000）';
  codeInput.setAttribute('aria-label', '地域コード判定');
  codeInput.inputMode = 'numeric';
  const codeResult = el('p', '', '2桁の都道府県コード、または5桁の全国地方公共団体コード（市区町村コード）を入力すると、形式と所属都道府県を判定します。');
  const checkButton = el('button', 'button secondary', 'コードを判定');
  checkButton.type = 'button';
  checkButton.addEventListener('click', () => {
    const code = codeInput.value.trim();
    if (!/^\d+$/.test(code) || (code.length !== 2 && code.length !== 5)) {
      codeResult.textContent = '判定できません：数字2桁（都道府県コード）または5桁（市区町村コード）を入力してください。';
      return;
    }
    const pref = PREFECTURES.find(([c]) => c === code.slice(0, 2));
    if (!pref) {
      codeResult.textContent = `判定できません：先頭2桁「${code.slice(0, 2)}」に対応する都道府県コードはありません（01〜47）。`;
      return;
    }
    if (code.length === 2) {
      codeResult.textContent = `${code} は${pref[1]}の都道府県コードです。全国地方公共団体コード（都道府県）は ${code}000 です。出典：総務省「全国地方公共団体コード」／確認日：${CHECKED_DATE}`;
    } else if (code.slice(2) === '000') {
      codeResult.textContent = `${code} は${pref[1]}自身を表す全国地方公共団体コードです。出典：総務省「全国地方公共団体コード」／確認日：${CHECKED_DATE}`;
    } else {
      codeResult.textContent = `${code} は${pref[1]}内の市区町村コードの形式です（都道府県コード ${pref[0]} ＋ 市区町村部分 ${code.slice(2)}）。該当する市区町村名とコードの実在は、総務省公式一覧表で確認してください。名称だけで結合しません。`;
    }
  });
  const regionCsv = el('button', 'button secondary', '都道府県コード一覧をCSVで保存');
  regionCsv.type = 'button';
  regionCsv.addEventListener('click', () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = [['都道府県コード', '都道府県名', '全国地方公共団体コード（都道府県）', '出典', '確認日'].map(esc).join(',')];
    for (const [code, name] of PREFECTURES) {
      lines.push([code, name, `${code}000`, '総務省「全国地方公共団体コード」', CHECKED_DATE].map(esc).join(','));
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'japan-data-commons-prefecture-codes.csv';
    a.click();
    URL.revokeObjectURL(url);
  });
  checker.append(el('h2', '', '地域コード判定'), codeInput, checkButton, codeResult, regionCsv);
  page.append(checker, search, list);
  root.replaceChildren(page);
}

function renderRegister(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データセット登録'), notice(),
    el('p', '', '登録はこのブラウザ内にのみ保存され、公開されません。個人情報・機密情報・認証情報は登録しないでください。'));
  const key = 'japan-data-commons:datasets';
  let items = loadDatasets();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', '登録済みデータセットはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.name}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.name}／提供元：${item.provider || '未入力（利用者登録）'}／形式：${item.format}／ライセンス：${item.license || '未入力（利用者登録）'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const name = el('input', 'input'); name.required = true; name.placeholder = 'データセット名';
  const provider = el('input', 'input'); provider.placeholder = '提供機関';
  const format = el('select', 'input');
  for (const f of ['CSV', 'JSON', 'XML', 'XLSX', 'GeoJSON', 'API', 'PDF', 'その他']) {
    const opt = el('option', '', f); opt.value = f; format.append(opt);
  }
  const license = el('input', 'input'); license.placeholder = 'ライセンス・利用条件';
  const add = el('button', 'button', '登録する'); add.type = 'submit';
  form.append(name, provider, format, license, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ name: name.value.trim(), provider: provider.value.trim(), format: format.value, license: license.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderApi(): void {
  const page = el('section', '');
  page.append(el('h1', '', '共通API'), notice(),
    el('p', '', '共通APIは設計段階です。公開APIと管理APIを分離し、認証・利用量制限・出典とライセンス情報の返却を実装してから公開します。未実装のAPIを利用可能として表示しません。'));
  const grid = el('div', 'card-grid');
  const apiItems: Array<[string, string]> = [
    ['データセット検索API', 'データカタログのメタデータをキーワード・分野・形式で検索して返すAPI'],
    ['地域情報API', '都道府県・市区町村コードと地域名の対応を返すAPI'],
    ['統計データAPI', '連携プロジェクトの統計データを出典・対象期間付きで返すAPI'],
    ['カテゴリーAPI', 'データの分野分類の一覧を返すAPI'],
    ['出典情報API', 'データごとの出典・取得日・利用条件を返すAPI'],
    ['更新履歴API', 'データセットの更新履歴を返すAPI'],
    ['品質情報API', '欠損や更新頻度などデータ品質に関する情報を返すAPI'],
    ['関連データAPI', '関連するデータセット同士のつながりを返すAPI'],
    ['プロジェクト連携API', '連携プロジェクトの一覧と公開URL確認結果を返すAPI'],
    ['データ変換API', '地域コードや形式の変換を補助するAPI'],
  ];
  for (const [item, purpose] of apiItems) {
    const card = el('article', 'card');
    card.append(el('h3', '', item), el('p', '', purpose),
      el('p', 'meta', '状態：設計中（未公開）。認証・利用量制限・出典とライセンス情報の返却を実装してから公開します。未実装のAPIを利用可能として表示しません。'));
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AIデータ案内'), notice(),
    el('p', '', 'AIはデータ検索、分類、品質分析、統計レポート作成を補助します。分析に使ったデータ・条件・計算方法を明示し、相関関係を因果関係と誤認させません。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '探したいデータを入力（例：東京都と大阪府の人口推移を比較したい）';
  input.setAttribute('aria-label', '探したいデータ');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '内容を入力すると、確認項目の整理、掲載カタログとのキーワード照合による候補表示、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    const topicTerms: Record<string, string[]> = {
      '人口': ['人口', '世帯'], '学校': ['学校', '児童', '生徒', '教育'], '教育': ['教育', '学校'],
      '医療': ['医療', '病院', '診療'], '病院': ['病院', '医療'], '介護': ['介護', '福祉'],
      '交通': ['交通', '道路', '鉄道', 'バス'], '道路': ['道路', '交通'], '環境': ['環境', '大気', '水質'],
      '農業': ['農業', '農地', '作物'], '観光': ['観光', '宿泊'], '防災': ['防災', '避難', '災害'],
      '雇用': ['雇用', '求人', '労働'], '住宅': ['住宅', '空き家'], 'エネルギー': ['エネルギー', '電力'],
      '企業': ['企業', '事業所'], '子育て': ['子育て', '保育', '児童'], '保育': ['保育', '子育て'],
      '河川': ['河川', '水位'], '気象': ['気象', '気温', '降水'], '統計': ['統計'],
      '高齢': ['高齢', '介護'], '出生': ['出生', '人口'], '死亡': ['死亡', '人口'],
    };
    const terms = new Set<string>();
    for (const t of q.split(/[\s、。，．・／/]+/).filter((t) => t.length >= 2)) terms.add(t);
    for (const [key, values] of Object.entries(topicTerms)) if (q.includes(key)) values.forEach((v) => terms.add(v));
    for (const [, name] of PREFECTURES) if (q.includes(name) || q.includes(name.replace(/[都道府県]$/, ''))) terms.add(name.replace(/[都道府県]$/, ''));
    const scored = OFFICIAL.datasets.map((d) => {
      let pts = 0; const matched: string[] = [];
      for (const t of terms) {
        let hit = 0;
        if (d.title.includes(t)) hit += 3;
        if (d.tags.some((x) => x.includes(t))) hit += 2;
        if (d.org.includes(t) || d.groups.some((g) => g.includes(t)) || d.spatial.includes(t)) hit += 2;
        if (hit) { pts += hit; matched.push(t); }
      }
      return { d, pts, matched };
    }).filter((r) => r.pts > 0).sort((a, b) => b.pts - a.pts || b.d.modified.localeCompare(a.d.modified)).slice(0, 8);
    result.replaceChildren(
      el('h3', '', '確認項目の整理と掲載カタログ照合（参考・未確認）'),
      el('p', '', `入力内容：${q}`),
      el('p', '', '確認すること：対象地域と地域コード、対象期間、データ形式、出典、ライセンスと再配布可否、更新日時、欠損値の扱い。'),
      el('p', 'meta', `有料AI APIは使わず、このブラウザ内で掲載カタログ${OFFICIAL.datasets.length}件（data.go.jp取得日 ${OFFICIAL.fetchedAt}）をキーワード照合した候補です。候補の存在・内容・利用条件は公式データセットページで確認してください。相関関係を因果関係と誤認させません。`),
    );
    if (scored.length) {
      const grid = el('div', 'card-grid');
      for (const { d, matched } of scored) {
        const card = el('article', 'card');
        const link = el('a', 'button secondary', '詳細・品質チェック');
        link.href = `#/catalog/${encodeURIComponent(d.name)}`;
        card.append(el('h3', '', d.title),
          el('p', 'meta', `一致した語：${matched.join('、')}／提供元：${d.org || '未掲載'}／メタデータ更新日：${d.modified || '未掲載'}`),
          el('p', 'meta', `利用条件（リソース表示）：${licenseLabel(d.licenses)}／出典：data.go.jp（e-Govデータポータル）`),
          link);
        grid.append(card);
      }
      result.append(el('h3', '', `候補データセット（上位${scored.length}件）`), grid);
    } else {
      result.append(el('p', '', '掲載カタログ内にキーワードが一致する候補が見つかりませんでした。カタログ全体には存在する可能性があります。データカタログの検索や公式ページで確認してください。'));
    }
    result.append(
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、データセット候補の整理補助に使えます。存在しないデータセットを作らないでください。'),
      el('p', '', `次の目的に合う公開データセットの候補と確認項目を整理してください。存在しないデータや出典を作らず、利用条件の確認が必要な点を明示してください。目的：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', `data.go.jp（e-Govデータポータル）のカタログAPIから、${OFFICIAL.fetchedAt}に公式データセット${OFFICIAL.datasets.length}件のメタデータを取得し、データカタログに掲載しています（取得時点のカタログ総数${OFFICIAL.catalogTotal.toLocaleString('ja-JP')}件）。利用条件は公共データ利用規約（PDL1.0）と各リソースのライセンス表示に従い、出典を明記しています。e-StatはAPI利用に利用登録とアプリケーションIDが必要なため（公式規約で確認）、IDを公開サイトに置かず公式ページへのリンクで案内します。各情報源の確認内容は下のカードに記載しています。`),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', 'データはPUBLIC／RESTRICTED／CONFIDENTIAL／PROHIBITEDの4段階で管理します。個人情報・機密情報は共通基盤に無条件で集約しません。'),
    el('p', '', '品質スコアが高いこととデータの正確性が保証されることは区別します。確認できないデータは公開しません。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/catalog/')) renderDatasetDetail(decodeURIComponent(hash.slice('#/catalog/'.length)));
  else if (hash.startsWith('#/catalog')) renderCatalog();
  else if (hash.startsWith('#/projects')) renderProjects();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/register')) renderRegister();
  else if (hash.startsWith('#/api')) renderApi();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
