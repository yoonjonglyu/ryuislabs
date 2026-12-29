# SeedVault 출시 전 검토안

Android 1.0.4 소스와 로컬 수정 기준이다. 게시 전 실제 배포 빌드에서 권한과 화면 문구를 다시 대조한다. 스토어, 가격과 광고 설정은 변경하지 않는다.

## 스토어 문안 초안

**SeedVault | 오프라인 암호화 금고**

시드 문구, 개인 키, 중요한 텍스트를 Android 기기에 암호화해 보관하세요. 기기를 바꾸기 전에 전체 백업을 만들고 복구에 필요한 비밀번호를 확인하세요.

- 새 항목은 AES-256-GCM으로 암호화합니다. 마스터 비밀번호에서 Argon2id로 키를 만듭니다.
- 자동 잠금 시간을 정하고 지원 기기에서는 생체 인증을 선택할 수 있습니다.
- 한 항목은 QR로, 전체 금고는 파일로 내보낼 수 있습니다. 라벨과 메모는 보일 수 있으니 민감한 내용은 본문에만 입력하세요.
- 전체 백업을 기기 밖에 보관하세요. 기기를 잃으면 전체 복구에 백업과 당시의 마스터 비밀번호가 필요합니다. 서버 비밀번호 초기화는 제공하지 않습니다.

## 스크린샷 및 25초 시연 촬영안

별도 테스트 기기에 합성 예시 Museum locker · B-17만 준비한다. 기존 공개 스크린샷은 교체하지 않는다. 실제 데이터나 알림이 보이는 기기는 사용하지 않는다. 캡처 차단을 해제하지 않는다.

| 구간 | 화면과 동작 | 자막 |
| --- | --- | --- |
| 0–4초 | 잠긴 앱에서 예시 금고 대시보드로 전환 | 기기 안에 보관하세요 |
| 4–8초 | 예시 항목의 가려진 본문과 잠금 설정 | 필요할 때만 열기 |
| 8–13초 | 단일 항목 QR과 전체 파일 버튼을 차례로 확대 | 한 건은 QR, 전체는 파일 |
| 13–18초 | 검증 화면에서 형식 확인과 비밀번호 확인 결과 비교 | 복구 전에 확인하세요 |
| 18–25초 | 빈 테스트 기기에 전체 파일 복원 후 예시 열기 | 백업과 당시 비밀번호를 따로 보관하세요 |

첫 세 장은 대시보드, 백업 선택, 복구 확인 순서로 편집한다. QR은 공개 데모 예시만 노출한다. 웹 체험 영상에는 ‘단일 항목 데모’ 자막을 유지한다. 앱 복구 화면과 섞지 않는다.

## 최소 집계 설계만 제안

현재 구현에 이벤트 전송, 분석 SDK, 쿠키 또는 추적 식별자를 추가하지 않는다. 아래는 추후 승인 시 적용할 보고서 정의다. 현재 연결하거나 조회한 집계는 없다.

| 단계 | 일 단위 건수 | 출처 후보 |
| --- | --- | --- |
| 광고 | 노출, 클릭 | 광고 플랫폼 집계 |
| 랜딩 | SeedVault 상세 열람 | 현재 미수집 |
| 체험 | 암호화 성공, 복구 일치 | 현재 미수집 |
| 스토어 이동 | Play 링크 클릭 | 현재 미수집 |
| 구매·환불 | 완료 구매, 처리된 환불 | Play 집계 |

UTC 일자, 단계, 건수, 상태, 출처와 집계 기준일만 둔다. 원천 시간대가 다르면 해당 기간을 별도로 표시한다. 개인별 연결, 중복 사용자 추정, IP, 기기·주문 식별자, URL 쿼리, 금고 내용, 파일, QR, 오류 원문은 제외한다. 미수집·지연·비공개는 각각 상태와 null로 표시한다. 수집 완료가 확인된 무발생만 0이다.

같은 출처·기간의 클릭/노출과 복구 성공/암호화 성공만 참고 비율로 본다. 분모가 0이거나 미확정이면 계산하지 않는다. 재시도는 별도 건이며 외부 유입, 지연 환불 때문에 단계 간 차이를 개인별 이탈이나 광고 기여로 해석하지 않는다. 환불은 처리일 기준으로 구매와 별도 표기한다.


## Store copy — localization draft

Release gate: this copy is for the tested application features, pending Play Console
version and device verification. No price, absolute security guarantee, unverified
store APK permission claim, wallet functions, or account recovery promise.

