import { Locale } from '../i18n';
import { CompanyInfo, StatusModule, TargetAudience, BusinessTier, FounderProfile } from '../company';

export interface CompanyTranslationData {
  companyInfo: CompanyInfo;
  bootLines: string[];
  statusModules: StatusModule[];
  targetAudience: TargetAudience[];
  businessTiers: BusinessTier[];
  founderProfile: FounderProfile;
}

export const COMPANY_TRANSLATIONS: Record<Locale, CompanyTranslationData> = {
  ko: {
    companyInfo: {
      name: 'RyuisLabs',
      legalName: 'RyuisLabs',
      email: 'content@ryuislabs.com',
      established: '2026',
      slogan: '모든 성취의 이면에는,\n치열한 과정이 존재합니다.',
      subcopy:
        'RyuisLabs는 감성이나 우연에 기대지 않고, 인과와 논리로 인간의 노력과 과정을 정밀하게 기록합니다. 결과가 아닌 과정을, 증명 가능한 데이터로.',
    },
    bootLines: [
      'INITIALIZING RYUISLABS...',
      'LOADING CAUSALITY ENGINE... [OK]',
      'VERIFYING TRUST LAYER... [OK]',
      'ALL SYSTEMS NOMINAL',
    ],
    statusModules: [
      {
        ref: 'MODULE_01 / FOCUS_VISION',
        title: '시선 추적 몰입 추정',
        description:
          '기기 안에서 시선과 얼굴 움직임을 분석해 몰입 시간의 단서를 기록합니다. 시선만으로 집중의 진실성이나 능력을 판단하지 않습니다.',
      },
      {
        ref: 'MODULE_02 / PHYSICAL_VISION',
        title: '관절 각도 동작 카운팅',
        description:
          'Pose Estimation으로 지원하는 운동의 관절 각도와 반복 동작을 분석합니다. 자세와 측정 환경에 따른 오차를 고려해 수행 기록을 보완합니다.',
      },
      {
        ref: 'MODULE_03 / EVIDENCE_LOG',
        title: '원본 없이, 근거만 보존',
        description:
          '원본 영상과 신체 특징점은 기기 안에서 처리합니다. 수치 요약과 기록의 출처를 남기고, 서명으로 기록 무결성을 확인하는 구조입니다.',
      },
    ],
    targetAudience: [
      {
        label: 'FOR_USER',
        role: '수행 주체 — 학습·자기계발·운동',
        description:
          '매일의 학습과 운동, 습관을 기록하고 자신의 변화와 성장 흐름을 확인합니다. 단순한 점수 경쟁보다 쌓아온 과정이 중요합니다.',
      },
      {
        label: 'FOR_THIRD_PARTY',
        role: '신뢰 주체 — 학부모·코치·교육 및 운동 시설',
        description:
          '사용자가 동의한 기록과 근거 수준을 공유하여 실시간 영상 감시 없이 수행 과정을 이해할 수 있는 방식을 지향합니다.',
      },
    ],
    businessTiers: [
      {
        tag: 'B2C',
        title: '개인 성장 도구',
        description:
          '기본 상태창과 기록 기능을 바탕으로 고급 관측·분석 구독을 검토합니다. 돈으로 스탯을 살 수 없다는 원칙을 유지합니다.',
      },
      {
        tag: 'B2B2C',
        title: '제3자 수행 리포트',
        description:
          '사용자 동의를 바탕으로 원본 영상이 아닌 기록 요약과 근거 수준을 공유하는 모델을 검토합니다.',
      },
      {
        tag: 'B2B',
        title: 'SDK / API 라이선스',
        description:
          '교육 및 피트니스 서비스가 상태 엔진과 관측 기술을 활용할 수 있는 연동 모델을 연구합니다.',
      },
    ],
    founderProfile: {
      role: 'FOUNDER / ENGINEER',
      location: 'SEOUL, KR',
      name: 'ryuis',
      bio: '웹 소프트웨어 개발자 출신으로, AI 하네스 엔지니어링을 활용해 기획부터 구현까지 단독으로 처리합니다. 명상, 철학, 심리학, 경제학을 오래 파온 개인적 탐구가 제품의 사고 방식에 그대로 스며 있고, 현재는 법공부를 병행하며 제도권 결합에 필요한 소양을 쌓고 있습니다.',
      systems: [
        {
          name: 'PORTFOLIO / ISA_ARCHIVE',
          desc: '전체 프로젝트 아카이브 — 지금까지의 실행 기록',
          url: 'https://archive.ryuislabs.com/',
        },
        {
          name: 'ABILITY_SERIES',
          desc: '모든 형태의 숙련을 다루는 Android 앱 포트폴리오',
          url: 'https://play.google.com/store/apps/dev?id=7405269184068017564',
        },
        {
          name: 'BRAIN / AGENT_HARNESS',
          desc: '로컬 퍼스트 AI 에이전트 하네스 — 초기 연구·개발',
          url: 'https://archive.ryuislabs.com/work/brain/',
        },
        {
          name: 'RYUIS_GAMECORE',
          desc: '결정론적 헤드리스 게임 코어 — v1.2.0',
          url: 'https://archive.ryuislabs.com/archive/package/ryuis-gamecore/',
        },
        {
          name: 'ASHARYU_DESIGN_SYSTEM',
          desc: '음양오행 철학을 UI/UX 토큰과 인터랙션으로 번역하는 디자인 시스템',
          url: 'https://asharyu-design-docs.vercel.app/',
        },
      ],
    },
  },
  en: {
    companyInfo: {
      name: 'RyuisLabs',
      legalName: 'RyuisLabs',
      email: 'content@ryuislabs.com',
      established: '2026',
      slogan: 'Behind every achievement,\nthere lies a rigorous process.',
      subcopy:
        'RyuisLabs does not rely on sentiment or chance. Through engineered causality and logic, we record human effort and process with precision—turning process into verifiable data.',
    },
    bootLines: [
      'INITIALIZING RYUISLABS...',
      'LOADING CAUSALITY ENGINE... [OK]',
      'VERIFYING TRUST LAYER... [OK]',
      'ALL SYSTEMS NOMINAL',
    ],
    statusModules: [
      {
        ref: 'MODULE_01 / FOCUS_VISION',
        title: 'Gaze Tracking Focus Estimation',
        description:
          'Analyze gaze and facial movements on-device to record cues associated with focus time. Gaze alone cannot establish actual concentration or ability.',
      },
      {
        ref: 'MODULE_02 / PHYSICAL_VISION',
        title: 'Kinematic Repetition Counting',
        description:
          'Pose estimation analyzes joint angles and completed movements for supported exercises. Practice records account for limitations in posture and capture conditions.',
      },
      {
        ref: 'MODULE_03 / EVIDENCE_LOG',
        title: 'Preserve Evidence, Not Raw Footage',
        description:
          'Raw video and body landmarks are processed on-device. Numeric summaries and evidence origins are retained; signatures verify the integrity of the record.',
      },
    ],
    targetAudience: [
      {
        label: 'FOR_USER',
        role: 'For individuals — Learning, self-development & training',
        description:
          'Record daily study, exercise and habits to see patterns of change. The process you build matters more than a score.',
      },
      {
        label: 'FOR_THIRD_PARTY',
        role: 'For trusted partners — Parents, coaches & facilities',
        description:
          'Explore consent-based sharing of records and their evidence levels to understand practice without live video surveillance.',
      },
    ],
    businessTiers: [
      {
        tag: 'B2C',
        title: 'Personal growth tools',
        description:
          'Explore subscriptions for advanced observation and analysis alongside the core status and logging experience. Money cannot buy stats.',
      },
      {
        tag: 'B2B2C',
        title: 'Third-party practice reports',
        description:
          'Explore consent-based sharing of record summaries and evidence levels, without raw footage.',
      },
      {
        tag: 'B2B',
        title: 'SDK / API licensing',
        description:
          'Research integration models for education and fitness services using the state engine and observation capabilities.',
      },
    ],
    founderProfile: {
      role: 'FOUNDER / ENGINEER',
      location: 'SEOUL, KR',
      name: 'ryuis',
      bio: 'Web software engineer who leverages AI harness engineering to independently drive product architecture from conceptual design to full production. Longstanding inquiries into meditation, philosophy, psychology, and economics deeply inform the core logic, complemented by ongoing legal studies bridging software with institutional frameworks.',
      systems: [
        {
          name: 'PORTFOLIO / ISA_ARCHIVE',
          desc: 'Comprehensive project archive — Execution log to date',
          url: 'https://archive.ryuislabs.com/',
        },
        {
          name: 'ABILITY_SERIES',
          desc: 'Android application portfolio covering all forms of mastery',
          url: 'https://play.google.com/store/apps/dev?id=7405269184068017564',
        },
        {
          name: 'BRAIN / AGENT_HARNESS',
          desc: 'Local-first AI agent harness — R&D / open source',
          url: 'https://archive.ryuislabs.com/work/brain/',
        },
        {
          name: 'RYUIS_GAMECORE',
          desc: 'Deterministic headless game core — v1.2.0',
          url: 'https://archive.ryuislabs.com/archive/package/ryuis-gamecore/',
        },
        {
          name: 'ASHARYU_DESIGN_SYSTEM',
          desc: 'Design system translating Yin-Yang and Five Elements philosophy into UI/UX tokens',
          url: 'https://asharyu-design-docs.vercel.app/',
        },
      ],
    },
  },
  ja: {
    companyInfo: {
      name: 'RyuisLabs',
      legalName: 'RyuisLabs',
      email: 'content@ryuislabs.com',
      established: '2026',
      slogan: 'すべての成果の裏には、\n熾烈なプロセスが存在します。',
      subcopy:
        'RyuisLabsは感傷や偶然に頼らず、因果と論理によって人間の努力とプロセスを精密に記録します。結果ではなくプロセスを、検証可能な客観データへ。',
    },
    bootLines: [
      'INITIALIZING RYUISLABS...',
      'LOADING CAUSALITY ENGINE... [OK]',
      'VERIFYING TRUST LAYER... [OK]',
      'ALL SYSTEMS NOMINAL',
    ],
    statusModules: [
      {
        ref: 'MODULE_01 / FOCUS_VISION',
        title: '視線追跡による集中の推定',
        description:
          '端末内で視線や顔の動きを解析し、集中時間の手がかりを記録します。視線だけで実際の集中や能力を判断することはできません。',
      },
      {
        ref: 'MODULE_02 / PHYSICAL_VISION',
        title: '関節角度による動作カウント',
        description:
          'ポーズ推定で対応する運動の関節角度と反復動作を解析します。姿勢や撮影環境による誤差を考慮して実践記録を補います。',
      },
      {
        ref: 'MODULE_03 / EVIDENCE_LOG',
        title: '元映像ではなく、証拠を保存',
        description:
          '元映像と身体の特徴点は端末内で処理します。数値の要約と記録の出所を残し、署名によって記録の完全性を確認する設計です。',
      },
    ],
    targetAudience: [
      {
        label: 'FOR_USER',
        role: '実践主体 — 学習・自己研鑽・トレーニング',
        description:
          '日々の学習、運動、習慣を記録し、自分の変化と成長を確認します。点数の競争よりも、積み重ねた過程を重視します。',
      },
      {
        label: 'FOR_THIRD_PARTY',
        role: '信頼主体 — 保護者・コーチ・教育及び運動施設',
        description:
          '本人の同意に基づき記録と証拠レベルを共有し、リアルタイムの映像監視なしで実践の過程を理解できる方法を目指します。',
      },
    ],
    businessTiers: [
      {
        tag: 'B2C',
        title: '個人の成長を支えるツール',
        description:
          '基本のステータスと記録機能に加え、高度な観測・分析のサブスクリプションを検討します。お金でステータスを購入できない原則を維持します。',
      },
      {
        tag: 'B2B2C',
        title: '第三者向け実践レポート',
        description:
          '本人の同意に基づき、元映像ではなく記録の要約と証拠レベルを共有するモデルを検討します。',
      },
      {
        tag: 'B2B',
        title: 'SDK / API ライセンス',
        description:
          '教育・フィットネスサービスで状態エンジンと観測技術を利用できる連携モデルを研究します。',
      },
    ],
    founderProfile: {
      role: 'FOUNDER / ENGINEER',
      location: 'SEOUL, KR',
      name: 'ryuis',
      bio: 'Webソフトウェアエンジニア出身。AIハーネスエンジニアリングを活用し、企画・設計から実装・運用までを単独で遂行。瞑想、哲学、心理学、経済学への長年の探求が製品思想の基盤となっており、現在は法学研究も並行して制度的連携に必要な素養を培っています。',
      systems: [
        {
          name: 'PORTFOLIO / ISA_ARCHIVE',
          desc: '全プロジェクトアーカイブ — これまでの実行記録',
          url: 'https://archive.ryuislabs.com/',
        },
        {
          name: 'ABILITY_SERIES',
          desc: 'あらゆる形態の習練を扱うAndroidアプリポートフォリオ',
          url: 'https://play.google.com/store/apps/dev?id=7405269184068017564',
        },
        {
          name: 'BRAIN / AGENT_HARNESS',
          desc: 'ローカルファースト AI エージェントハーネス — 研究・開発',
          url: 'https://archive.ryuislabs.com/work/brain/',
        },
        {
          name: 'RYUIS_GAMECORE',
          desc: '決定論的ヘッドレスゲームコア — v1.2.0',
          url: 'https://archive.ryuislabs.com/archive/package/ryuis-gamecore/',
        },
        {
          name: 'ASHARYU_DESIGN_SYSTEM',
          desc: '陰陽五行思想をUI/UXトークンとインタラクションへ翻訳するデザインシステム',
          url: 'https://asharyu-design-docs.vercel.app/',
        },
      ],
    },
  },
  'zh-TW': {
    companyInfo: {
      name: 'RyuisLabs',
      legalName: 'RyuisLabs',
      email: 'content@ryuislabs.com',
      established: '2026',
      slogan: '每項卓越成就的背後，\n皆存在嚴謹而熾熱的歷程。',
      subcopy:
        'RyuisLabs 不仰賴感性與僥倖，以嚴謹因果與邏輯，精準記錄人類的努力與歷程。將過程轉化為可驗證的客觀數據。',
    },
    bootLines: [
      'INITIALIZING RYUISLABS...',
      'LOADING CAUSALITY ENGINE... [OK]',
      'VERIFYING TRUST LAYER... [OK]',
      'ALL SYSTEMS NOMINAL',
    ],
    statusModules: [
      {
        ref: 'MODULE_01 / FOCUS_VISION',
        title: '視線追蹤專注估計',
        description:
          '在裝置內分析視線與臉部動作，記錄與專注時間相關的線索。視線本身無法證明實際專注程度或能力。',
      },
      {
        ref: 'MODULE_02 / PHYSICAL_VISION',
        title: '關節角度動作計數',
        description:
          '運用姿態估計分析支援運動的關節角度及完成的反覆動作，考量姿勢與拍攝環境的限制，輔助練習紀錄。',
      },
      {
        ref: 'MODULE_03 / EVIDENCE_LOG',
        title: '保留證據，而非原始影像',
        description:
          '原始影像與身體特徵點在裝置內處理，保留數值摘要及紀錄來源，透過數位簽章確認紀錄完整性。',
      },
    ],
    targetAudience: [
      {
        label: 'FOR_USER',
        role: '實踐主體 — 學習、自我成長與運動',
        description:
          '記錄每日學習、運動與習慣，觀察自己的變化與成長。比起分數競爭，更重視累積的過程。',
      },
      {
        label: 'FOR_THIRD_PARTY',
        role: '信任主體 — 家長、教練、教育及運動設施',
        description:
          '在使用者同意下分享紀錄及證據等級，探索不需即時影像監控也能理解實踐過程的方式。',
      },
    ],
    businessTiers: [
      {
        tag: 'B2C',
        title: '個人成長工具',
        description:
          '在基本狀態儀表板與紀錄功能之外，研議進階觀測及分析訂閱。維持金錢無法購買狀態數值的原則。',
      },
      {
        tag: 'B2B2C',
        title: '第三方實踐報告',
        description:
          '在本人同意下，研議分享紀錄摘要及證據等級，而非原始影像的模式。',
      },
      {
        tag: 'B2B',
        title: 'SDK / API 授權整合',
        description:
          '研究教育與健身服務如何整合狀態引擎及觀測技術的模式。',
      },
    ],
    founderProfile: {
      role: 'FOUNDER / ENGINEER',
      location: 'SEOUL, KR',
      name: 'ryuis',
      bio: '資深 Web 軟體工程師背景，擅長運用 AI Harness 工程技術獨立貫穿從架構規劃至系統落地。長期對冥想、哲學、心理學與經濟學的思索已深度內化為產品思維，現正進修法律，為科技結合制度化體系奠定堅實基礎。',
      systems: [
        {
          name: 'PORTFOLIO / ISA_ARCHIVE',
          desc: '完整專案成果庫 — 迄今為止的系統實現紀錄',
          url: 'https://archive.ryuislabs.com/',
        },
        {
          name: 'ABILITY_SERIES',
          desc: '涵蓋多元心智與專注訓練的 Android 應用系列',
          url: 'https://play.google.com/store/apps/dev?id=7405269184068017564',
        },
        {
          name: 'BRAIN / AGENT_HARNESS',
          desc: '本機優先 AI 代理程式執行框架 — 研究與開發',
          url: 'https://archive.ryuislabs.com/work/brain/',
        },
        {
          name: 'RYUIS_GAMECORE',
          desc: '確定性無頭遊戲核心 — v1.2.0',
          url: 'https://archive.ryuislabs.com/archive/package/ryuis-gamecore/',
        },
        {
          name: 'ASHARYU_DESIGN_SYSTEM',
          desc: '將陰陽五行哲學轉化為 UI/UX Token 與互動邏輯之設計系統',
          url: 'https://asharyu-design-docs.vercel.app/',
        },
      ],
    },
  },
};

export function getCompanyTranslation(locale: Locale): CompanyTranslationData {
  return COMPANY_TRANSLATIONS[locale] || COMPANY_TRANSLATIONS.ko;
}
