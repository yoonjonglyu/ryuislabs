import { Locale } from '../i18n';

export interface UiTranslations {
  nav: {
    products: string;
    status: string;
    founder: string;
    contact: string;
    language: string;
  };
  hero: {
    terminalTitle: string;
    badge: string;
    ctaExplore: string;
    ctaInquire: string;
  };
  status: {
    badge: string;
    title: string;
    titleSub: string;
    desc: string;
  };
  founder: {
    badge: string;
    title: string;
    desc: string;
  };
  contact: {
    title: string;
    titleSub: string;
    desc: string;
  };
  footer: {
    allRightsReserved: string;
    statusTicker: string;
    backToHome: string;
  };
  landing: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    desc: string;
    appsTitle: string;
    engineeringTitle: string;
    engineeringDesc: string;
    viewProject: string;
    viewProjectSite: string;
    available: string;
    paidApp: string;
    viewSeries: string;
    viewStore: string;
    viewDetail: string;
    soonBadge: string;
    comingSoon: string;
  };
  abilityHub: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    desc: string;
    closedBeta: string;
    comingSoon: string;
    btnDetail: string;
    btnStore: string;
    btnSoon: string;
  };
  detail: {
    soonTag: string;
    installPlayStore: string;
    openWeb: string;
    projectArchive: string;
    faqPurpose: string;
    faqData: string;
    faqInstall: string;
    faqInstallAnswer: string;
    comingSoonNotice: string;
    backToProducts: string;
    backToSeries: string;
    screenshots: string;
    moreFromAbility: string;
    inspect: string;
  };
}