| Locale | Short description | Search-intent phrases (not keyword stuffing) |
| --- | --- | --- |
| KO | 시드 문구와 비밀 정보를 기기에서 암호화하고, 백업으로 복구하세요. | 오프라인 암호화 금고, 시드 문구 보관, 암호화 백업, 비밀 정보 관리 |
| EN | Encrypt sensitive information locally and keep a tested backup. | offline encrypted vault, seed phrase storage, encrypted backup, private notes |
| JA | 機密情報を端末内で暗号化し、バックアップから復元。 | オフライン保管庫, シードフレーズ保管, 暗号化バックアップ |
| ZH-TW | 在裝置上加密機密資訊，透過備份還原。 | 離線加密保險庫、助記詞保管、加密備份、私密筆記 |

### EN

SeedVault is an offline-first Android vault for seed phrases, private keys and
sensitive notes. Protect each item with AES-256-GCM encryption, with Argon2id
used for master-password key derivation. Choose a separate item password or
optional biometric unlock where supported. Export individual encrypted items
as QR codes or your full vault as a JSON backup. Test that your backup and
password work before changing devices. Keep backups in a private location:
metadata may be visible, and a lost master password cannot be reset by a server.

### JA

SeedVaultは、シードフレーズ、秘密鍵、大切なメモを管理する
オフライン中心のAndroid保管庫です。各項目をAES-256-GCMで暗号化し、
マスターパスワードからの鍵導出にはArgon2idを使用します。
項目別のパスワードや対応端末での生体認証も選択できます。
単一項目はQRコード、全体はJSONバックアップとして書き出せます。
機種変更の前にバックアップとパスワードで復元できるか確認してください。
メタデータは見える場合があり、失ったマスターパスワードをサーバーで
再設定することはできません。

### ZH-TW

SeedVault 是以離線使用為核心的 Android 加密保險庫，適合保管助記詞、
私鑰及重要筆記。每筆資料使用 AES-256-GCM 加密，主密碼的金鑰衍生
使用 Argon2id。可選擇單筆資料密碼，並在支援的裝置上啟用生物辨識。
單筆加密資料可匯出為 QR 碼，完整保險庫可另存 JSON 備份。
換手機前，請確認備份和密碼能否順利還原。請妥善保管備份，
中繼資料可能可見，遺失主密碼時無法透過伺服器重設。

### Screenshot caption sets

Use actual synthetic-only application captures after the final app changes.
The landing demo is a direct v1 item demonstration, not a screenshot of a
full production vault. Do not depict actual seed phrases, keys or device data.

| Panel | KO | EN | JA | ZH-TW |
| --- | --- | --- | --- | --- |
| 1 | 내 기기 안의 암호화 금고 | Your vault, on your device | 端末内の暗号化保管庫 | 裝置內的加密保險庫 |
| 2 | 중요한 정보를 한곳에 | Your sensitive information, together | 大切な情報をひとつに | 集中保管重要資訊 |
| 3 | 암호화된 항목을 QR로 | Export an encrypted item as QR | 暗号化した項目をQRで | 以 QR 碼匯出加密資料 |
| 4 | 금고 전체를 파일로 백업 | Back up the whole vault | 保管庫全体をバックアップ | 備份整個保險庫 |
| 5 | 바꾸기 전에 복구 확인 | Check recovery before switching devices | 機種変更の前に復元を確認 | 換裝置前確認還原 |


### Biometric fallback, storefront text (four languages)

- KO: 지원되는 Android 기기에서 선택형 생체 인증으로 간편하게 잠금을 해제할 수 있습니다. 생체 인증을 사용할 수 없거나 변경된 경우에는 마스터 비밀번호를 사용하세요. 생체 인증은 백업과 마스터 비밀번호를 대신하지 않습니다.
- EN: On supported Android devices, enable optional biometric unlock. If biometrics are unavailable or the device credential changes, use your master password. Biometrics do not replace a backup or your master password.
- JA: 対応するAndroid端末では、オプションの生体認証でロックを解除できます。生体認証が利用できない、または端末の認証情報が変わった場合は、マスターパスワードを使用してください。生体認証はバックアップやマスターパスワードの代わりにはなりません。
- ZH-TW: 支援的 Android 裝置可選用生物辨識解鎖。若無法使用生物辨識或裝置憑證變更，請使用主密碼。生物辨識不能取代備份或主密碼。
