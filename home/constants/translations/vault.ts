export const vaultCopy = {
  ko: {
    demo: ['백업으로 다시 열어 보세요', '공개 예시 한 건만 사용하는 체험입니다. 앱의 Argon2id 금고 대신 v1 단일 항목을 직접 암호화합니다. 입력이나 전송 없이 메모리에서만 처리하며, 직접 내려받은 파일은 남습니다.', '예시 암호화', 'QR과 JSON 만들기', '체험 금고 비우기', '백업 사본으로 복구', '다시 체험', '빈 금고', '원본과 일치합니다', 'HTTPS 연결과 브라우저 지원을 확인하고 다시 시도하세요.', '예시 JSON 다운로드', '메모리에 남긴 JSON으로 복구합니다. 파일이나 QR을 읽지 않습니다.'],
    trust: '신뢰 센터',
    review: 'Android v1.0.4 소스 검토 기준. 인터넷 권한 제거는 로컬 빌드에서 확인했으며 스토어 배포본은 아직 확인하지 않았습니다.',
    topics: [
      ['앱이 키를 관리하는 방식', '새 항목은 무작위 데이터 키로 암호화합니다. 마스터 비밀번호에서 Argon2id로 만든 키가 데이터 키를 감쌉니다. 항목 비밀번호는 별도의 열기 수단입니다. 생체 잠금 해제를 켜면 기기에 마스터 비밀번호를 자격 증명으로 보관합니다.'],
      ['공개 v1 형식과 보이는 정보', '아래는 전체 백업과 항목 구조입니다. payload는 인증 태그를 포함한 암호문입니다. ID, 시각, 라벨, 메모, 키 설정은 보일 수 있습니다. 비밀은 본문에만 넣으세요.'],
      ['오프라인 범위와 권한', 'Android 소스 기준으로 금고는 기기에서 작동하며 인터넷 권한을 제외합니다. QR 스캔에는 카메라, 선택적 잠금 해제에는 생체 인증을 씁니다. 웹사이트와 공유 대상 앱은 별도입니다.'],
      ['기기나 비밀번호를 잃으면', '전체 백업은 기기 밖에 따로 보관하고 항목을 열어 확인하세요. 단일 QR은 전체 백업을 대신할 수 없습니다. 전체 복구에는 백업과 당시 마스터 비밀번호가 필요하며 서버에서 재설정할 수 없습니다.']
    ]
  },
  en: {
    demo: ['Open it again from a backup', 'Demo only. One public sample uses direct v1 encryption instead of the app’s Argon2id vault. No input or transfer. Everything stays in memory except files you download.', 'Encrypt sample', 'Create QR and JSON', 'Clear demo vault', 'Restore from copy', 'Try again', 'Empty vault', 'Matches the original', 'Check HTTPS and browser support, then retry.', 'Download sample JSON', 'Restores from the JSON kept in memory without reading a file or scanning the QR.'],
    trust: 'Trust center',
    review: 'Based on a review of Android v1.0.4 source. Internet permission removal was checked in a local build; the store-distributed APK has not been verified.',
    topics: [
      ['How the app handles keys', 'A random data key encrypts each new item. A key derived from your master password with Argon2id wraps that data key. An optional item password gives another way to unlock it. Biometric unlock stores your master password as a credential on the device.'],
      ['Public v1 format and visible fields', 'The full backup and item layouts appear below. The payload contains ciphertext and its authentication tag. IDs, dates, labels, notes and key settings can be visible. Keep secrets in the body only.'],
      ['Offline scope and permissions', 'The Android source runs vault operations locally and excludes internet permission. QR scanning uses the camera. Biometric unlock is optional. The website and apps you share with operate separately.'],
      ['Lost device or password', 'Keep a full backup off the device and check that each item opens. A single item QR cannot restore the vault. Full recovery needs the backup and its original master password. There is no server reset.']
    ]
  },
  ja: {
    demo: ['バックアップから開いてみる', '体験専用の公開サンプル1件です。アプリのArgon2id保管庫とは異なり、v1の単一項目を直接暗号化します。入力や送信はなく、処理はメモリ内のみです。ダウンロードしたファイルは残ります。', 'サンプルを暗号化', 'QRとJSONを作成', '体験用保管庫を空にする', 'コピーから復元', 'もう一度試す', '空の保管庫', '元の内容と一致しました', 'HTTPSとブラウザの対応状況を確認してください。', 'サンプルJSONを保存', 'ファイルやQRは読み取らず、メモリ内のJSONから復元します。'],
    trust: 'トラストセンター',
    review: 'Android v1.0.4のソースを確認しました。インターネット権限の除外はローカルビルドで確認済みですが、ストア配布版は未確認です。',
    topics: [
      ['アプリの鍵管理', '新しい項目ごとにランダムなデータ鍵で暗号化します。マスターパスワードからArgon2idで導出した鍵でデータ鍵を包みます。項目パスワードでも開けます。生体認証を有効にすると端末にマスターパスワードを認証情報として保存します。'],
      ['公開v1形式と見える情報', '全体と各項目の構造を下に示します。payloadは認証タグ付きの暗号文です。ID、日時、ラベル、メモ、鍵設定は見える場合があります。秘密は本文だけに入れてください。'],
      ['オフラインの範囲と権限', 'Androidのソースでは保管庫を端末内で処理し、インターネット権限を除外しています。QRにはカメラ、任意の解除には生体認証を使います。サイトと共有先アプリは別です。'],
      ['端末やパスワードを紛失したら', '完全なバックアップを端末外に保管し、各項目が開くか確認してください。単一項目のQRだけでは保管庫を復元できません。全体の復元にはバックアップと当時のマスターパスワードが必要です。サーバーでの再設定はできません。']
    ]
  },
  'zh-TW': {
    demo: ['試著從備份重新開啟', '僅供體驗，使用一筆公開範例。此處直接加密 v1 單筆資料，與應用程式的 Argon2id 保險庫不同。無須輸入或傳送，僅在記憶體中處理。自行下載的檔案會保留。', '加密範例', '產生 QR 碼與 JSON', '清空示範保險庫', '從副本還原', '再試一次', '保險庫已清空', '內容與原文相符', '請確認 HTTPS 和瀏覽器支援後重試。', '下載範例 JSON', '使用記憶體中的 JSON 還原，不讀取檔案或掃描 QR 碼。'],
    trust: '信任中心',
    review: '以 Android v1.0.4 原始碼審查為準。已在本機建置確認移除網路權限；尚未驗證商店發行的 APK。',
    topics: [
      ['應用程式如何管理金鑰', '每筆新資料都以隨機資料金鑰加密，再以主密碼透過 Argon2id 衍生的金鑰包裝資料金鑰。也可另設單筆密碼開啟。啟用生物辨識後，主密碼會以憑證形式保存在裝置上。'],
      ['公開 v1 格式與可見資訊', '下方列出完整備份與單筆結構。payload 是包含驗證標籤的密文。識別碼、時間、標籤、備註及金鑰設定可能可見。機密只放在內文。'],
      ['離線範圍與權限', 'Android 原始碼在裝置上處理保險庫，並排除網際網路權限。掃描 QR 碼需要相機，可選用生物辨識解鎖。網站與分享對象的應用程式另行運作。'],
      ['遺失裝置或密碼時', '請將完整備份另存於裝置外，並確認每筆資料都能開啟。單筆 QR 碼無法還原整個保險庫。完整還原需要備份與當時的主密碼，伺服器無法重設。']
    ]
  }
} as const


