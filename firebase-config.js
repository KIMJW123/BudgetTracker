// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹) 에서 복사한 값을 붙여넣으세요.
// 이 값들은 비밀이 아니에요(공개돼도 괜찮고, 보안은 firestore.rules 와 로그인이 담당해요).
export const firebaseConfig = {
  apiKey: "AIzaSyBtyWqu6-_XPoe2D6PYLI-6CGx_LK-DuO0",
  authDomain: "kakkeggu-s-budget-tracker.firebaseapp.com",
  projectId: "kakkeggu-s-budget-tracker",
  storageBucket: "kakkeggu-s-budget-tracker.firebasestorage.app",
  messagingSenderId: "612142216740",
  appId: "1:612142216740:web:80a7c10511cb0b9caacab1"
};

// 이 가계부를 쓸 두 사람의 Google 이메일 (화면 안내용. 실제 차단은 firestore.rules 가 해요)
export const ALLOWED_EMAILS = [];

// 영수증/캡처 인식에 쓸 Gemini 모델 이름. Firebase 콘솔 > AI Logic 에서 쓸 수 있는 이름을 확인하세요.
export const GEMINI_MODEL = "gemini-3.5-flash-lite";

// (권장) App Check reCAPTCHA v3 사이트 키. 없으면 빈 문자열. README 의 5번 참고.
export const APPCHECK_SITE_KEY = "6LdlNUUuAAAAAM0P-U5aSGh9ILh9kL-lyLQFcODF";
// 콘솔에서 고른 App Check 제공자: "enterprise"(Fraud Defense / reCAPTCHA Enterprise) 또는 "v3"
export const APPCHECK_PROVIDER = "enterprise";
