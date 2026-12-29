import { Locale, LOCALES } from './i18n';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ryuislabs.com';

export interface FaqItem {
  question: string;
  answer: string;
}

export const SEO_DATA: Record<
  Locale,
  {
    title: string;
    description: string;
    keywords: string[];
    faq: FaqItem[];
  }
> = {
  "ko": {
    "title": "RyuisLabs | 제품 · 오픈소스 · 시스템 엔지니어링",
    "description": "RyuisLabs는 일상을 위한 소프트웨어와 시스템 엔지니어링을 개발하는 독립 스튜디오입니다. SeedVault, MemoFlow, Gravity & Time, DaoXin, Brain, Asharyu를 만나보세요.",
    "keywords": [
      "RyuisLabs",
      "ISA",
      "Ryuis",
      "SeedVault",
      "MemoFlow",
      "Gravity & Time",
      "DaoXin",
      "Brain",
      "Asharyu Design System",
      "ISA Auth",
      "OnlyOne",
      "오픈소스",
      "로컬 퍼스트",
      "시스템 엔지니어링"
    ],
    "faq": [
      {
        "question": "RyuisLabs는 어떤 스튜디오인가요?",
        "answer": "2026년 설립된 독립 시스템 엔지니어링 스튜디오로, 일상용 앱과 오픈소스 개발 도구, 개인정보 보호 중심의 연구를 진행합니다."
      },
      {
        "question": "어떤 제품을 제공하나요?",
        "answer": "SeedVault는 암호화 금고, MemoFlow는 블록형 기록 도구, Gravity & Time은 집중 타이머, DaoXin은 습관과 수행 기록 앱입니다. LogosPath는 출시 준비 중입니다."
      },
      {
        "question": "ISA와 Ryuis는 무엇인가요?",
        "answer": "ISA는 개인과 개발자의 정체성을, Ryuis는 사업가와 혁신가의 정체성을 나타냅니다. 공개 프로젝트 페이지에서 각 정체성의 프로젝트를 확인할 수 있습니다."
      },
      {
        "question": "STATUS는 출시된 서비스인가요?",
        "answer": "STATUS는 현실의 노력과 과정을 상태창으로 시각화하는 개발 프리뷰입니다. 자가 기록과 기기 관측의 근거 수준을 구분하며, 실제 측정 정확도와 독립 검증은 평가 중입니다. 결제와 일반 공개는 아직 제공하지 않습니다."
      }
    ]
  },
  "en": {
    "title": "RyuisLabs | Products, Open Source & Systems Engineering",
    "description": "An independent systems engineering studio building thoughtful software and developer tools: SeedVault, MemoFlow, Gravity & Time, DaoXin, Brain and Asharyu.",
    "keywords": [
      "RyuisLabs",
      "ISA",
      "Ryuis",
      "SeedVault",
      "MemoFlow",
      "Gravity & Time",
      "DaoXin",
      "Brain",
      "Asharyu Design System",
      "ISA Auth",
      "OnlyOne",
      "open source",
      "local-first software",
      "systems engineering"
    ],
    "faq": [
      {
        "question": "What is RyuisLabs?",
        "answer": "An independent systems engineering studio founded in 2026, building everyday software, open-source developer tools and privacy-oriented research."
      },
      {
        "question": "What products does RyuisLabs offer?",
        "answer": "SeedVault is an encrypted vault, MemoFlow is a block-based planner, Gravity & Time is a focus timer, and DaoXin is a habit and cultivation tracker. LogosPath is in preparation for release."
      },
      {
        "question": "What are ISA and Ryuis?",
        "answer": "ISA represents the personal and developer identity; Ryuis represents the entrepreneur and innovator identity. Explore their respective projects in the public engineering collection."
      },
      {
        "question": "Is STATUS a released service?",
        "answer": "STATUS is a development preview visualizing real-world effort as evolving state estimates. Self-reported and device-observed evidence are distinguished; real-world accuracy and independent verification remain under evaluation. General availability and payments are not enabled."
      }
    ]
  },
  "ja": {
    "title": "RyuisLabs | 製品・オープンソース・システムエンジニアリング",
    "description": "SeedVault、MemoFlow、Gravity & Time、DaoXin、Brain、Asharyuなどの実用ソフトウェアと開発者向けツールを開発する独立スタジオ。",
    "keywords": [
      "RyuisLabs",
      "ISA",
      "Ryuis",
      "SeedVault",
      "MemoFlow",
      "Gravity & Time",
      "DaoXin",
      "Brain",
      "Asharyu Design System",
      "ISA Auth",
      "OnlyOne",
      "オープンソース",
      "ローカルファースト"
    ],
    "faq": [
      {
        "question": "RyuisLabsとは？",
        "answer": "2026年に設立された独立したシステムエンジニアリングスタジオです。日常向けソフトウェア、開発者向けオープンソース、プライバシーを重視する研究を行っています。"
      },
      {
        "question": "どのような製品がありますか？",
        "answer": "暗号化保管庫SeedVault、ブロック型プランナーMemoFlow、集中タイマーGravity & Time、習慣と修養の記録アプリDaoXinがあります。LogosPathはリリース準備中です。"
      },
      {
        "question": "ISAとRyuisとは？",
        "answer": "ISAは個人・開発者のアイデンティティ、Ryuisは起業家・革新者のアイデンティティです。公開プロジェクト一覧でそれぞれの成果をご覧いただけます。"
      },
      {
        "question": "STATUSは公開済みですか？",
        "answer": "STATUSは現実の努力と過程を変化する状態の推定値として可視化する開発プレビューです。自己申告と端末観測を区別し、実環境の測定精度と独立検証は評価中です。一般公開と決済はまだ提供していません。"
      }
    ]
  },
  "zh-TW": {
    "title": "RyuisLabs | 產品、開源與系統工程",
    "description": "獨立系統工程工作室，開發 SeedVault、MemoFlow、Gravity & Time、DaoXin、Brain、Asharyu 等實用軟體與開發工具。",
    "keywords": [
      "RyuisLabs",
      "ISA",
      "Ryuis",
      "SeedVault",
      "MemoFlow",
      "Gravity & Time",
      "DaoXin",
      "Brain",
      "Asharyu Design System",
      "ISA Auth",
      "OnlyOne",
      "開源",
      "本機優先"
    ],
    "faq": [
      {
        "question": "RyuisLabs 是什麼？",
        "answer": "成立於 2026 年的獨立系統工程工作室，開發日常軟體、開源開發工具與重視隱私的研究專案。"
      },
      {
        "question": "有哪些產品？",
        "answer": "SeedVault 是加密保管庫，MemoFlow 是區塊式規劃工具，Gravity & Time 是專注計時器，DaoXin 是習慣與修習記錄應用程式。LogosPath 正在準備發布。"
      },
      {
        "question": "ISA 與 Ryuis 有何不同？",
        "answer": "ISA 代表個人與開發者的身分，Ryuis 代表企業家與創新者的身分。公開工程專案頁面展示各自的成果。"
      },
      {
        "question": "STATUS 是否已公開？",
        "answer": "STATUS 是開發預覽，將現實努力與過程呈現為變化的狀態估計。區分自行申報與裝置觀測，實際測量準確度及獨立驗證仍在評估。尚未開放一般使用或付款。"
      }
    ]
  }
};