export const vaultScreenshotCopy = {
  ko: { note: '가상 데이터로 촬영한 앱 미리보기입니다. 생체 인증은 지원되는 Android 기기에서 선택적으로 사용할 수 있으며 마스터 비밀번호를 대신하지 않습니다.', alt: ['로컬 암호화 금고', '암호화 항목 분류 및 검색', '잠긴 항목과 선택형 생체 인증 안내', '암호화 QR 내보내기', '백업 구조와 복호화 검사'] },
  en: { note: 'App previews use sample data. Optional biometrics are available on supported Android devices and do not replace your master password.', alt: ['Local encrypted vault', 'Organized encrypted items', 'Locked item and optional biometric information', 'Encrypted QR export', 'Backup structure and decryption check'] },
  ja: { note: '画面例はサンプルデータです。対応する Android 端末で生体認証を選択できますが、マスターパスワードの代わりにはなりません。', alt: ['端末内の暗号化保管庫', '暗号化した項目の分類と検索', 'ロックされた項目と任意の生体認証', '暗号化QRの書き出し', 'バックアップの構造と復号確認'] },
  'zh-TW': { note: '應用程式預覽使用示範資料。支援的 Android 裝置可選用生物辨識，但不能取代主密碼。', alt: ['裝置內的加密保險庫', '加密資料的分類與搜尋', '已鎖定的資料和生物辨識選項', '加密QR碼匯出', '備份結構與解密檢查'] },
} as const;