export const UI_TRANSLATIONS: Record<Locale, UiTranslations> = {
  ko: {
    nav: {
      products: 'PRODUCTS',
      status: 'STATUS',
      founder: 'FOUNDER',
      contact: 'CONTACT',
      language: '언어',
    },
    hero: {
      terminalTitle: 'TERMINAL // SYSTEM_INIT',
      badge: 'ESTABLISHED 2026 · SYSTEM ARCHITECTURE',
      ctaExplore: '플래그십 살펴보기 — RYUis : STATUS',
      ctaInquire: '비즈니스 문의',
    },
    status: {
      badge: 'RYUis : STATUS / 개발 중인 플래그십',
      title: '감시 없이 증명하는,',
      titleSub: '프라이버시 보존형 상태창',
      desc: '인생은 게임이다. 그 의미는 결과가 아닌 과정에 있다. AI가 인간의 일을 대신하는 시대에도, 스스로 배우고 단련하며 성장하는 과정의 가치는 사라지지 않습니다. STATUS는 현실에서 쌓아온 노력과 역량을 기록하고, 그것을 신뢰의 근거로 삼아 서로 배우고 가르치며 성장하는 세계를 지향합니다. 누구나 자신의 삶을 주도하고, 각자의 방식으로 성장할 수 있도록. 스탯은 고정된 점수가 아닌 행동과 시간에 따라 변하는 상태의 추정치입니다.',
    },
    founder: {
      badge: 'OPERATOR PROFILE',
      title: '혼자, 그러나 전부',
      desc: 'RyuisLabs는 아이디어 설계부터 구현까지 한 사람이 수행하는 1인 시스템입니다.',
    },
    contact: {
      title: '제도권 결합, 기술 협력,',
      titleSub: '사업 문의를 기다립니다.',
      desc: '공공·민간 프로젝트 협업, B2B 라이선스, 투자 및 멘토링 문의 모두 환영합니다.',
    },
    footer: {
      allRightsReserved: 'All rights reserved.',
      statusTicker: 'ALL SYSTEMS NOMINAL',
      backToHome: '← RyuisLabs 홈으로',
    },
    landing: {
      badge: 'PRODUCT SHOWCASE',
      titleLine1: '하나의 원리로,',
      titleLine2: '여러 형태의 도구를 만듭니다.',
      desc: 'RyuisLabs는 하나의 제품에 머무르지 않습니다. 몰입을 다루는 시리즈, 기록을 다루는 유틸리티, 비밀을 다루는 보안 도구 — 각자 다른 문제를 풀지만, 감성이 아닌 인과로 설계한다는 원칙은 동일합니다.',
      appsTitle: '출시 제품',
      engineeringTitle: '엔지니어링 프로젝트',
      engineeringDesc: '공개 연구·개발과 개발자 도구입니다. 출시된 소비자 앱과 구분합니다.',
      viewProject: '프로젝트 기록 →',
      viewProjectSite: '프로젝트 사이트 →',
      available: '출시됨',
      paidApp: '유료 앱',
      viewSeries: '시리즈 보기 →',
      viewStore: 'Play 스토어 →',
      viewDetail: '자세히 보기 →',
      soonBadge: '출시 임박',
      comingSoon: '곧 공개',
    },
    abilityHub: {
      badge: 'PRODUCT LINE / ABILITY',
      titleLine1: '모든 형태의 숙련을,',
      titleLine2: '도구로 번역합니다.',
      desc: '우주의 물리 법칙이든 도가의 수행이든 — 몰입이 향하는 방향은 다르지만 그 구조는 같습니다. ABILITY는 서로 다른 세계관 위에서, 같은 원리로 작동하는 숙련의 도구들을 만듭니다.',
      closedBeta: 'CLOSED BETA',
      comingSoon: '출시 예정',
      btnDetail: '자세히 보기 →',
      btnStore: 'Play 스토어',
      btnSoon: '준비 중',
    },
    detail: {
      soonTag: '출시 임박',
      openWeb: '웹 앱 열기',
      projectArchive: '프로젝트 기록',
      faqPurpose: '어떤 기능을 제공하는 앱인가요?',
      faqData: '데이터는 어떻게 보관되나요?',
      faqInstall: '어디서 설치할 수 있나요?',
      faqInstallAnswer: 'Google Play에서 설치할 수 있습니다. 가격과 제공 여부는 스토어에서 확인할 수 있습니다.',
      installPlayStore: 'Play 스토어에서 설치',
      comingSoonNotice: '곧 공개됩니다',
      backToProducts: '← 전체 제품으로 돌아가기',
      backToSeries: '← 시리즈로 돌아가기',
      screenshots: 'SCREENSHOTS',
      moreFromAbility: 'MORE FROM ABILITY',
      inspect: '살펴보기 →',
    },
  },
  en: {
    nav: {
      products: 'PRODUCTS',
      status: 'STATUS',
      founder: 'FOUNDER',
      contact: 'CONTACT',
      language: 'Language',
    },
    hero: {
      terminalTitle: 'TERMINAL // SYSTEM_INIT',
      badge: 'ESTABLISHED 2026 · SYSTEM ARCHITECTURE',
      ctaExplore: 'Explore Flagship — RYUis : STATUS',
      ctaInquire: 'Business Inquiry',
    },
    status: {
      badge: 'RYUis : STATUS / Flagship in development',
      title: 'Prove effort without surveillance,',
      titleSub: 'Privacy-Preserving Status HUD',
      desc: 'Life is a game. Its meaning lies in the process, not the outcome. Even in an age when AI carries out human work, the value of learning, training and growing for ourselves does not disappear. STATUS records real-world effort and skills, aiming for a world where that evidence builds trust and people learn from, teach and grow alongside one another. So everyone can lead their own life and grow in their own way. Stats are estimates of states that change with action and time, not fixed scores.',
    },
    founder: {
      badge: 'OPERATOR PROFILE',
      title: 'Solo, Yet Complete',
      desc: 'RyuisLabs is a single-operator engineering system executing end-to-end architecture from planning to realization.',
    },
    contact: {
      title: 'Institutional Integration, Technology Alliances,',
      titleSub: 'and Strategic Partnerships.',
      desc: 'Open to enterprise collaboration, B2B licensing, investments, and institutional partnerships.',
    },
    footer: {
      allRightsReserved: 'All rights reserved.',
      statusTicker: 'ALL SYSTEMS NOMINAL',
      backToHome: '← Back to RyuisLabs Home',
    },
    landing: {
      badge: 'PRODUCT SHOWCASE',
      titleLine1: 'From a Single Principle,',
      titleLine2: 'We Construct Diverse Instruments.',
      desc: 'RyuisLabs does not confine itself to a solitary product. From mastery series to friction-free utilities and encrypted vaults—each tackles distinct domains, yet all adhere to engineered causality.',
      appsTitle: 'Released products',
      engineeringTitle: 'Engineering projects',
      engineeringDesc: 'Public R&D and developer tools, distinct from released consumer apps.',
      viewProject: 'Project archive →',
      viewProjectSite: 'Project site →',
      available: 'Available',
      paidApp: 'Paid app',
      viewSeries: 'View Series →',
      viewStore: 'Google Play →',
      viewDetail: 'Learn More →',
      soonBadge: 'COMING SOON',
      comingSoon: 'Coming Soon',
    },
    abilityHub: {
      badge: 'PRODUCT LINE / ABILITY',
      titleLine1: 'Translating Every Form of Mastery',
      titleLine2: 'into Precise Instruments.',
      desc: 'Whether through astrophysical mechanics or Eastern cultivation—while paths of immersion diverge, their underlying architecture remains invariant. ABILITY builds tools across diverse cosmologies on unified principles.',
      closedBeta: 'CLOSED BETA',
      comingSoon: 'COMING SOON',
      btnDetail: 'Learn More →',
      btnStore: 'Google Play',
      btnSoon: 'In Development',
    },
    detail: {
      soonTag: 'COMING SOON',
      openWeb: 'Open web app',
      projectArchive: 'Project archive',
      faqPurpose: 'What does this app do?',
      faqData: 'How is user data stored?',
      faqInstall: 'Where can I install it?',
      faqInstallAnswer: 'The app is available on Google Play. Check the store for current pricing and availability.',
      installPlayStore: 'Install on Google Play',
      comingSoonNotice: 'Public release coming soon',
      backToProducts: '← Back to All Products',
      backToSeries: '← Back to ABILITY Series',
      screenshots: 'SCREENSHOTS',
      moreFromAbility: 'MORE FROM ABILITY',
      inspect: 'Explore →',
    },
  },
  ja: {
    nav: {
      products: 'PRODUCTS',
      status: 'STATUS',
      founder: 'FOUNDER',
      contact: 'CONTACT',
      language: '言語',
    },
    hero: {
      terminalTitle: 'TERMINAL // SYSTEM_INIT',
      badge: 'ESTABLISHED 2026 · SYSTEM ARCHITECTURE',
      ctaExplore: '旗艦プロジェクトを見る — RYUis : STATUS',
      ctaInquire: 'ビジネスお問い合わせ',
    },
    status: {
      badge: 'RYUis : STATUS / 開発中の旗艦プロジェクト',
      title: '監視を伴わずに証明する、',
      titleSub: 'プライバシー保護型ステータスHUD',
      desc: '人生はゲームである。その意味は結果ではなく、過程にある。AIが人間の仕事を担う時代でも、自ら学び、鍛え、成長する過程の価値は失われません。STATUSは現実で積み重ねた努力と能力を記録し、それを信頼の根拠として、互いに学び、教え、成長できる世界を目指します。誰もが自分の人生の主導権を持ち、それぞれの方法で成長できるように。ステータスは固定された点数ではなく、行動と時間で変化する状態の推定値です。',
    },
    founder: {
      badge: 'OPERATOR PROFILE',
      title: '独創、しかし完全',
      desc: 'RyuisLabsは、設計思想から実装・運用までを一人で完結させるシングルオペレーターシステムです。',
    },
    contact: {
      title: '制度的連携・技術協業・',
      titleSub: '事業連携のお問い合わせ',
      desc: '産学官プロジェクト連携、B2Bライセンス供与、投資やメンタリングのご相談を随時受け付けております。',
    },
    footer: {
      allRightsReserved: 'All rights reserved.',
      statusTicker: 'ALL SYSTEMS NOMINAL',
      backToHome: '← RyuisLabs ホームへ戻る',
    },
    landing: {
      badge: 'PRODUCT SHOWCASE',
      titleLine1: '一つの原理から、',
      titleLine2: '多様な形態のツールを創出する。',
      desc: 'RyuisLabsは単一の製品にとどまりません。没入を司るシリーズ、記録を司るユーティリティ、機密を守る暗号保管庫 — 挑む領域は異なれど、「感性ではなく因果で設計する」という原則は一貫しています。',
      appsTitle: '公開済み製品',
      engineeringTitle: 'エンジニアリングプロジェクト',
      engineeringDesc: '公開研究開発と開発者向けツールです。公開済みの一般向けアプリとは区別します。',
      viewProject: 'プロジェクト記録 →',
      viewProjectSite: 'プロジェクトサイト →',
      available: '公開中',
      paidApp: '有料アプリ',
      viewSeries: 'シリーズを見る →',
      viewStore: 'Playストア →',
      viewDetail: '詳細を見る →',
      soonBadge: '近日公開',
      comingSoon: 'まもなく公開',
    },
    abilityHub: {
      badge: 'PRODUCT LINE / ABILITY',
      titleLine1: 'あらゆる形態の習練を、',
      titleLine2: '道具へと翻訳する。',
      desc: '宇宙の物理法則であれ、道家の修行であれ — 没入が目指す方向は異なれど、その根底構造は同一です。ABILITYは異なる世界観の上で、同一の原理に従って作動する習練の道具を構築します。',
      closedBeta: 'CLOSED BETA',
      comingSoon: '公開予定',
      btnDetail: '詳細を見る →',
      btnStore: 'Playストア',
      btnSoon: '準備中',
    },
    detail: {
      soonTag: '近日公開',
      openWeb: 'Web アプリを開く',
      projectArchive: 'プロジェクト記録',
      faqPurpose: 'どのような機能を備えたアプリですか？',
      faqData: 'データはどのように保存されますか？',
      faqInstall: 'どこからインストールできますか？',
      faqInstallAnswer: 'Google Play からインストールできます。価格と提供状況はストアで確認してください。',
      installPlayStore: 'Playストアでインストール',
      comingSoonNotice: '近日一般公開予定',
      backToProducts: '← 全製品一覧へ戻る',
      backToSeries: '← シリーズ一覧へ戻る',
      screenshots: 'SCREENSHOTS',
      moreFromAbility: 'MORE FROM ABILITY',
      inspect: '確認する →',
    },
  },
  'zh-TW': {
    nav: {
      products: 'PRODUCTS',
      status: 'STATUS',
      founder: 'FOUNDER',
      contact: 'CONTACT',
      language: '語言',
    },
    hero: {
      terminalTitle: 'TERMINAL // SYSTEM_INIT',
      badge: 'ESTABLISHED 2026 · SYSTEM ARCHITECTURE',
      ctaExplore: '探索旗艦專案 — RYUis : STATUS',
      ctaInquire: '商務合作洽詢',
    },
    status: {
      badge: 'RYUis : STATUS / 開發中的旗艦專案',
      title: '不需監視，也能呈現努力，',
      titleSub: '隱私保護型狀態儀表板',
      desc: '人生是一場遊戲，其意義在於過程，而非結果。即使在 AI 能代替人類工作的時代，親自學習、鍛鍊與成長的過程仍有其價值。STATUS 記錄現實中累積的努力和能力，以此作為信任的基礎，期望打造彼此學習、教導並共同成長的世界。讓每個人都能主導自己的人生，以各自的方式成長。數值是隨行動與時間變化的狀態估計，而非固定分數。',
    },
    founder: {
      badge: 'OPERATOR PROFILE',
      title: '獨自操盤，縱覽全局',
      desc: 'RyuisLabs 乃是由單一工程師獨立貫穿從架構構想至系統落地的端到端獨立架構體系。',
    },
    contact: {
      title: '體系整合、技術結盟與',
      titleSub: '商務合作機會。',
      desc: '誠摯歡迎公私立專案協同、B2B 技術授權、商業投資及戰略合作諮詢。',
    },
    footer: {
      allRightsReserved: 'All rights reserved.',
      statusTicker: 'ALL SYSTEMS NOMINAL',
      backToHome: '← 返回 RyuisLabs 首頁',
    },
    landing: {
      badge: 'PRODUCT SHOWCASE',
      titleLine1: '源自單一法則，',
      titleLine2: '淬煉多元形態之數位器具。',
      desc: 'RyuisLabs 不拘泥於單一產品。從專注修煉系列、零摩擦筆記工具到高強度加密保險庫 — 雖應對不同問題領域，但「以因果替代感性設計」之核心原則始終如一。',
      appsTitle: '已推出的產品',
      engineeringTitle: '工程專案',
      engineeringDesc: '公開研發與開發者工具，與已推出的消費者應用程式分開呈現。',
      viewProject: '專案紀錄 →',
      viewProjectSite: '專案網站 →',
      available: '已推出',
      paidApp: '付費 App',
      viewSeries: '檢視系列 →',
      viewStore: '前往 Play 商店 →',
      viewDetail: '深入了解 →',
      soonBadge: '即將推出',
      comingSoon: '敬請期待',
    },
    abilityHub: {
      badge: 'PRODUCT LINE / ABILITY',
      titleLine1: '將一切形態的精進修煉，',
      titleLine2: '轉譯為精準器具。',
      desc: '無論是天體物理法則或道家精神修煉 — 沉浸的方向或許迥異，其底層結構卻全然相通。ABILITY 於相異的世界觀之上，以相同原則建構淬煉心智的實用器具。',
      closedBeta: 'CLOSED BETA',
      comingSoon: '即將公開',
      btnDetail: '深入了解 →',
      btnStore: '前往 Play 商店',
      btnSoon: '籌備中',
    },
    detail: {
      soonTag: '即將推出',
      openWeb: '開啟網頁 App',
      projectArchive: '專案紀錄',
      faqPurpose: '這款 App 提供哪些功能？',
      faqData: '資料如何儲存？',
      faqInstall: '在哪裡可以安裝這款 App？',
      faqInstallAnswer: '可於 Google Play 安裝。請至商店確認目前價格與提供狀態。',
      installPlayStore: '於 Google Play 安裝',
      comingSoonNotice: '即將正式推出',
      backToProducts: '← 返回全產品列表',
      backToSeries: '← 返回 ABILITY 系列',
      screenshots: 'SCREENSHOTS',
      moreFromAbility: 'MORE FROM ABILITY',
      inspect: '深入瀏覽 →',
    },
  },
};

export function getUiTranslations(locale: Locale): UiTranslations {
  return UI_TRANSLATIONS[locale] || UI_TRANSLATIONS.ko;
}