/**
 * Schema.org Organization 마크업 빌더
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'RyuisLabs',
    legalName: 'RyuisLabs',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: 'content@ryuislabs.com',
    foundingDate: '2026',
    founder: {
      '@type': 'Person',
      name: 'Ryuis',
      alternateName: 'ISA',
      jobTitle: 'Founder & Systems Engineer',
      url: 'https://archive.ryuislabs.com/',
      sameAs: [
        'https://github.com/yoonjonglyu',
        'https://play.google.com/store/apps/dev?id=7405269184068017564',
      ],
    },
    sameAs: [
      'https://archive.ryuislabs.com/',
      'https://play.google.com/store/apps/dev?id=7405269184068017564',
    ],
    description:
      'Independent systems engineering studio building everyday software, open-source developer tools and privacy-oriented research.',
    knowsAbout: [
      'On-Device AI Vision',
      'Zero-Knowledge Verification',
      'Pose Estimation',
      'Eye Tracking',
      'Cryptographic State Anchors',
      'Local-First Software',
      'Argon2id Cryptography',
      'AES-256-GCM',
    ],
  };
}

/**
 * Schema.org WebSite 마크업 빌더
 */
export function getWebsiteSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/${locale}`,
    name: 'RyuisLabs',
    description: SEO_DATA[locale].description,
    inLanguage: locale,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

/**
 * Schema.org FAQPage 마크업 빌더
 */
export function getFaqSchema(faqList: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Schema.org SoftwareApplication 마크업 빌더
 */
export function getSoftwareApplicationSchema(
  app: {
    name: string;
    description: string;
    operatingSystem?: string;
    applicationCategory?: string;
    playUrl?: string;
    pricing?: 'free' | 'paid';
    rating?: string;
    reviews?: string;
    features?: { title: string; desc: string }[];
  },
  url: string
) {
  const ratingValue = app.rating ? parseFloat(app.rating.replace(/[^\d.]/g, '')) : undefined;
  const reviewCount = app.reviews ? parseInt(app.reviews.replace(/[^\d]/g, ''), 10) : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.description,
    url,
    applicationCategory: app.applicationCategory || 'ProductivityApplication',
    operatingSystem: app.operatingSystem || 'Android',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    ...(app.pricing === 'free' && {
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    }),
    ...(app.playUrl && { downloadUrl: app.playUrl, installUrl: app.playUrl }),
    ...(ratingValue && reviewCount && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: ratingValue,
        bestRating: '5',
        worstRating: '1',
        ratingCount: reviewCount,
      },
    }),
    ...(app.features && {
      featureList: app.features.map((f) => `${f.title}: ${f.desc}`).join(', '),
    }),
  };
}

/**
 * Schema.org BreadcrumbList 빌더
 */
export function getBreadcrumbSchema(items: { name: string; url?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

/**
 * hreflang alternates 객체 생성 헬퍼
 */
export function getAlternateLanguages(pathWithoutLang: string) {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[loc] = `${SITE_URL}/${loc}${pathWithoutLang}`;
  }
  languages['x-default'] = `${SITE_URL}/ko${pathWithoutLang}`;
  return languages;
}
