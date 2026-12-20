import './style.css';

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

interface ProjectInfo { name: string; url: string; data: string }
const PROJECTS: ProjectInfo[] = [
  { name: 'AI AUTO FACTORY', url: 'https://ai-auto-factory.pages.dev', data: '開発状況・テスト結果・プロジェクト情報' },
  { name: 'JAPAN SAFETY NETWORK', url: 'https://japan-safety-network.pages.dev', data: '防災・避難所・安全情報' },
  { name: 'JAPAN AGRI INTELLIGENCE', url: 'https://japan-agri-intelligence.pages.dev', data: '農業・農地・作物・生産情報' },
  { name: 'JAPAN BUSINESS HUB', url: 'https://japan-business-hub.pages.dev', data: '企業・事業者情報' },
  { name: 'JAPAN INDUSTRY LINK', url: 'https://japan-industry-link.pages.dev', data: '工場・製造・設備・技術情報' },
  { name: 'JAPAN WORK NETWORK', url: 'https://japan-work-network.pages.dev', data: '求人・雇用・職種情報' },
  { name: 'JAPAN STARTUP ENGINE', url: 'https://japan-startup-engine.pages.dev', data: '起業・支援制度・スタートアップ情報' },
  { name: 'JAPAN LEARNING OS', url: 'https://japan-learning-os.pages.dev', data: '教育・講座・資格・学習情報' },
  { name: 'JAPAN TECH DISCOVERY', url: 'https://japan-tech-discovery.pages.dev', data: '論文・特許・研究・技術情報' },
  { name: 'SKILL PASSPORT JAPAN', url: 'https://skill-passport-japan.pages.dev', data: 'スキル・資格・実績情報' },
  { name: 'JAPAN ENERGY INTELLIGENCE', url: 'https://japan-energy-intelligence.pages.dev', data: '電力・エネルギー・再生可能エネルギー情報' },
  { name: 'JAPAN ECO INTELLIGENCE', url: 'https://japan-eco-intelligence.pages.dev', data: '環境・気候・自然情報' },
  { name: 'JAPAN RESOURCE LOOP', url: 'https://japan-resource-loop.pages.dev', data: '資源・廃棄物・リサイクル情報' },
  { name: 'JAPAN LIVING MAP', url: 'https://japan-living-map.pages.dev', data: '生活施設・行政サービス情報' },
  { name: 'JAPAN CARE NETWORK', url: 'https://japan-care-network.pages.dev', data: '医療・介護・福祉情報' },
  { name: 'JAPAN CIVIC CONNECT', url: 'https://japan-civic-connect.pages.dev', data: '市民参加・地域課題情報' },
  { name: 'JAPAN CULTURE ARCHIVE', url: 'https://japan-culture-archive.pages.dev', data: '文化財・歴史・文化情報' },
  { name: 'JAPAN LOGISTICS INTELLIGENCE', url: 'https://japan-logistics-intelligence.pages.dev', data: '物流・倉庫・輸送情報' },
  { name: 'JAPAN TRAVEL MAP', url: 'https://japan-travel-map-eny.pages.dev', data: '観光・イベント・宿泊情報' },
  { name: 'JAPAN FUTURE LAB', url: 'https://japan-future-lab.pages.dev', data: '統計・地域課題・将来予測情報' },
];

const SOURCES = [
  { name: 'data.go.jp', url: 'https://www.data.go.jp/', note: '政府オープンデータのカタログ' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '政府統計の総合窓口' },
  { name: 'デジタル庁', url: 'https://www.digital.go.jp/', note: 'オープンデータ・デジタル政策' },
  { name: '総務省統計局', url: 'https://www.stat.go.jp/', note: '統計・地域コードの公式情報' },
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
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全プロジェクトをつなぐ、全国共通データ基盤'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['データカタログ', 'データセットを横断検索', '#/catalog'],
    ['連携プロジェクト', '既存20プロジェクトと連携データ', '#/projects'],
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

function renderCatalog(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国統合データカタログ'), notice(),
    el('p', '', '公的データの自動取得は利用条件確認後に段階実装します。現在は連携プロジェクトのデータと、このブラウザに登録したデータセットを検索できます。'));
  const search = el('input', 'input');
  search.placeholder = 'データセット名・分野・提供元で検索';
  search.setAttribute('aria-label', 'データセット名・分野・提供元で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const project of PROJECTS.filter((p) => !q || p.name.includes(q) || p.data.includes(q))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', 'プロジェクトを開く');
      link.href = project.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', project.name), el('p', '', `連携データ：${project.data}`),
        el('p', 'meta', '出典：各プロジェクト／利用条件：各プロジェクトの表示に従う／更新状況：要確認'), link);
      list.append(card);
    }
    for (const dataset of loadDatasets().filter((d) => !q || d.name.includes(q) || d.provider.includes(q))) {
      const card = el('article', 'card');
      card.append(el('h3', '', dataset.name),
        el('p', '', `提供元：${dataset.provider || '未確認'}／形式：${dataset.format}`),
        el('p', 'meta', `ライセンス：${dataset.license || '未確認'}／このブラウザ内の登録（未公開）`));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当するデータセットがありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderProjects(): void {
  const page = el('section', '');
  page.append(el('h1', '', '連携プロジェクト一覧'), notice(),
    el('p', '', '各プロジェクトは独立して動作し、データの管理責任を維持します。連携停止時にも各プロジェクトが動作する設計にします。'));
  const grid = el('div', 'card-grid');
  for (const project of PROJECTS) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = project.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', project.name), el('p', '', project.data), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '共通地域コード'), notice(),
    el('p', '', '都道府県コードは公式の全国地方公共団体コードを基準にします。市区町村コードと合併履歴は公式情報確認後に段階登録します。地域コードが一致しないデータを名称だけで結合しません。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名・コードで検索';
  search.setAttribute('aria-label', '都道府県名・コードで検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const [code, name] of PREFECTURES.filter(([c, n]) => !q || n.includes(q) || c === q)) {
      const card = el('article', 'card');
      card.append(el('h3', '', `${code} ${name}`), el('p', 'meta', '市区町村コード：未登録（公式情報で確認）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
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
      row.append(el('span', '', `${item.name}／提供元：${item.provider || '未確認'}／形式：${item.format}／ライセンス：${item.license || '未確認'}`), del);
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
  for (const item of ['データセット検索API', '地域情報API', '統計データAPI', 'カテゴリーAPI', '出典情報API', '更新履歴API', '品質情報API', '関連データAPI', 'プロジェクト連携API', 'データ変換API']) {
    const card = el('article', 'card');
    card.append(el('h3', '', item), el('p', '', '状態：設計中（未公開）'));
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
  result.append(el('p', '', '内容を入力すると、確認項目の整理と、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `入力内容：${q}`),
      el('p', '', '確認すること：対象地域と地域コード、対象期間、データ形式、出典、ライセンスと再配布可否、更新日時、欠損値の扱い。'),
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
    el('p', '', 'デジタル庁、e-Stat、data.go.jp、総務省などの公的機関を優先して調査します。データ取得前にAPI利用条件・ライセンス・商用利用条件・再配布条件を確認します。'),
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
  if (hash.startsWith('#/catalog')) renderCatalog();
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
