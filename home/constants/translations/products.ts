import { Locale } from '../i18n';
import { CatalogEntry, StandaloneProduct, AbilityApp } from '../products';

export interface ProductsTranslationData {
  catalogEntries: CatalogEntry[];
  standaloneProducts: Record<string, StandaloneProduct>;
  abilityApps: Record<string, AbilityApp>;
}

export const PRODUCT_SCREENSHOTS: Record<string, string[]> = {
  memoflow: [
    '/images/products/memoflow/memo.png',
    '/images/products/memoflow/memo2.jpg',
    '/images/products/memoflow/memo3.jpg',
    '/images/products/memoflow/memo4.jpg',
    '/images/products/memoflow/memo5.jpg',
    '/images/products/memoflow/memo6.png',
  ],
  seedvault: [
    '/images/products/seedvault/seedvault.png',
    '/images/products/seedvault/seedvault2.png',
    '/images/products/seedvault/seedvault3.png',
    '/images/products/seedvault/seedvault4.png',
    '/images/products/seedvault/seedvault5.png',
  ],
  'gravity-time': [
    '/images/products/gravity-time/momenta.png',
    '/images/products/gravity-time/momenta2.png',
    '/images/products/gravity-time/momenta3.png',
    '/images/products/gravity-time/momenta4.png',
    '/images/products/gravity-time/momenta5.png',
    '/images/products/gravity-time/momenta6.png',
    '/images/products/gravity-time/momenta7.png',
    '/images/products/gravity-time/momenta8.png',
    '/images/products/gravity-time/momenta9.png',
  ],
  daoxin: [
    '/images/products/daoxin/daoxin.jpg',
    '/images/products/daoxin/daoxin2.png',
    '/images/products/daoxin/daoxin3.png',
    '/images/products/daoxin/daoxin4.png',
    '/images/products/daoxin/daoxin5.png',
    '/images/products/daoxin/daoxin6.png',
    '/images/products/daoxin/daoxin7.png',
    
  ],
};

