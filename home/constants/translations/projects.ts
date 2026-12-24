import type { Locale } from '../i18n';

const PROJECTS = [
  { key: 'brain', name: 'Brain', status: 'R&D / OPEN SOURCE', accent: '#3D8BFF', archive: 'https://archive.ryuislabs.com/work/brain/', href: 'https://www.npmjs.com/package/ryuis-brain' },
  { key: 'gamecore', name: 'ryuis-gamecore', status: 'OPEN SOURCE · v1.2.0', accent: '#7B6CFF', archive: 'https://archive.ryuislabs.com/archive/package/ryuis-gamecore/', href: 'https://www.npmjs.com/package/ryuis-gamecore' },
  { key: 'asharyu', name: 'Asharyu Design System', status: 'DESIGN SYSTEM', accent: '#22D3C4', archive: 'https://archive.ryuislabs.com/work/asharyu-design/', href: 'https://asharyu-design-docs.vercel.app/' },
] as const;

const COPY: Record<Locale, Record<string, { tagline: string; desc: string }>> = {
  ko: {
    brain: { tagline: '로컬 퍼스트 AI 에이전트 하네스', desc: 'CLI·웹·메신저 기반 에이전트 실행, 도구 연동과 모델 라우팅을 연구·개발하는 공개 프로젝트입니다. 초기 연구·개발 단계입니다.' },
    gamecore: { tagline: '결정론적 헤드리스 게임 코어', desc: '렌더러와 독립적인 TypeScript ECS, 고정 타임스텝 시뮬레이션, 상태 동기화 및 롤백을 제공하는 npm 라이브러리.' },
    asharyu: { tagline: '크로스 프레임워크 UI 설계 기반', desc: '디자인 토큰과 Web Components를 통해 다양한 프레임워크에서 일관된 UI를 구성하는 공개 디자인 시스템.' },
  },
  en: {
    brain: { tagline: 'Local-first AI agent harness', desc: 'A public research and development project exploring agent execution across CLI, web, and messengers, tool integration, and model routing. In early development.' },
    gamecore: { tagline: 'Deterministic headless game core', desc: 'An npm library for renderer-independent TypeScript ECS, fixed-step simulation, state synchronization, and rollback.' },
    asharyu: { tagline: 'Cross-framework UI foundations', desc: 'A public design system using design tokens and Web Components for consistent interfaces across frameworks.' },
  },
  ja: {
    brain: { tagline: 'ローカルファースト AI エージェントハーネス', desc: 'CLI・Web・メッセンジャーでのエージェント実行、ツール連携、モデルルーティングを研究・開発する公開プロジェクト。開発初期段階です。' },
    gamecore: { tagline: '決定論的ヘッドレスゲームコア', desc: 'レンダラーに依存しない TypeScript ECS、固定タイムステップ、状態同期、ロールバックを備える npm ライブラリ。' },
    asharyu: { tagline: 'クロスフレームワーク UI 基盤', desc: 'デザイントークンと Web Components で異なるフレームワーク間の一貫した UI を構築する公開デザインシステム。' },
  },
  'zh-TW': {
    brain: { tagline: '本機優先 AI 代理程式執行框架', desc: '研究與開發 CLI、網頁與通訊軟體上的代理執行、工具整合及模型路由的公開專案，仍處於開發初期。' },
    gamecore: { tagline: '確定性無頭遊戲核心', desc: '提供獨立於渲染器的 TypeScript ECS、固定時間步長模擬、狀態同步與回滾的 npm 函式庫。' },
    asharyu: { tagline: '跨框架 UI 設計基礎', desc: '透過設計 Token 與 Web Components 建立跨框架一致介面的公開設計系統。' },
  },
};

export function getEngineeringProjects(locale: Locale) {
  return PROJECTS.map((project) => ({ ...project, ...COPY[locale][project.key] }));
}
