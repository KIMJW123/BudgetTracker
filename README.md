# 우리 가계부 (GitHub Pages + Firebase + Gemini)

구조: **GitHub Pages**(화면) · **Firebase Auth + Firestore**(로그인·공유 데이터) · **Firebase AI Logic → Gemini**(캡처 인식). API 키를 코드에 넣지 않아요.

## 1. Firebase 프로젝트 만들기
1. https://console.firebase.google.com → 프로젝트 추가 (Analytics는 꺼도 돼요).
2. **빌드 > Authentication > 시작하기 > Google** 사용 설정.
3. **빌드 > Firestore Database > 데이터베이스 만들기** (프로덕션 모드, 리전은 `australia-southeast1` 추천).
4. **규칙** 탭에 `firestore.rules` 내용을 붙여넣고, 두 이메일을 두 사람의 Google 이메일로 바꾼 뒤 **게시**.
5. **프로젝트 설정 > 내 앱 > 웹 앱(</>) 추가** → 나오는 `firebaseConfig` 값을 `firebase-config.js` 에 붙여넣고 `ALLOWED_EMAILS` 도 같이 바꿔요.

## 2. Gemini (AI Logic)
1. 콘솔 **AI Services > AI Logic > 시작하기**, **Gemini Developer API** 선택(무료 등급으로 시작 가능, 한도를 넘으면 요청이 거절될 뿐 과금되지 않아요. 유료 전환은 직접 해야만 돼요).
2. 안내 마법사가 App Check 적용을 같이 켜요(2026년 7월부터 기본). **5번**을 꼭 하세요. 안 하면 캡처 인식이 거절돼요.
3. 쓸 모델 이름은 `firebase-config.js` 의 `GEMINI_MODEL` 로 바꿔요. 콘솔에서 쓸 수 있는 가벼운(Flash/Flash-Lite 계열) 최신 모델로 바꾸면 돼요.

## 3. GitHub Pages로 올리기
1. 새 저장소를 만들고 이 폴더의 파일 전부(`index.html`, `app-firebase.js`, `firebase-config.js`, `manifest.webmanifest`, `icon-*.png`)를 올려요. (`firestore.rules`, `README.md` 는 올려도 되고 안 올려도 돼요.)
2. 저장소 **Settings > Pages > Deploy from a branch > main / (root)**.
3. 주소(`https://<아이디>.github.io/<저장소>/`)를 Firebase **Authentication > 설정 > 승인된 도메인** 에 `<아이디>.github.io` 로 추가해요. 안 하면 로그인 팝업이 막혀요.

## 4. 기존 데이터 옮기기
기존 가계부(Claude 페이지) **설정 > 백업 / 이전 > JSON 다운로드**(또는 복사) → 새 가계부 **설정 > 백업 / 이전 > 가져오기**에서 파일을 고르거나 붙여넣고 **내용 확인 → 가져오기 실행**. 같은 id로 덮어써서 여러 번 해도 중복되지 않아요.

## 5. App Check (캡처 인식 보호, 권장)
1. https://www.google.com/recaptcha/admin 에서 **reCAPTCHA v3** 사이트를 만들고(도메인: `<아이디>.github.io`, 테스트하려면 `localhost`도) 사이트 키·비밀 키를 받아요.
2. 콘솔 **App Check > 앱 > 웹 > reCAPTCHA v3** 에 비밀 키를 등록해요.
3. 사이트 키를 `firebase-config.js` 의 `APPCHECK_SITE_KEY` 에 넣어요.

## 6. 아이폰 홈 화면에 추가
Safari로 주소를 열고 공유 버튼 > **홈 화면에 추가**.

## 참고
- 환율은 Frankfurter(중앙은행 고시 환율, 키 없음, 하루 한 번 갱신)에서 가져와요. 은행·환전소 환율과는 달라요.
- 로컬 테스트: 이 폴더에서 `python3 -m http.server 8000` 후 `http://localhost:8000` (ES 모듈이라 `file://` 로는 안 열려요). `localhost`도 승인된 도메인에 있어요.