export const PRODUCTS_TRANSLATIONS: Record<Locale, ProductsTranslationData> = {
  ko: {
    catalogEntries: [
      {
        key: 'ability',
        kind: 'series',
        name: 'ABILITY',
        tagline: '모든 형태의 숙련을 위한 도구',
        desc: 'SF 집중 타이머 Gravity & Time과 도가 수행 도구 DaoXin, 그리고 경전 읽기·수행 앱 LogosPath(공개 예정)를 아우르는 제품 라인.',
        ref: 'PRODUCT_LINE',
        accent: '#7B6CFF',
        status: 'live',
        href: '/ko/landing/ability',
      },
      {
        key: 'memoflow',
        kind: 'single',
        name: 'MemoFlow',
        tagline: '생각을 기록하고, 실행하고, 비우는 플래너',
        desc: '메모, 할 일, 노트, 드래프트, 집중 타이머, 카운터를 블록으로 조합하는 로컬 퍼스트 플래너.',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        href: '/ko/landing/memoflow',
      },
      {
        key: 'seedvault',
        kind: 'single',
        name: 'SeedVault',
        tagline: '오프라인 암호화 금고',
        desc: '시드 문구와 개인 키를 위한 유료 Android 금고. Argon2id + AES-256-GCM 암호화, 생체 인증, 자동 잠금 및 QR 백업을 지원합니다.',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        href: '/ko/landing/seedvault',
      },
    ],
    standaloneProducts: {
      memoflow: {
        slug: 'memoflow',
        name: 'MemoFlow: Simple Draft & Notes',
        tagline: '생각을 기록하고, 실행하고, 비우는 플래너',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/memo/',
        version: '2.0.8',
        webUrl: 'https://archive.ryuislabs.com/memo/',
        intro:
          'MemoFlow는 빠르게 기록하고 실행한 뒤 비우는 블록형 휘발성 플래너입니다. IndexedDB에 기록을 저장하고, 필요한 경우 Google Drive에 사용자 주도로 동기화합니다.',
        features: [
          {
            title: 'SIX WORKFLOW BLOCKS',
            desc: '메모·할 일·노트·드래프트·집중 타이머·카운터를 자유롭게 배치합니다.',
          },
          {
            title: 'LOCAL-FIRST STORAGE',
            desc: 'IndexedDB를 기본으로 사용하며 자동 만료, 실행 취소와 30일 휴지통을 지원합니다.',
          },
          {
            title: 'SMART SYNC & SNAPSHOTS',
            desc: 'Google Drive 블록 단위 동기화, 변경 사항 미리보기와 5개 로컬 복구 스냅샷을 제공합니다.',
          },
          {
            title: 'FLEXIBLE EXPORT',
            desc: 'HTML, Markdown, JSON 등으로 내보내 다른 도구와 연결합니다.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.memoflow,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.memo',
      },
      seedvault: {
        slug: 'seedvault',
        name: 'SeedVault: Encrypted Vault',
        tagline: '오프라인 암호화 금고',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        projectUrl: 'https://archive.ryuislabs.com/work/seedvault/',
        version: '1.0.4',
        intro:
          '시드 문구, 개인 키와 민감한 텍스트를 위한 유료 오프라인 Android 금고입니다. Argon2id 키 유도와 AES-256-GCM으로 데이터를 기기에서 암호화하며 별도 백엔드가 필요하지 않습니다.',
        features: [
          {
            title: 'CRYPTO-AGILE ENCRYPTION',
            desc: 'Argon2id 키 유도와 AES-256-GCM 인증 암호화, 마스터 키 회전 및 알고리즘 확장 가능한 엔벨로프를 사용합니다.',
          },
          {
            title: 'BIOMETRIC & SESSION LOCK',
            desc: 'Android 생체 인증, 일정 시간 이후 자동 잠금, 화면 캡처 차단으로 기기에서 금고를 보호합니다.',
          },
          {
            title: 'LOCAL SECRET MANAGEMENT',
            desc: '시드 문구, 개인 키와 민감한 텍스트를 한곳에서 관리하고 개별 항목의 비밀번호를 설정합니다.',
          },
          {
            title: 'AIR-GAPPED QR BACKUP',
            desc: 'QR 및 파일을 통한 오프라인 백업과 복원 사전 검증을 제공합니다.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.seedvault,
        playUrl: 'https://play.google.com/store/apps/details?id=com.ryuislabs.seedvault',
      },
    },
    abilityApps: {
      'gravity-time': {
        slug: 'gravity-time',
        name: 'ABILITY: Gravity & Time',
        tagline: '중력의 힘으로 시간을 통제한다',
        desc: '클래식·포모도로·인터벌·딥 포커스 4가지 타이머 모드와 집중 기록, 코어 성장 시스템으로 몰입을 설계합니다.',
        lineage: 'WESTERN / SF LINEAGE',
        ref: 'ABILITY_01',
        accent: '#7B6CFF',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/ability-gravity/',
        intro:
          '시간을 우주적 사건으로 해석하는 SF 세계관의 집중 타이머입니다. 4가지 모드의 집중 세션을 기록하고, CoreTier 성장과 통계로 자신의 수행을 돌아봅니다.',
        features: [
          {
            title: 'FOUR TEMPORAL MODES',
            desc: '클래식·포모도로·인터벌·딥 포커스를 작업의 종류에 맞게 선택합니다.',
          },
          {
            title: 'CORETIER PROGRESSION',
            desc: '집중 기록을 쌓으며 코어 성장 단계를 발전시킵니다.',
          },
          {
            title: 'GRAVITY HEATMAP',
            desc: '활동 히트맵과 태그 분석으로 집중 시간과 패턴을 확인합니다.',
          },
          {
            title: 'BACKGROUND & SYNC',
            desc: '백그라운드 타이머 알림, 조용한 시간대 설정, Google Drive 동기화를 지원합니다.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS['gravity-time'],
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.timer',
        otherSlug: 'daoxin',
        otherName: 'ABILITY: DaoXin',
      },
      daoxin: {
        slug: 'daoxin',
        name: 'ABILITY: DaoXin',
        altName: '도심',
        tagline: '마음을 수행하고, 성장을 기록한다',
        desc: '도가 수행의 철학을 일상 습관, 공법 성장, 화두, 수행록과 호흡 리추얼로 풀어낸 로컬 퍼스트 앱.',
        lineage: 'EASTERN / CULTIVATION LINEAGE',
        ref: 'ABILITY_02',
        accent: '#3E8F6E',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/daoxin/',
        version: '2.2.0',
        webUrl: 'https://archive.ryuislabs.com/daoxin/',
        intro:
          '일상의 습관을 수행으로 해석하는 도가풍 루틴 및 마인드풀니스 앱입니다. 반복되는 실천이 도심(道心)을 쌓고, 공법 숙련과 단계별 경지 성장으로 이어집니다.',
        features: [
          {
            title: 'CULTIVATION & TECHNIQUES',
            desc: '일상 루틴을 수행으로 기록하고 공법의 숙련과 4단계 경지 성장을 확인합니다.',
          },
          {
            title: 'DAILY HWADU & REFLECTION',
            desc: '24종 고전 화두와 140자 수행록으로 매일의 집중과 생각을 정리합니다.',
          },
          {
            title: 'BREATHING RITUAL',
            desc: '4초 들숨·6초 날숨 큐를 통해 호흡을 가다듬는 리추얼을 제공합니다.',
          },
          {
            title: 'LOCAL-FIRST & BACKUP',
            desc: '암호화된 로컬 저장소, JSON 백업, 선택적 Google Drive 동기화와 알림을 지원합니다.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.daoxin,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.daoxin',
        otherSlug: 'gravity-time',
        otherName: 'ABILITY: Gravity & Time',
      },
      logospath: {
        slug: 'logospath',
        name: 'ABILITY: LogosPath',
        tagline: '경전을 읽고, 수행의 길을 걷다',
        desc: '세계의 경전을 읽고 일상의 사유와 수행을 함께 이어가는 도구. 공개 예정입니다.',
        lineage: 'SCRIPTURE / WISDOM LINEAGE',
        ref: 'ABILITY_03',
        accent: '#D2A85A',
        status: 'soon',
      },
    },
  },
  en: {
    catalogEntries: [
      {
        key: 'ability',
        kind: 'series',
        name: 'ABILITY',
        tagline: 'Instruments for Every Form of Mastery',
        desc: 'A product line spanning the sci-fi focus timer Gravity & Time, the cultivation companion DaoXin, and scripture reading and practice with LogosPath (coming soon).',
        ref: 'PRODUCT_LINE',
        accent: '#7B6CFF',
        status: 'live',
        href: '/en/landing/ability',
      },
      {
        key: 'memoflow',
        kind: 'single',
        name: 'MemoFlow',
        tagline: 'Capture, complete, and clear your thoughts',
        desc: 'A local-first block planner with notes, todos, drafts, a focus timer, and a counter.',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        href: '/en/landing/memoflow',
      },
      {
        key: 'seedvault',
        kind: 'single',
        name: 'SeedVault',
        tagline: 'Offline encrypted vault',
        desc: 'A paid Android vault for seed phrases and private keys, with Argon2id + AES-256-GCM, biometric unlock, auto-lock, and QR backup.',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        href: '/en/landing/seedvault',
      },
    ],
    standaloneProducts: {
      memoflow: {
        slug: 'memoflow',
        name: 'MemoFlow: Simple Draft & Notes',
        tagline: 'Capture, complete, and clear your thoughts',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/memo/',
        version: '2.0.8',
        webUrl: 'https://archive.ryuislabs.com/memo/',
        intro:
          'MemoFlow is a lightweight, block-based planner built around capturing, completing, and clearing work. It stores records in IndexedDB and supports optional, user-controlled Google Drive synchronization.',
        features: [
          {
            title: 'SIX WORKFLOW BLOCKS',
            desc: 'Arrange memos, todos, notes, drafts, focus timers, and counters in one workspace.',
          },
          {
            title: 'LOCAL-FIRST STORAGE',
            desc: 'IndexedDB persistence with automatic expiration, undo, and a 30-day trash.',
          },
          {
            title: 'SMART SYNC & SNAPSHOTS',
            desc: 'Optional Google Drive block-level sync, change previews, and five local rollback snapshots.',
          },
          {
            title: 'FLEXIBLE EXPORT',
            desc: 'Export to HTML, Markdown, or JSON to connect with other tools.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.memoflow,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.memo',
      },
      seedvault: {
        slug: 'seedvault',
        name: 'SeedVault: Encrypted Vault',
        tagline: 'Offline encrypted vault',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        projectUrl: 'https://archive.ryuislabs.com/work/seedvault/',
        version: '1.0.4',
        intro:
          'A paid offline Android vault for seed phrases, private keys, and sensitive text. Argon2id key derivation and AES-256-GCM encrypt data on the device without a dedicated backend.',
        features: [
          {
            title: 'CRYPTO-AGILE ENCRYPTION',
            desc: 'Argon2id key derivation, authenticated AES-256-GCM encryption, master-key rotation, and extensible envelope metadata.',
          },
          {
            title: 'BIOMETRIC & SESSION LOCK',
            desc: 'Android biometric authentication, timed session locks, and screen-capture blocking protect the vault on-device.',
          },
          {
            title: 'LOCAL SECRET MANAGEMENT',
            desc: 'Organize seed phrases, private keys, and sensitive text with per-item passwords.',
          },
          {
            title: 'AIR-GAPPED QR BACKUP',
            desc: 'Offline QR and file backup with preflight validation before restoration.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.seedvault,
        playUrl: 'https://play.google.com/store/apps/details?id=com.ryuislabs.seedvault',
      },
    },
    abilityApps: {
      'gravity-time': {
        slug: 'gravity-time',
        name: 'ABILITY: Gravity & Time',
        tagline: 'Command Time Through Gravitational Force',
        desc: 'Design focus sessions with four timing modes, focus records, and core progression.',
        lineage: 'WESTERN / SF LINEAGE',
        ref: 'ABILITY_01',
        accent: '#7B6CFF',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/ability-gravity/',
        intro:
          'A sci-fi focus timer that treats time as a cosmic event. Record sessions across four timing modes, evolve your CoreTier, and reflect on focus patterns through analytics.',
        features: [
          {
            title: 'FOUR TEMPORAL MODES',
            desc: 'Choose Classic, Pomodoro, Interval, or Deep Focus to fit your work.',
          },
          {
            title: 'CORETIER PROGRESSION',
            desc: 'Build focus records and advance through core evolution stages.',
          },
          {
            title: 'GRAVITY HEATMAP',
            desc: 'Analyze focus time and patterns using the activity heatmap and tags.',
          },
          {
            title: 'BACKGROUND & SYNC',
            desc: 'Background timer notifications, quiet-hour settings, and Google Drive sync.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS['gravity-time'],
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.timer',
        otherSlug: 'daoxin',
        otherName: 'ABILITY: DaoXin',
      },
      daoxin: {
        slug: 'daoxin',
        name: 'ABILITY: DaoXin',
        altName: 'DaoXin',
        tagline: 'Cultivate the Mind, Inscribe Growth',
        desc: 'A local-first habit and mindfulness app combining cultivation techniques, daily sayings, reflections, and breathing rituals.',
        lineage: 'EASTERN / CULTIVATION LINEAGE',
        ref: 'ABILITY_02',
        accent: '#3E8F6E',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/daoxin/',
        version: '2.2.0',
        webUrl: 'https://archive.ryuislabs.com/daoxin/',
        intro:
          'A Taoist-inspired routine and mindfulness companion that turns everyday habits into cultivation. Consistent practice builds DaoXin, technique mastery, and progression through four realms.',
        features: [
          {
            title: 'CULTIVATION & TECHNIQUES',
            desc: 'Record routines as cultivation and track technique mastery across four realms.',
          },
          {
            title: 'DAILY HWADU & REFLECTION',
            desc: 'Reflect on 24 classical Hwadu sayings and keep a 140-character daily reflection.',
          },
          {
            title: 'BREATHING RITUAL',
            desc: 'Follow four-second inhalation and six-second exhalation cues.',
          },
          {
            title: 'LOCAL-FIRST & BACKUP',
            desc: 'Encrypted local storage, JSON backup, optional Google Drive sync, and notifications.',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.daoxin,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.daoxin',
        otherSlug: 'gravity-time',
        otherName: 'ABILITY: Gravity & Time',
      },
      logospath: {
        slug: 'logospath',
        name: 'ABILITY: LogosPath',
        tagline: 'Read scriptures, walk the path of practice',
        desc: 'A companion for reading sacred texts and carrying reflection into daily practice. Coming soon.',
        lineage: 'SCRIPTURE / WISDOM LINEAGE',
        ref: 'ABILITY_03',
        accent: '#D2A85A',
        status: 'soon',
      },
    },
  },
  ja: {
    catalogEntries: [
      {
        key: 'ability',
        kind: 'series',
        name: 'ABILITY',
        tagline: 'あらゆる習練のための道具',
        desc: 'SF集中タイマー Gravity & Time、道家修行ツール DaoXin、そして経典読解・実践アプリ LogosPath（公開予定）の製品シリーズ。',
        ref: 'PRODUCT_LINE',
        accent: '#7B6CFF',
        status: 'live',
        href: '/ja/landing/ability',
      },
      {
        key: 'memoflow',
        kind: 'single',
        name: 'MemoFlow',
        tagline: '思考を記録し、実行し、整理するプランナー',
        desc: 'メモ、タスク、ノート、下書き、集中タイマー、カウンターを組み合わせるローカルファーストのプランナー。',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        href: '/ja/landing/memoflow',
      },
      {
        key: 'seedvault',
        kind: 'single',
        name: 'SeedVault',
        tagline: 'オフライン暗号化保管庫',
        desc: 'シードフレーズや秘密鍵のための有料 Android 保管庫。Argon2id + AES-256-GCM、生体認証、自動ロック、QR バックアップを搭載。',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        href: '/ja/landing/seedvault',
      },
    ],
    standaloneProducts: {
      memoflow: {
        slug: 'memoflow',
        name: 'MemoFlow: Simple Draft & Notes',
        tagline: '思考を記録し、実行し、整理するプランナー',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/memo/',
        version: '2.0.8',
        webUrl: 'https://archive.ryuislabs.com/memo/',
        intro:
          '素早く記録し、実行して整理するブロック型プランナーです。IndexedDB にデータを保存し、必要に応じてユーザー主導で Google Drive に同期できます。',
        features: [
          {
            title: 'SIX WORKFLOW BLOCKS',
            desc: 'メモ、タスク、ノート、下書き、集中タイマー、カウンターを自由に配置できます。',
          },
          {
            title: 'LOCAL-FIRST STORAGE',
            desc: 'IndexedDB を基盤に、自動期限切れ、取り消し、30日間のごみ箱を備えます。',
          },
          {
            title: 'SMART SYNC & SNAPSHOTS',
            desc: 'Google Drive のブロック単位同期、変更プレビュー、5つのローカル復元スナップショット。',
          },
          {
            title: 'FLEXIBLE EXPORT',
            desc: 'HTML、Markdown、JSON へ書き出して他のツールと連携できます。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.memoflow,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.memo',
      },
      seedvault: {
        slug: 'seedvault',
        name: 'SeedVault: Encrypted Vault',
        tagline: 'オフライン暗号化保管庫',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        projectUrl: 'https://archive.ryuislabs.com/work/seedvault/',
        version: '1.0.4',
        intro:
          'シードフレーズ、秘密鍵、機密テキストを管理する有料のオフライン Android 保管庫です。Argon2id 鍵導出と AES-256-GCM で端末内のデータを暗号化し、専用バックエンドは不要です。',
        features: [
          {
            title: 'CRYPTO-AGILE ENCRYPTION',
            desc: 'Argon2id 鍵導出、AES-256-GCM 認証付き暗号化、マスター鍵のローテーションと拡張可能なエンベロープ。',
          },
          {
            title: 'BIOMETRIC & SESSION LOCK',
            desc: 'Android 生体認証、時間経過による自動ロック、画面キャプチャ防止で端末内の保管庫を保護します。',
          },
          {
            title: 'LOCAL SECRET MANAGEMENT',
            desc: 'シードフレーズ、秘密鍵、機密テキストを一括管理し、項目ごとのパスワードを設定できます。',
          },
          {
            title: 'AIR-GAPPED QR BACKUP',
            desc: 'QR とファイルによるオフラインバックアップと復元前の検証を提供します。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.seedvault,
        playUrl: 'https://play.google.com/store/apps/details?id=com.ryuislabs.seedvault',
      },
    },
    abilityApps: {
      'gravity-time': {
        slug: 'gravity-time',
        name: 'ABILITY: Gravity & Time',
        tagline: '重力の力で時間を統制する',
        desc: 'クラシック、ポモドーロ、インターバル、ディープフォーカスの4モードと集中記録、コア成長を備えるタイマー。',
        lineage: 'WESTERN / SF LINEAGE',
        ref: 'ABILITY_01',
        accent: '#7B6CFF',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/ability-gravity/',
        intro:
          '時間を宇宙的な出来事として捉えるSF世界観の集中タイマーです。4モードで集中セッションを記録し、CoreTier の成長と統計データで自身の実践を振り返ります。',
        features: [
          {
            title: 'FOUR TEMPORAL MODES',
            desc: '用途に応じてクラシック、ポモドーロ、インターバル、ディープフォーカスを選択。',
          },
          {
            title: 'CORETIER PROGRESSION',
            desc: '集中の記録を重ね、コアの成長段階を進めます。',
          },
          {
            title: 'GRAVITY HEATMAP',
            desc: 'ヒートマップとタグ分析で集中時間や傾向を確認します。',
          },
          {
            title: 'BACKGROUND & SYNC',
            desc: 'バックグラウンド通知、通知を控える時間帯の設定、Google Drive 同期に対応。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS['gravity-time'],
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.timer',
        otherSlug: 'daoxin',
        otherName: 'ABILITY: DaoXin',
      },
      daoxin: {
        slug: 'daoxin',
        name: 'ABILITY: DaoXin',
        altName: '道心',
        tagline: '心を修練し、成長を刻む',
        desc: '日常習慣を功法の成長、話頭、振り返り、呼吸の儀式として形にするローカルファーストのアプリ。',
        lineage: 'EASTERN / CULTIVATION LINEAGE',
        ref: 'ABILITY_02',
        accent: '#3E8F6E',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/daoxin/',
        version: '2.2.0',
        webUrl: 'https://archive.ryuislabs.com/daoxin/',
        intro:
          '日常の習慣を修行と捉える、道家思想に着想を得たルーティン・マインドフルネスアプリです。地道な実践を道心、功法の熟練、4段階の成長へつなげます。',
        features: [
          {
            title: 'CULTIVATION & TECHNIQUES',
            desc: '日々の習慣を修行として記録し、功法の熟練と4段階の成長を確認。',
          },
          {
            title: 'DAILY HWADU & REFLECTION',
            desc: '24種の古典的な話頭と140文字の振り返りで日々の思考を整理します。',
          },
          {
            title: 'BREATHING RITUAL',
            desc: '4秒の吸気、6秒の呼気に合わせて呼吸を整えます。',
          },
          {
            title: 'LOCAL-FIRST & BACKUP',
            desc: '暗号化ローカルストレージ、JSON バックアップ、任意の Google Drive 同期と通知。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.daoxin,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.daoxin',
        otherSlug: 'gravity-time',
        otherName: 'ABILITY: Gravity & Time',
      },
      logospath: {
        slug: 'logospath',
        name: 'ABILITY: LogosPath',
        tagline: '経典を読み、実践の道を歩む',
        desc: '世界の経典を読み、日々の思索と実践をつなぐツールです。近日公開予定。',
        lineage: 'SCRIPTURE / WISDOM LINEAGE',
        ref: 'ABILITY_03',
        accent: '#D2A85A',
        status: 'soon',
      },
    },
  },
  'zh-TW': {
    catalogEntries: [
      {
        key: 'ability',
        kind: 'series',
        name: 'ABILITY',
        tagline: '淬煉各類專注與修煉的精準器具',
        desc: '涵蓋科幻專注計時器 Gravity & Time、道家修行工具 DaoXin，以及經典閱讀與修行 App LogosPath（即將公開）的產品系列。',
        ref: 'PRODUCT_LINE',
        accent: '#7B6CFF',
        status: 'live',
        href: '/zh-TW/landing/ability',
      },
      {
        key: 'memoflow',
        kind: 'single',
        name: 'MemoFlow',
        tagline: '記下思考，執行，然後清空',
        desc: '將備忘、待辦、筆記、草稿、專注計時器與計數器自由組合的本機優先規劃工具。',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        href: '/zh-TW/landing/memoflow',
      },
      {
        key: 'seedvault',
        kind: 'single',
        name: 'SeedVault',
        tagline: '離線加密保險庫',
        desc: '用於助記詞與私鑰的付費 Android 保險庫，支援 Argon2id + AES-256-GCM、生物辨識、自動鎖定與 QR 備份。',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        href: '/zh-TW/landing/seedvault',
      },
    ],
    standaloneProducts: {
      memoflow: {
        slug: 'memoflow',
        name: 'MemoFlow: Simple Draft & Notes',
        tagline: '記下思考，執行，然後清空',
        ref: 'STANDALONE_TOOL',
        accent: '#4FA8E0',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/memo/',
        version: '2.0.8',
        webUrl: 'https://archive.ryuislabs.com/memo/',
        intro:
          'MemoFlow 是為快速記錄、執行與清空而設計的區塊式規劃工具。資料儲存在 IndexedDB，並支援使用者自行選擇 Google Drive 同步。',
        features: [
          {
            title: 'SIX WORKFLOW BLOCKS',
            desc: '自由排列備忘、待辦、筆記、草稿、專注計時器及計數器。',
          },
          {
            title: 'LOCAL-FIRST STORAGE',
            desc: '採用 IndexedDB 儲存，支援自動到期、復原及30天垃圾桶。',
          },
          {
            title: 'SMART SYNC & SNAPSHOTS',
            desc: 'Google Drive 區塊級同步、變更預覽及5份本機回復快照。',
          },
          {
            title: 'FLEXIBLE EXPORT',
            desc: '可匯出 HTML、Markdown 或 JSON，連接其他工具。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.memoflow,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.memo',
      },
      seedvault: {
        slug: 'seedvault',
        name: 'SeedVault: Encrypted Vault',
        tagline: '離線加密保險庫',
        ref: 'STANDALONE_TOOL',
        accent: '#22D3C4',
        status: 'live',
        pricing: 'paid',
        projectUrl: 'https://archive.ryuislabs.com/work/seedvault/',
        version: '1.0.4',
        intro:
          '為助記詞、私鑰及敏感文字設計的付費離線 Android 保險庫。透過 Argon2id 金鑰衍生與 AES-256-GCM 在裝置內加密資料，不需要專用後端伺服器。',
        features: [
          {
            title: 'CRYPTO-AGILE ENCRYPTION',
            desc: 'Argon2id 金鑰衍生、AES-256-GCM 驗證式加密、主金鑰輪替及可擴充的加密封套。',
          },
          {
            title: 'BIOMETRIC & SESSION LOCK',
            desc: 'Android 生物辨識、逾時自動鎖定與螢幕擷取阻擋，保護裝置內的保險庫。',
          },
          {
            title: 'LOCAL SECRET MANAGEMENT',
            desc: '集中管理助記詞、私鑰與敏感文字，並設定個別項目密碼。',
          },
          {
            title: 'AIR-GAPPED QR BACKUP',
            desc: '支援透過 QR 與檔案離線備份，還原前可先驗證資料。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.seedvault,
        playUrl: 'https://play.google.com/store/apps/details?id=com.ryuislabs.seedvault',
      },
    },
    abilityApps: {
      'gravity-time': {
        slug: 'gravity-time',
        name: 'ABILITY: Gravity & Time',
        tagline: '以重力之能，掌控時間洪流',
        desc: '提供經典、番茄鐘、間歇與深度專注四種模式，以及專注記錄與核心成長系統。',
        lineage: 'WESTERN / SF LINEAGE',
        ref: 'ABILITY_01',
        accent: '#7B6CFF',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/ability-gravity/',
        intro:
          '以科幻世界觀詮釋時間的專注計時器。藉由四種模式記錄專注時段，提升 CoreTier 成長階段，並透過統計回顧專注模式。',
        features: [
          {
            title: 'FOUR TEMPORAL MODES',
            desc: '依工作需求選擇經典、番茄鐘、間歇或深度專注模式。',
          },
          {
            title: 'CORETIER PROGRESSION',
            desc: '累積專注紀錄，推進核心成長階段。',
          },
          {
            title: 'GRAVITY HEATMAP',
            desc: '以活動熱圖與標籤分析掌握專注時間與模式。',
          },
          {
            title: 'BACKGROUND & SYNC',
            desc: '支援背景計時通知、安靜時段設定以及 Google Drive 同步。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS['gravity-time'],
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.timer',
        otherSlug: 'daoxin',
        otherName: 'ABILITY: DaoXin',
      },
      daoxin: {
        slug: 'daoxin',
        name: 'ABILITY: DaoXin',
        altName: '道心',
        tagline: '修養身心，銘刻成長軌跡',
        desc: '融合道家修行哲學、日常習慣、功法成長、話頭、反思與呼吸儀式的本機優先 App。',
        lineage: 'EASTERN / CULTIVATION LINEAGE',
        ref: 'ABILITY_02',
        accent: '#3E8F6E',
        status: 'live',
        pricing: 'free',
        projectUrl: 'https://archive.ryuislabs.com/work/daoxin/',
        version: '2.2.0',
        webUrl: 'https://archive.ryuislabs.com/daoxin/',
        intro:
          '以道家思想為靈感的習慣與正念工具，將日常實踐視為修行。持續實踐能累積道心、功法熟練度，並推進四個成長境界。',
        features: [
          {
            title: 'CULTIVATION & TECHNIQUES',
            desc: '以修行方式記錄日常習慣，追蹤功法熟練度與四階段境界。',
          },
          {
            title: 'DAILY HWADU & REFLECTION',
            desc: '藉由24種古典話頭與140字反思整理每日思緒。',
          },
          {
            title: 'BREATHING RITUAL',
            desc: '循著4秒吸氣、6秒吐氣的提示調整呼吸。',
          },
          {
            title: 'LOCAL-FIRST & BACKUP',
            desc: '支援加密本機儲存、JSON 備份、選擇性 Google Drive 同步與通知。',
          },
        ],
        screenshots: PRODUCT_SCREENSHOTS.daoxin,
        playUrl: 'https://play.google.com/store/apps/details?id=com.yoonjongryu.daoxin',
        otherSlug: 'gravity-time',
        otherName: 'ABILITY: Gravity & Time',
      },
      logospath: {
        slug: 'logospath',
        name: 'ABILITY: LogosPath',
        tagline: '閱讀經典，踏上修行之路',
        desc: '陪伴閱讀世界經典，將思索與日常修行相連的工具，即將公開。',
        lineage: 'SCRIPTURE / WISDOM LINEAGE',
        ref: 'ABILITY_03',
        accent: '#D2A85A',
        status: 'soon',
      },
    },
  },
};

export function getProductsTranslation(locale: Locale): ProductsTranslationData {
  return PRODUCTS_TRANSLATIONS[locale] || PRODUCTS_TRANSLATIONS.ko;
}
