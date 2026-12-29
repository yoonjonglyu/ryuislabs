import type { Locale } from '../i18n';
export type ShowcaseProduct = 'daoxin' | 'memoflow' | 'gravity-time';
type Scene = [string, string];
interface ShowcaseCopy { tagline: string; intro: string; features: Scene[]; label: string; section: string; info: string; facts: Scene[]; note: string; sample: string }
export const showcaseCopy: Record<Locale, Record<ShowcaseProduct, ShowcaseCopy>> = {
  "ko": {
    "daoxin": {
      "tagline": "하루의 작은 실천이, 나만의 길을 이룹니다.",
      "intro": "운동, 명상, 공부처럼 일상에서 이어가는 실천을 수련으로 기록하세요. 도심은 동양 철학에서 영감을 받은 로컬 중심 습관 플래너입니다.",
      "features": [
        [
          "정진의 정원",
          "오늘의 수행과 최근 일주일의 흐름을 한눈에 보고, 다음 실천을 선택하세요."
        ],
        [
          "경지와 공법",
          "수행 기록에 따라 공력과 숙련도가 쌓이는 상징적 성장 시스템입니다."
        ],
        [
          "나만의 수행 계획",
          "상시·대업·연단·순환에 맞춰 수행을 구성하고 사용자 정의 분야를 만들어 보세요."
        ],
        [
          "오늘의 화두",
          "매일 사색의 문구를 만나는 시간을 갖고, 한 줄 수행록에 마음을 기록하세요."
        ],
        [
          "공명 호흡",
          "4초 들숨과 6초 날숨을 가이드에 따라 연습하세요."
        ],
        [
          "수행 연대기",
          "7·30·90일과 전체 기록, 연꽃 달력과 성찰 타임라인에서 변화를 돌아보세요."
        ]
      ],
      "label": "DAILY CULTIVATION",
      "section": "나만의 수행 여정",
      "info": "제품 정보",
      "facts": [
        [
          "플랫폼",
          "Android · Web/PWA"
        ],
        [
          "언어",
          "한국어 · English · 日本語 · 繁體中文"
        ],
        [
          "기록과 백업",
          "로컬 암호화 저장 · JSON · 선택적 Google Drive 백업"
        ],
        [
          "최신 웹 버전",
          "2.2.1"
        ]
      ],
      "note": "공력과 경지는 실제 수련을 표현하는 앱 내 상징이며, 건강이나 정신적 성취를 측정하지 않습니다. 네이티브 알림·햅틱은 기기와 권한에 따라 달라지며, Google Play의 설치 가능 버전은 웹과 다를 수 있습니다.",
      "sample": "실제 웹 앱 화면 · 예시 데이터"
    },
    "memoflow": {
      "tagline": "기록하고, 실행하고, 가볍게 비우세요.",
      "intro": "아이디어와 할 일을 쌓아두는 대신 지금 필요한 것부터 처리하는 로컬 퍼스트 블록형 플래너. 테트리스처럼 공간을 조합하고 완료한 일은 비워보세요.",
      "features": [
        [
          "한눈에 보는 작업 보드",
          "메모·할 일·노트·드래프트·집중 타이머·카운터, 여섯 블록을 하나의 보드에 배치합니다."
        ],
        [
          "유연한 블록 배치",
          "중요한 항목은 HOLD에 두고, 일반·넓은·한 줄 모드로 크기를 바꾸세요. 태그와 검색도 지원합니다."
        ],
        [
          "한 가지에 집중",
          "5·10·25분 집중 타이머와 목표 카운터로 작은 실행을 쌓아갑니다."
        ],
        [
          "완료의 기록",
          "완료된 블록을 비우면 Flow Log에 활동이 남고, 오늘의 콤보와 진행 상황을 살펴볼 수 있습니다."
        ],
        [
          "나만의 작업 공간",
          "Light, Dark, Tetris 테마 중 원하는 분위기를 선택하고 일상에 맞게 공간을 꾸미세요."
        ],
        [
          "기록을 내 손에",
          "IndexedDB에 로컬 저장하고 만료·실행 취소·30일 휴지통을 사용합니다. 선택적 Drive 동기화와 변경 미리보기, 로컬 복원 스냅샷, JSON·Markdown·HTML 내보내기를 지원합니다."
        ]
      ],
      "label": "VOLATILE PLANNER",
      "section": "기록에서 완료까지",
      "info": "제품 정보",
      "facts": [
        [
          "플랫폼",
          "Android · Web/PWA · Windows(Electron)"
        ],
        [
          "구성",
          "6가지 블록 · 3가지 테마"
        ],
        [
          "기록과 백업",
          "IndexedDB · 선택적 Google Drive 동기화"
        ],
        [
          "현재 앱 버전",
          "2.0.8"
        ]
      ],
      "note": "기본 기록은 로컬에 저장됩니다. Google Drive는 선택 사항이며, 구글 계정 연결이 필요합니다. 예시 화면의 기록은 실제 개인정보가 아닙니다.",
      "sample": "실제 웹 앱 화면 · 영어 UI · 예시 데이터"
    },
    "gravity-time": {
      "tagline": "시간을 설계하고, 집중으로 성장하세요.",
      "intro": "중력장을 다루듯 시간을 조율하는 SF 집중 타이머. 네 가지 타이밍 모드와 집중 기록으로 자신만의 집중 리듬을 찾아보세요.",
      "features": [
        [
          "시간의 중심",
          "중력 코어를 시작점으로 삼아 집중 세션을 선택합니다."
        ],
        [
          "클래식 타이머",
          "작업에 맞는 시간을 선택하고 카운트다운을 시작하세요."
        ],
        [
          "뽀모도로",
          "집중과 휴식을 번갈아 구성해 규칙적인 작업 리듬을 만듭니다."
        ],
        [
          "인터벌",
          "여러 세트의 집중과 휴식 구간을 구성해 반복 작업을 관리합니다."
        ],
        [
          "딥 포커스",
          "종료 시간을 정하지 않고 필요한 만큼 집중하며 경과 시간을 기록하세요."
        ],
        [
          "나만의 태그",
          "공부, 운동, 코딩 등 작업별 태그와 색상으로 기록을 구분합니다."
        ],
        [
          "중력 로그와 히트맵",
          "집중 기록, 연속 일수, 일평균과 태그 분포를 통해 작업 흐름을 돌아보세요."
        ],
        [
          "코어의 성장",
          "집중 기록으로 쌓인 경험치와 레벨을 상태 화면에서 확인하세요."
        ],
        [
          "우주적 진화",
          "Proto Asteroid부터 Quasar Singularity까지 코어의 상징적 진화 단계를 살펴보세요."
        ]
      ],
      "label": "TEMPORAL SYSTEM",
      "section": "나만의 시간장",
      "info": "제품 정보",
      "facts": [
        [
          "플랫폼",
          "Android"
        ],
        [
          "집중 방식",
          "Classic · Pomodoro · Interval · Deep Focus"
        ],
        [
          "기록과 백업",
          "로컬 저장 · 선택적 Google Drive 백업·복원"
        ],
        [
          "현재 소스 버전",
          "1.1.0 (build 14)"
        ]
      ],
      "note": "코어와 에너지는 집중 기록을 표현하는 앱 내 상징입니다. 기기 권한에 따라 네이티브 알림 및 리마인더가 달라질 수 있습니다. Google Drive는 선택 사항이며, Google Play 설치 가능 버전은 소스와 다를 수 있습니다.",
      "sample": "실제 웹 빌드 화면 · 영어 UI · 예시 데이터"
    }
  },
  "en": {
    "daoxin": {
      "tagline": "Small daily practices make a path of your own.",
      "intro": "Turn exercise, meditation and study into a record of cultivation. DaoXin is a local-first habit planner inspired by East Asian philosophy.",
      "features": [
        [
          "A garden of daily practice",
          "See today’s practices, the last seven days and your next step at a glance."
        ],
        [
          "Realms and techniques",
          "Symbolic progression represents accumulated practice and technique mastery."
        ],
        [
          "Make a practice your own",
          "Design recurring practices for different rhythms and create your own categories."
        ],
        [
          "Daily Hwadu",
          "Make time for a daily thought and capture a one-line reflection."
        ],
        [
          "Resonance breathing",
          "Follow gentle cues for four seconds in and six seconds out."
        ],
        [
          "Your practice chronicle",
          "Look back across 7, 30 or 90 days or all time, with a lotus calendar and reflection timeline."
        ]
      ],
      "label": "DAILY CULTIVATION",
      "section": "A journey of your own",
      "info": "Product information",
      "facts": [
        [
          "Platforms",
          "Android · Web/PWA"
        ],
        [
          "Languages",
          "한국어 · English · 日本語 · 繁體中文"
        ],
        [
          "Data & backup",
          "Encrypted local storage · JSON · optional Google Drive backup"
        ],
        [
          "Latest web version",
          "2.2.1"
        ]
      ],
      "note": "Qi and realms are symbolic in-app representations, not measures of health or spiritual attainment. Native reminders and haptics depend on device support and permissions. Google Play may offer a different version from the web.",
      "sample": "Actual web app · sample data"
    },
    "memoflow": {
      "tagline": "Capture. Complete. Clear.",
      "intro": "A local-first block planner for thoughts and tasks that matter now, not another archive to maintain. Arrange your workspace like Tetris and clear finished work.",
      "features": [
        [
          "One board, six building blocks",
          "Place memos, todos, notes, drafts, focus timers and counters in one workspace."
        ],
        [
          "Arrange your own workflow",
          "Pin important blocks in HOLD, rotate through normal, wide and compact layouts, and find items using tags and search."
        ],
        [
          "Focus on one thing",
          "Build momentum with 5, 10 and 25-minute focus timers and goal counters."
        ],
        [
          "See what you completed",
          "Clearing completed blocks adds activity to your Flow Log. Review today's combo and progress."
        ],
        [
          "Make it yours",
          "Choose Light, Dark or Tetris themes for the workspace that suits you."
        ],
        [
          "Keep control of your records",
          "Local IndexedDB storage, expiration, undo, and 30-day trash. Optional Drive sync with a diff preview, local rollback snapshots, and JSON, Markdown or HTML export."
        ]
      ],
      "label": "VOLATILE PLANNER",
      "section": "From thought to done",
      "info": "Product information",
      "facts": [
        [
          "Platforms",
          "Android · Web/PWA · Windows (Electron)"
        ],
        [
          "Workspace",
          "6 block types · 3 themes"
        ],
        [
          "Data & backup",
          "IndexedDB · optional Google Drive sync"
        ],
        [
          "Current app version",
          "2.0.8"
        ]
      ],
      "note": "Records are stored locally by default. Google Drive sync is optional and requires linking a Google account. Example records shown are fictional.",
      "sample": "Actual web app · English UI · sample data"
    },
    "gravity-time": {
      "tagline": "Shape time. Grow through focus.",
      "intro": "A sci-fi focus timer that treats time as a gravity field. Discover your rhythm with four timing modes and personal focus records.",
      "features": [
        [
          "At the center of time",
          "Start from the Gravity Core and choose a focus session."
        ],
        [
          "Classic timer",
          "Choose a duration for your task and start a countdown."
        ],
        [
          "Pomodoro",
          "Alternate focus and rest to build a recurring work rhythm."
        ],
        [
          "Interval",
          "Organize recurring work into sets of focus and rest intervals."
        ],
        [
          "Deep Focus",
          "Count elapsed focus time without a fixed end time."
        ],
        [
          "Your own tags",
          "Distinguish study, exercise, coding and other sessions with tags and colors."
        ],
        [
          "Gravity logs and heatmap",
          "Review focus records, streaks, daily averages and tag distribution."
        ],
        [
          "Core progression",
          "See accumulated experience and levels on the status screen."
        ],
        [
          "Cosmic evolution",
          "Explore symbolic core stages from Proto Asteroid to Quasar Singularity."
        ]
      ],
      "label": "TEMPORAL SYSTEM",
      "section": "Your own gravity field",
      "info": "Product information",
      "facts": [
        [
          "Platforms",
          "Android"
        ],
        [
          "Timing modes",
          "Classic · Pomodoro · Interval · Deep Focus"
        ],
        [
          "Data & backup",
          "Local storage · optional Google Drive backup / restore"
        ],
        [
          "Current source version",
          "1.1.0 (build 14)"
        ]
      ],
      "note": "Core and energy are symbolic in-app representations of focus records. Native notifications and reminders depend on device permissions. Google Drive is optional. Google Play may offer a different version from the current source.",
      "sample": "Actual web build · English UI · sample data"
    }
  },
  "ja": {
    "daoxin": {
      "tagline": "日々の小さな実践が、自分だけの道になる。",
      "intro": "運動、瞑想、勉強などの日常の実践を修行として記録。道心は東洋思想に着想を得たローカルファーストの習慣プランナーです。",
      "features": [
        [
          "精進の庭",
          "今日の修行、直近7日間の記録、次の実践をひと目で確認。"
        ],
        [
          "境地と功法",
          "積み重ねた実践と習熟度を象徴的な成長として表現します。"
        ],
        [
          "自分の修行計画",
          "さまざまな周期に合わせて修行を設定し、独自の分野を作成できます。"
        ],
        [
          "今日の話頭",
          "日々の言葉を味わい、一行の省察を記録しましょう。"
        ],
        [
          "共鳴呼吸",
          "4秒の吸気と6秒の呼気をガイドに沿って練習。"
        ],
        [
          "修行の年代記",
          "7・30・90日間と全期間の記録、蓮のカレンダーと省察のタイムライン。"
        ]
      ],
      "label": "DAILY CULTIVATION",
      "section": "自分だけの修行の旅",
      "info": "製品情報",
      "facts": [
        [
          "対応環境",
          "Android · Web/PWA"
        ],
        [
          "言語",
          "한국어 · English · 日本語 · 繁體中文"
        ],
        [
          "記録とバックアップ",
          "ローカル暗号化保存 · JSON · 任意の Google Drive バックアップ"
        ],
        [
          "最新Web版",
          "2.2.1"
        ]
      ],
      "note": "功力や境地はアプリ内の象徴表現であり、健康や精神的な達成度を測定するものではありません。ネイティブ通知と振動は端末・権限に依存します。Google Play のバージョンはWeb版と異なる場合があります。",
      "sample": "実際のWebアプリ · サンプルデータ"
    },
    "memoflow": {
      "tagline": "記録して、実行して、身軽に。",
      "intro": "今必要な考えやタスクに集中するローカルファーストのブロック型プランナー。テトリスのように配置し、終わった仕事を消していきましょう。",
      "features": [
        [
          "6種類のブロック",
          "メモ、ToDo、ノート、下書き、集中タイマー、カウンターを一つのボードに。"
        ],
        [
          "自在なレイアウト",
          "重要なブロックをHOLDに固定し、通常・ワイド・コンパクトの表示を変更。タグや検索にも対応。"
        ],
        [
          "一つのことに集中",
          "5・10・25分の集中タイマーと目標カウンターで小さな実行を積み重ねます。"
        ],
        [
          "完了した記録",
          "ブロックを消すとFlow Logに活動が残り、今日のコンボや進捗を確認できます。"
        ],
        [
          "自分らしい作業空間",
          "Light、Dark、Tetrisのテーマを選んで作業空間を整えましょう。"
        ],
        [
          "記録は自分の手に",
          "IndexedDBによるローカル保存、期限・取り消し・30日間のゴミ箱。任意のDrive同期、差分プレビュー、復元スナップショット、JSON・Markdown・HTMLの出力に対応。"
        ]
      ],
      "label": "VOLATILE PLANNER",
      "section": "記録から完了まで",
      "info": "製品情報",
      "facts": [
        [
          "対応環境",
          "Android · Web/PWA · Windows（Electron）"
        ],
        [
          "構成",
          "6種類のブロック · 3テーマ"
        ],
        [
          "記録とバックアップ",
          "IndexedDB · 任意の Google Drive 同期"
        ],
        [
          "現在のアプリ版",
          "2.0.8"
        ]
      ],
      "note": "記録は標準でローカルに保存されます。Google Drive同期は任意で、Googleアカウントの接続が必要です。例示の記録は架空のものです。",
      "sample": "実際のWebアプリ · 英語UI · サンプルデータ"
    },
    "gravity-time": {
      "tagline": "時間を設計し、集中で成長する。",
      "intro": "重力場を操るように時間を調整するSF集中タイマー。4種類のタイマーモードと集中記録で自分のリズムを見つけましょう。",
      "features": [
        [
          "時間の中心",
          "重力コアから集中セッションを選びます。"
        ],
        [
          "クラシックタイマー",
          "作業に合わせた時間を選択し、カウントダウン。"
        ],
        [
          "ポモドーロ",
          "集中と休憩を交互に繰り返し、作業のリズムを作ります。"
        ],
        [
          "インターバル",
          "集中と休憩のセットを組み合わせて反復作業を管理。"
        ],
        [
          "ディープフォーカス",
          "終了時刻を決めず、必要なだけ集中して経過時間を記録します。"
        ],
        [
          "自分のタグ",
          "勉強、運動、コーディングなどの記録をタグと色で整理。"
        ],
        [
          "重力ログとヒートマップ",
          "集中記録、連続日数、日平均とタグの分布を振り返ります。"
        ],
        [
          "コアの成長",
          "集中記録で蓄積された経験値とレベルを確認。"
        ],
        [
          "宇宙的進化",
          "Proto AsteroidからQuasar Singularityまで象徴的なコアの進化を楽しめます。"
        ]
      ],
      "label": "TEMPORAL SYSTEM",
      "section": "自分だけの時間場",
      "info": "製品情報",
      "facts": [
        [
          "対応環境",
          "Android"
        ],
        [
          "タイマーモード",
          "Classic · Pomodoro · Interval · Deep Focus"
        ],
        [
          "記録とバックアップ",
          "ローカル保存 · 任意の Google Drive バックアップ・復元"
        ],
        [
          "現在のソース版",
          "1.1.0 (build 14)"
        ]
      ],
      "note": "コアとエネルギーは集中記録を表すアプリ内の象徴です。ネイティブ通知やリマインダーは端末の権限に依存します。Google Driveは任意で、Google Playのバージョンは現在のソースと異なる場合があります。",
      "sample": "実際のWebビルド · 英語UI · サンプルデータ"
    }
  },
  "zh-TW": {
    "daoxin": {
      "tagline": "每日的小小實踐，匯聚成自己的道路。",
      "intro": "將運動、冥想、學習等日常活動記錄為修行。道心是一款受東方哲學啟發、本機優先的習慣規劃工具。",
      "features": [
        [
          "精進之庭",
          "一覽今日修行、最近七日紀錄與下一步實踐。"
        ],
        [
          "境界與功法",
          "以象徵性的成長系統呈現累積的實踐與熟練度。"
        ],
        [
          "自己的修行計畫",
          "依不同週期安排修行，並建立自訂領域。"
        ],
        [
          "今日話頭",
          "每天留一段時間思索，寫下一行省思紀錄。"
        ],
        [
          "共鳴呼吸",
          "依照引導練習四秒吸氣與六秒吐氣。"
        ],
        [
          "修行編年史",
          "透過7、30、90天及全部紀錄、蓮花月曆與省思時間軸，回顧自己的變化。"
        ]
      ],
      "label": "DAILY CULTIVATION",
      "section": "自己的修行旅程",
      "info": "產品資訊",
      "facts": [
        [
          "平台",
          "Android · Web/PWA"
        ],
        [
          "語言",
          "한국어 · English · 日本語 · 繁體中文"
        ],
        [
          "紀錄與備份",
          "本機加密儲存 · JSON · 選用 Google Drive 備份"
        ],
        [
          "最新網頁版",
          "2.2.1"
        ]
      ],
      "note": "功力與境界為應用程式內的象徵，不代表健康或精神成就的量測。原生通知及觸覺回饋取決於裝置與權限。Google Play 版本可能與網頁版不同。",
      "sample": "實際網頁應用程式 · 範例資料"
    },
    "memoflow": {
      "tagline": "快速記錄、完成，再輕鬆清空。",
      "intro": "專注於當下思緒與待辦事項的本機優先區塊規劃工具。像俄羅斯方塊般排列工作空間，完成後就清空。",
      "features": [
        [
          "六種工作區塊",
          "將備忘、待辦、筆記、草稿、專注計時器與計數器置於同一面板。"
        ],
        [
          "自由排列工作流程",
          "將重要區塊固定於HOLD，切換一般、寬版及單行顯示，並使用標籤與搜尋。"
        ],
        [
          "專注於一件事",
          "透過5、10、25分鐘專注計時與目標計數器累積小小的行動。"
        ],
        [
          "完成的紀錄",
          "清除已完成區塊後，Flow Log會保留活動紀錄，並顯示今日連擊及進度。"
        ],
        [
          "自己的工作空間",
          "選擇Light、Dark或Tetris主題，打造適合自己的工作空間。"
        ],
        [
          "掌握自己的紀錄",
          "IndexedDB本機儲存、到期、復原與30日垃圾桶。選用Drive同步、差異預覽、復原快照及JSON、Markdown、HTML匯出。"
        ]
      ],
      "label": "VOLATILE PLANNER",
      "section": "從想法到完成",
      "info": "產品資訊",
      "facts": [
        [
          "平台",
          "Android · Web/PWA · Windows（Electron）"
        ],
        [
          "工作空間",
          "6種區塊 · 3種主題"
        ],
        [
          "紀錄與備份",
          "IndexedDB · 選用 Google Drive 同步"
        ],
        [
          "目前應用程式版本",
          "2.0.8"
        ]
      ],
      "note": "預設將紀錄儲存在本機。Google Drive同步為選用功能，需要連結Google帳號。範例紀錄均為虛構。",
      "sample": "實際網頁應用程式 · 英文介面 · 範例資料"
    },
    "gravity-time": {
      "tagline": "設計時間，透過專注成長。",
      "intro": "像操控重力場般調整時間的科幻專注計時器。透過四種計時模式和個人專注紀錄，找出自己的節奏。",
      "features": [
        [
          "時間的核心",
          "從重力核心出發，選擇專注時段。"
        ],
        [
          "經典計時器",
          "依任務選擇時間並開始倒數。"
        ],
        [
          "番茄鐘",
          "交替安排專注及休息，建立規律的工作節奏。"
        ],
        [
          "間歇計時",
          "將反覆工作安排為多組專注及休息區間。"
        ],
        [
          "深度專注",
          "不設定結束時間，記錄所需的專注時長。"
        ],
        [
          "自己的標籤",
          "透過標籤和色彩區分學習、運動、程式設計等活動。"
        ],
        [
          "重力紀錄與熱圖",
          "回顧專注紀錄、連續日數、日平均及標籤分佈。"
        ],
        [
          "核心成長",
          "在狀態畫面查看專注紀錄累積的經驗與等級。"
        ],
        [
          "宇宙演化",
          "探索從 Proto Asteroid 到 Quasar Singularity 的象徵性核心演化。"
        ]
      ],
      "label": "TEMPORAL SYSTEM",
      "section": "自己的時間場",
      "info": "產品資訊",
      "facts": [
        [
          "平台",
          "Android"
        ],
        [
          "計時模式",
          "Classic · Pomodoro · Interval · Deep Focus"
        ],
        [
          "紀錄與備份",
          "本機儲存 · 選用 Google Drive 備份與還原"
        ],
        [
          "目前原始碼版本",
          "1.1.0 (build 14)"
        ]
      ],
      "note": "核心與能量是應用程式內專注紀錄的象徵。原生通知與提醒取決於裝置權限。Google Drive為選用功能，Google Play版本可能與目前原始碼不同。",
      "sample": "實際網頁版建置 · 英文介面 · 範例資料"
    }
  }
};
export const showcaseImages = (product: ShowcaseProduct, locale: Locale): string[] => {
  const [dir, names] = product === 'daoxin'
    ? ['showcase-v221', ['01-home','06-realm','02-practice','03-hwadu','04-breathing','05-record']]
    : product === 'memoflow'
      ? ['showcase-v208', ['01-board','02-blocks','03-focus','04-flow','05-themes','06-safety']]
      : ['showcase-v110', ['01-home','02-classic','03-pomodoro','04-interval','05-deep','06-tags','07-logs','08-core','09-evolution']];
  return (names as string[]).map(name => `/images/products/${product}/${dir}/${locale}/${name}.png`);
};
