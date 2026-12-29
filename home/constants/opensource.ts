import type { Locale } from './i18n';
export type DeveloperIdentity = 'ISA' | 'Ryuis';
export interface OpenProject {
 key:string;name:string;identity:DeveloperIdentity;category:string;release:string;license:string;repo:string;npm?:string;install?:string;example?:string;docs?:string;demo?:string;archive?:string;chronicle?:string;extra?:string;tags:string[];feature?:boolean;concept?:boolean;accent:string;
}
interface OpenCopy {
 nav:string;eyebrow:string;title:string;intro:string;featureTitle:string;featureDesc:string;libTitle:string;libDesc:string;conceptTitle:string;conceptDesc:string;install:string;copy:string;copied:string;copyFailed:string;source:string;docs:string;chronicle:string;demo:string;archive:string;npm:string;storybook:string;quick:string;sourceNote:string;brainNote:string;authNote:string;support:string;supportDesc:string;sponsor:string;back:string;status:string;design:string;stages:string[];info:string;openAll:string;projectCount:string;releasedCount:string;researchCount:string;swipeNote:string;identityIntro:string;ryuisTitle:string;ryuisDesc:string;isaTitle:string;isaDesc:string;researchBrand:string;onlyOneRelation:string;items:Record<string,[string,string]>;
}
export const OPEN_PROJECTS: OpenProject[] = [
  {
    "key": "brain",
    "name": "Brain",
    "category": "AGENT RUNTIME",
    "release": "2.1.1",
    "license": "GPL-3.0-or-later (npm)",
    "repo": "brain",
    "npm": "ryuis-brain",
    "install": "npm install -g ryuis-brain@2.1.1",
    "example": "brain init\nbrain doctor\nbrain",
    "docs": "https://archive.ryuislabs.com/brain/",
    "chronicle": "https://docs.google.com/document/d/1wH_1kSzZsLJmFrszp4RmrccIWiiH4p_7/edit",
    "archive": "https://archive.ryuislabs.com/work/brain/",
    "tags": [
      "TypeScript",
      "Node.js",
      "MCP",
      "HITL"
    ],
    "feature": true,
    "accent": "#72a9ff",
    "identity": "Ryuis"
  },
  {
    "key": "asharyu",
    "name": "Asharyu Design System",
    "category": "DESIGN SYSTEM",
    "release": "Token 2.1.3 · React / Web 1.1.0",
    "license": "Apache-2.0",
    "repo": "asharyu-design-public",
    "npm": "asharyu-design-react",
    "install": "npm install asharyu-design-token@2.1.3 asharyu-design-web@1.1.0 asharyu-design-react@1.1.0",
    "example": "import 'asharyu-design-token/index.css';\nimport 'asharyu-design-react/styles.css';\nimport { Button } from 'asharyu-design-react';\n\n<Button>Explore</Button>",
    "docs": "https://docs.ryuislabs.com/",
    "demo": "https://docs.ryuislabs.com/blocks/",
    "extra": "https://docs.ryuislabs.com/storybook/",
    "tags": [
      "Design tokens",
      "React",
      "Web",
      "Apache-2.0"
    ],
    "feature": true,
    "accent": "#95dac5",
    "identity": "Ryuis"
  },
  {
    "key": "gamecore",
    "name": "ryuis-gamecore",
    "category": "SIMULATION / ECS",
    "release": "1.2.0",
    "license": "Apache-2.0",
    "repo": "gamecore",
    "npm": "ryuis-gamecore",
    "install": "npm install ryuis-gamecore@1.2.0",
    "example": "import { GameWorldManager } from 'ryuis-gamecore';\n\nconst game = new GameWorldManager({ seed: 'demo' });\ngame.world.blackboard.set('stage', 1);",
    "tags": [
      "TypeScript",
      "ECS",
      "Rollback"
    ],
    "accent": "#b6a5ff",
    "identity": "Ryuis"
  },
  {
    "key": "auth",
    "name": "ISA Auth",
    "category": "AUTHENTICATION",
    "release": "0.2.3 · core 0.0.1",
    "license": "MIT",
    "repo": "isa-auth",
    "npm": "isa-auth",
    "install": "npm install isa-auth@0.2.3",
    "example": "import { IsaAuth } from 'isa-auth';\n\nconst auth = new IsaAuth({\n  storage: 'memory',\n  providers: { google: {\n    clientId: 'YOUR_CLIENT_ID',\n    callbackUrl: 'https://example.com/callback'\n  }}\n});",
    "demo": "https://yoonjonglyu.github.io/isa-auth/",
    "tags": [
      "OAuth",
      "Passkeys",
      "TypeScript"
    ],
    "accent": "#8ad9c4",
    "identity": "ISA"
  },
  {
    "key": "util",
    "name": "isa-util",
    "category": "UTILITY LIBRARY",
    "release": "1.1.1",
    "license": "MIT",
    "repo": "util-helper",
    "npm": "isa-util",
    "install": "npm install isa-util@1.1.1",
    "example": "import { chunk, unique } from 'isa-util/array';\n\nunique([1, 1, 2]); // [1, 2]\nchunk([1, 2, 3, 4], 2);",
    "tags": [
      "TypeScript",
      "Tree-shaking",
      "Zero dependencies"
    ],
    "accent": "#e7c18a",
    "identity": "ISA"
  },
  {
    "key": "swipe",
    "name": "Custom Swipe",
    "category": "GESTURE / UI",
    "release": "React 1.3.0 · Vue 1.1.0 · Svelte 0.1.0",
    "license": "MIT (repository)",
    "repo": "custom-swipe",
    "npm": "react-custom-swipe",
    "install": "npm install react-custom-swipe@1.3.0",
    "example": "import ReactSwipe from 'react-custom-swipe';\n\n<ReactSwipe\n  item={[<div key=\"1\">One</div>, <div key=\"2\">Two</div>]}\n  config={{ direction: 'row', isCarousel: true }}\n/>",
    "demo": "https://yoonjonglyu.github.io/custom-swipe/",
    "tags": [
      "React",
      "Vue",
      "Svelte",
      "Web Components"
    ],
    "accent": "#e19acb",
    "identity": "ISA"
  },
  {
    "key": "tomato",
    "name": "React TomatoTalk",
    "category": "CHAT UI",
    "release": "2.0.0",
    "license": "MIT",
    "repo": "react-tomato-talk",
    "npm": "react-tomato-talk",
    "install": "npm install react-tomato-talk@2.0.0 socket.io-client",
    "example": "import { TomatoTalk } from 'react-tomato-talk';\nimport 'react-tomato-talk/styles/tomato.css';\n\n<TomatoTalk url=\"mock\" mode=\"all\" />",
    "demo": "https://yoonjonglyu.github.io/react-tomato-talk/",
    "tags": [
      "React",
      "Socket.IO",
      "Chat UI"
    ],
    "accent": "#ff9a94",
    "identity": "ISA"
  },
  {
    "key": "onlyone",
    "name": "OnlyOne",
    "category": "DESIGN PROPOSAL",
    "release": "Design stage",
    "license": "Apache-2.0",
    "repo": "onlyone",
    "tags": [
      "OIDC / OAuth",
      "Identity",
      "Architecture"
    ],
    "concept": true,
    "accent": "#b0bfd3",
    "identity": "ISA"
  }
];
export const OPEN_COPY:Record<Locale,OpenCopy> = {
  "ko": {
    "nav": "오픈소스",
    "eyebrow": "ENGINEERING / OPEN SOURCE",
    "title": "기반을 열고, 함께 만듭니다.",
    "intro": "RyuisLabs를 구성하는 공개 기술들. 실제 데모를 체험하고 소스를 확인한 뒤 내 프로젝트에 맞는 기능만 가져다 쓰세요.",
    "featureTitle": "핵심 기술",
    "featureDesc": "AI 에이전트 실행 기반과 디자인 시스템, 두 가지 핵심 프로젝트.",
    "libTitle": "독립 라이브러리",
    "libDesc": "실제 개발에서 필요한 기능을 독립적으로 설치할 수 있습니다.",
    "conceptTitle": "설계와 연구",
    "conceptDesc": "공개 설계 문서 단계이며 출시된 서비스가 아닙니다.",
    "install": "프로젝트에 설치",
    "copy": "복사",
    "copied": "복사됨",
    "copyFailed": "명령어를 선택해 복사하세요",
    "source": "소스",
    "docs": "공식 문서",
    "chronicle": "개발 연대기",
    "demo": "실제 데모",
    "archive": "프로젝트 사이트",
    "npm": "npm",
    "storybook": "Storybook",
    "quick": "빠른 시작",
    "sourceNote": "npm 공개 버전 기준입니다. 소재 테마 미리보기는 현재 배포된 토큰 패키지와 다를 수 있으며 무료 레지스트리의 Web/React 1.0.1 설치 계약은 유지됩니다. PRO는 공개 준비 중이며 유료 소스와 결제는 제공하지 않습니다.",
    "brainNote": "아키텍처를 설명하는 도식입니다. 실제 에이전트 실행 화면은 아니며 런타임과 모델 설정은 공식 문서를 참고하세요.",
    "authNote": "예시의 클라이언트 ID는 자리표시자입니다. 실제 OAuth 공급자와 콜백 URL은 직접 설정하세요.",
    "support": "오픈소스 개발을 응원하세요",
    "supportDesc": "도구가 시간을 아껴줬다면 개발이 지속될 수 있도록 응원해 주세요. 후원은 선택입니다.",
    "sponsor": "GitHub Sponsors",
    "back": "제품으로 돌아가기",
    "status": "공개 패키지",
    "design": "설계 문서",
    "stages": [
      "요청",
      "하네스",
      "도구",
      "실행 기록"
    ],
    "info": "프로젝트 정보",
    "openAll": "오픈소스 전시 보기",
    "projectCount": "공개 프로젝트",
    "releasedCount": "배포 프로젝트",
    "researchCount": "설계 제안",
    "swipeNote": "Vue·Svelte·Vanilla Web 패키지도 공개 저장소에서 확인할 수 있습니다.",
    "items": {
      "brain": [
        "모델·도구·승인을 연결하는 실행 기반.",
        "CLI와 웹 콕핏, 모델 라우팅, 체크포인트 실행 및 사용자 승인 경계를 제공하는 로컬 퍼스트 TypeScript 하네스입니다. npm 2.1.1 공개, 모노레포 개발 진행 중."
      ],
      "asharyu": [
        "한국적 소재 미학을 재사용 가능한 UI로.",
        "디자인 토큰과 React·경량 Web 컴포넌트가 색, 서체, 여백을 하나의 설계 체계로 연결합니다. 공개 무료 블록과 Storybook을 먼저 체험하세요."
      ],
      "gamecore": [
        "렌더러에 의존하지 않는 결정론적 시뮬레이션.",
        "고정 타임스텝, 상태 동기화·롤백, 직렬화를 제공하는 TypeScript ECS입니다."
      ],
      "auth": [
        "인증을 매번 새로 구축할 필요 없이.",
        "여러 인증 공급자와 패스키 연동을 돕는 어댑터, 명시적인 설정과 공개 플레이그라운드를 제공합니다."
      ],
      "util": [
        "작고 명확한 타입 기반 유틸리티.",
        "배열·객체·비동기·DOM·검증 도구를 모듈로 구성하고 필요한 기능만 가져다 쓸 수 있습니다."
      ],
      "swipe": [
        "프레임워크를 넘나드는 스와이프.",
        "공통 제스처 로직, 캐러셀과 내비게이션을 React·Vue·Svelte·Web에서 사용합니다."
      ],
      "tomato": [
        "다양한 대화 인터페이스를 재사용.",
        "Socket.IO 연동 React 채팅 컴포넌트와 네 가지 모드를 체험하는 mock 데모를 제공합니다."
      ],
      "onlyone": [
        "독립적으로 유지되는 하나의 인증.",
        "인증만 제공하는 OAuth/OIDC 서비스 설계안입니다. 연결된 서비스의 개별 계정 정책과 신원 확인을 분리하는 철학을 문서로 공개했으며, 아직 실제 인증 서비스를 운영하지 않습니다."
      ]
    },
    "identityIntro": "하나의 개발자, 두 가지 정체성",
    "ryuisTitle": "사업가와 혁신가의 정체성",
    "ryuisDesc": "미래의 제품과 새로운 시스템을 연구하고 실제 기술 기반을 구축하는 Ryuis.",
    "isaTitle": "개인과 개발자의 정체성",
    "isaDesc": "개발 과정에서 마주한 문제를 해결하고 재사용 가능한 도구를 공개하는 ISA.",
    "researchBrand": "ISA / AUTHENTICATION RESEARCH",
    "onlyOneRelation": "ISA Auth와 연결된 장기 인증 연구"
  },
  "en": {
    "nav": "Open source",
    "eyebrow": "ENGINEERING / OPEN SOURCE",
    "title": "Build with the foundations.",
    "intro": "The public tools behind RyuisLabs. Explore the running demos, read the code, and install only what fits your own work.",
    "featureTitle": "Foundations",
    "featureDesc": "Two core projects: the agent runtime and the design system.",
    "libTitle": "Focused libraries",
    "libDesc": "Small, independently installable packages for practical development.",
    "conceptTitle": "Research & design",
    "conceptDesc": "Public design documents, not a released service.",
    "install": "Install in your project",
    "copy": "Copy",
    "copied": "Copied",
    "copyFailed": "Select and copy the command",
    "source": "Source",
    "docs": "Documentation",
    "chronicle": "Development chronicle (KO)",
    "demo": "Live demo",
    "archive": "Project site",
    "npm": "npm",
    "storybook": "Storybook",
    "quick": "Quick start",
    "sourceNote": "Package versions verified on npm; material previews may differ from the currently published token package. The free registry retains its pinned 1.0.1 Web/React contract. PRO is coming soon; no paid source or checkout.",
    "brainNote": "Illustrative architecture, not a live agent session. Runtime and provider setup requirements are in the official documentation.",
    "authNote": "Example uses a placeholder client ID; configure your own OAuth provider and callback URL.",
    "support": "Support open development",
    "supportDesc": "If the software saves you time, help keep the work sustainable. Sponsorship is optional.",
    "sponsor": "GitHub Sponsors",
    "back": "Back to products",
    "status": "Released packages",
    "design": "Design document",
    "stages": [
      "Request",
      "Harness",
      "Tools",
      "Receipt"
    ],
    "info": "Project information",
    "openAll": "Explore open source",
    "projectCount": "public projects",
    "releasedCount": "released projects",
    "researchCount": "design proposal",
    "swipeNote": "Vue, Svelte and vanilla Web packages are also available in the public repository.",
    "items": {
      "brain": [
        "A runtime for tools, models and human approval.",
        "A local-first TypeScript agent harness with CLI and Web Cockpit, provider routing, checkpointed tasks and approval boundaries. The npm package is v2.1.1; ongoing development continues in the monorepo."
      ],
      "asharyu": [
        "Korean material aesthetics, reusable UI.",
        "Design tokens, React and lightweight Web components bring color, typography and spacing into reusable interfaces. Try the public free block gallery or component stories before installing."
      ],
      "gamecore": [
        "Deterministic simulation without a renderer.",
        "A TypeScript ECS with fixed-step updates, state synchronization, rollback and serialization."
      ],
      "auth": [
        "Integrate sign-in without rewriting everything.",
        "Provider adapters for authentication flows and passkeys, with explicit configuration and a public playground."
      ],
      "util": [
        "Small utilities, typed end to end.",
        "Modular array, object, asynchronous, DOM and validation helpers with tree-shakeable imports."
      ],
      "swipe": [
        "Swipe interactions across frameworks.",
        "Shared gesture logic, carousel and navigation for React, Vue, Svelte and Web Components."
      ],
      "tomato": [
        "Reusable conversation interfaces.",
        "React chat components with Socket.IO integration and a mock playground for exploring four modes."
      ],
      "onlyone": [
        "An identity that stays independent.",
        "An authentication-only OAuth/OIDC service proposal. It separates identity access from unrelated applications' account decisions. Architecture and philosophy documents only; not a live identity provider."
      ]
    },
    "identityIntro": "One developer, two identities",
    "ryuisTitle": "The entrepreneur and innovator",
    "ryuisDesc": "Ryuis explores future products and new systems, building practical technology foundations.",
    "isaTitle": "The individual and developer",
    "isaDesc": "ISA solves everyday development problems and shares reusable tools.",
    "researchBrand": "ISA / AUTHENTICATION RESEARCH",
    "onlyOneRelation": "Long-term identity research connected to ISA Auth"
  },
  "ja": {
    "nav": "オープンソース",
    "eyebrow": "ENGINEERING / OPEN SOURCE",
    "title": "基盤を開き、共に作る。",
    "intro": "RyuisLabsを支える公開技術。実際のデモ、ソース、インストール手順から、必要なものを自分の開発に取り入れてください。",
    "featureTitle": "コア技術",
    "featureDesc": "エージェント実行基盤とデザインシステムの二つの主要プロジェクト。",
    "libTitle": "独立ライブラリ",
    "libDesc": "開発に必要な機能を個別にインストールできます。",
    "conceptTitle": "研究と設計",
    "conceptDesc": "公開設計文書の段階で、リリースされたサービスではありません。",
    "install": "インストール",
    "copy": "コピー",
    "copied": "コピー済み",
    "copyFailed": "コマンドを選択してコピーしてください",
    "source": "ソース",
    "docs": "公式ドキュメント",
    "chronicle": "開発年表 (KO)",
    "demo": "ライブデモ",
    "archive": "プロジェクトサイト",
    "npm": "npm",
    "storybook": "Storybook",
    "quick": "クイックスタート",
    "sourceNote": "npm公開版に基づく情報です。素材テーマのプレビューは公開済みトークンパッケージと異なる場合があります。無料レジストリのWeb/React 1.0.1契約は維持されます。PROは公開準備中で、有料ソースと決済は提供していません。",
    "brainNote": "アーキテクチャの概略図であり、実際のエージェント実行画面ではありません。設定は公式ドキュメントをご覧ください。",
    "authNote": "クライアントIDはプレースホルダーです。OAuthプロバイダーとコールバックURLは個別に設定してください。",
    "support": "オープンな開発を支援する",
    "supportDesc": "ツールが時間を節約できたなら、開発の継続を応援してください。支援は任意です。",
    "sponsor": "GitHub Sponsors",
    "back": "製品に戻る",
    "status": "公開パッケージ",
    "design": "設計文書",
    "stages": [
      "リクエスト",
      "ハーネス",
      "ツール",
      "実行記録"
    ],
    "info": "プロジェクト情報",
    "openAll": "オープンソース展示を見る",
    "projectCount": "公開プロジェクト",
    "releasedCount": "配布済みプロジェクト",
    "researchCount": "設計提案",
    "swipeNote": "Vue、Svelte、Vanilla Webパッケージも公開リポジトリで確認できます。",
    "items": {
      "brain": [
        "モデル、ツール、承認を結ぶ実行基盤。",
        "CLI、Web Cockpit、プロバイダールーティング、チェックポイント、承認境界を備えたローカルファーストのTypeScriptハーネス。npm 2.1.1公開、モノレポで開発中。"
      ],
      "asharyu": [
        "韓国の素材美学を再利用可能なUIに。",
        "デザイントークンとReact・軽量Webコンポーネントで色、書体、余白を統一。無料ブロックギャラリーやStorybookをお試しください。"
      ],
      "gamecore": [
        "レンダラー非依存の決定論的シミュレーション。",
        "固定タイムステップ、状態同期、ロールバックと直列化を備えたTypeScript ECS。"
      ],
      "auth": [
        "認証を繰り返し構築する必要なく。",
        "複数の認証プロバイダーやパスキー向けアダプター、明示的な設定と公開プレイグラウンド。"
      ],
      "util": [
        "小さく明確な型付きユーティリティ。",
        "配列、オブジェクト、非同期、DOM、検証用のモジュール化されたヘルパー。"
      ],
      "swipe": [
        "フレームワークを超えるスワイプ。",
        "共通ジェスチャーロジック、カルーセル、ナビゲーションをReact・Vue・Svelte・Webで利用できます。"
      ],
      "tomato": [
        "会話インターフェースを再利用。",
        "Socket.IO連携のReactチャットUIと、四つのモードを試せるmockデモ。"
      ],
      "onlyone": [
        "独立した一つの認証。",
        "認証専用OAuth/OIDCサービスの設計案。接続先サービスのアカウント判断と身元確認を分離する設計文書のみで、サービスは未稼働です。"
      ]
    },
    "identityIntro": "一人の開発者、二つのアイデンティティ",
    "ryuisTitle": "事業家とイノベーター",
    "ryuisDesc": "Ryuisは未来の製品や新しいシステムを研究し、実用的な技術基盤を構築します。",
    "isaTitle": "個人と開発者",
    "isaDesc": "ISAは開発の課題を解決し、再利用可能なツールを公開します。",
    "researchBrand": "ISA / AUTHENTICATION RESEARCH",
    "onlyOneRelation": "ISA Authと連携する長期認証研究"
  },
  "zh-TW": {
    "nav": "開放原始碼",
    "eyebrow": "ENGINEERING / OPEN SOURCE",
    "title": "開放基礎，共同建構。",
    "intro": "支撐 RyuisLabs 的公開技術。先體驗實際示範、閱讀原始碼，再將適合自己的功能帶入專案。",
    "featureTitle": "核心技術",
    "featureDesc": "代理程式執行框架與設計系統，兩項核心專案。",
    "libTitle": "獨立函式庫",
    "libDesc": "實際開發所需的功能，可獨立安裝。",
    "conceptTitle": "研究與設計",
    "conceptDesc": "公開設計文件階段，並非已推出的服務。",
    "install": "安裝至專案",
    "copy": "複製",
    "copied": "已複製",
    "copyFailed": "請選取並複製指令",
    "source": "原始碼",
    "docs": "官方文件",
    "chronicle": "開發年表 (KO)",
    "demo": "互動示範",
    "archive": "專案網站",
    "npm": "npm",
    "storybook": "Storybook",
    "quick": "快速開始",
    "sourceNote": "版本以 npm 公開套件為準。素材主題預覽可能與目前已發布的 Token 套件不同，免費 Registry 保留 Web/React 1.0.1 的安裝契約。PRO 準備公開中，尚不提供付費原始碼或結帳。",
    "brainNote": "此為架構示意圖，不是實際代理程式執行畫面。執行環境及供應商設定請參閱官方文件。",
    "authNote": "客戶端 ID 為預留文字，需自行設定 OAuth 供應商及回呼 URL。",
    "support": "支持開放開發",
    "supportDesc": "如果這些工具能節省您的時間，歡迎支持開發持續進行。贊助為選擇性。",
    "sponsor": "GitHub Sponsors",
    "back": "返回產品",
    "status": "公開套件",
    "design": "設計文件",
    "stages": [
      "請求",
      "執行框架",
      "工具",
      "執行紀錄"
    ],
    "info": "專案資訊",
    "openAll": "瀏覽開放原始碼展覽",
    "projectCount": "公開專案",
    "releasedCount": "已發布專案",
    "researchCount": "設計提案",
    "swipeNote": "Vue、Svelte、Vanilla Web 套件亦可於公開儲存庫查看。",
    "items": {
      "brain": [
        "連結模型、工具與人工核准的執行基礎。",
        "本機優先 TypeScript 代理框架，具 CLI、Web Cockpit、供應商路由、檢查點及核准邊界。npm 2.1.1 已發布，單一儲存庫仍持續開發。"
      ],
      "asharyu": [
        "將韓國素材美學轉為可重用 UI。",
        "透過設計 Token、React 與輕量 Web 元件統一色彩、字體與留白。可先體驗免費區塊圖庫及 Storybook。"
      ],
      "gamecore": [
        "不依賴渲染器的確定性模擬。",
        "具固定時間步長、狀態同步、回滾及序列化的 TypeScript ECS。"
      ],
      "auth": [
        "不用反覆重建登入流程。",
        "多種驗證供應商及通行金鑰的轉接器，提供明確設定與公開互動示範。"
      ],
      "util": [
        "輕巧而明確的型別工具。",
        "陣列、物件、非同步、DOM 及驗證工具，模組化並可按需匯入。"
      ],
      "swipe": [
        "跨框架的滑動互動。",
        "共享手勢邏輯、輪播與導覽，適用於 React、Vue、Svelte 及 Web Components。"
      ],
      "tomato": [
        "重複使用聊天介面。",
        "整合 Socket.IO 的 React 聊天元件與四種模式的 mock 示範。"
      ],
      "onlyone": [
        "保持獨立的單一身分驗證。",
        "僅提供驗證的 OAuth/OIDC 服務設計案。將身分驗證與連接服務的個別帳號決策分離。現階段僅公開設計文件，尚未提供實際驗證服務."
      ]
    },
    "identityIntro": "一位開發者，兩種身分",
    "ryuisTitle": "企業家與創新者",
    "ryuisDesc": "Ryuis探索未來產品與新系統，建立實際可用的技術基礎。",
    "isaTitle": "個人與開發者",
    "isaDesc": "ISA解決日常開發問題，公開可重複使用的工具。",
    "researchBrand": "ISA / AUTHENTICATION RESEARCH",
    "onlyOneRelation": "與 ISA Auth 連結的長期身分驗證研究"
  }
};
export const getOpenSourceProjects = (locale:Locale) => OPEN_PROJECTS.map(p=>({...p,tagline:OPEN_COPY[locale].items[p.key][0],description:OPEN_COPY[locale].items[p.key][1],repoUrl:'https://github.com/yoonjonglyu/'+p.repo,npmUrl:p.npm?'https://www.npmjs.com/package/'+p.npm:undefined}));
