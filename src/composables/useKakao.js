import { ref } from 'vue';
import { CONTACT } from '../data/site';
import { gaEvent } from '../seo/analytics';

// 카카오톡 상담 열기
// - 휴대폰: 카카오톡 앱을 바로 연다. 앱이 열리지 않으면(인앱 브라우저 차단, 앱 미설치 등)
//   App Store/Play 스토어로 튕기지 않고, 다시 열기 · ID 복사 안내 창을 띄운다.
// - PC: 휴대폰으로 스캔할 QR 코드 창을 띄운다.
export const kakaoQrOpen = ref(false);
export const kakaoMode = ref('qr'); // 'qr' (PC) | 'mobile' (앱이 안 열렸을 때 안내)
export const kakaoWebUrl = `https://qr.kakao.com/talk/${CONTACT.kakaoQrId}`;

function platform() {
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return { isAndroid, isIOS };
}

// 카카오 QR 페이지(qr.kakao.com)가 쓰는 것과 같은 앱 링크.
// Android에서는 browser_fallback_url을 넣지 않는다 — 넣으면 실패 시 Play 스토어로 이동해 버린다.
export function kakaoAppUrl() {
  const id = CONTACT.kakaoQrId;
  const { isAndroid } = platform();
  if (isAndroid) {
    return (
      `intent://viewer?#Intent;scheme=kakaotalkqrcode%3A%2F%2F${id};` +
      'action=android.intent.action.SEND;category=android.intent.category.BROWSABLE;' +
      'package=com.kakao.talk;end;'
    );
  }
  return `kakaotalkqrcode://${id}`;
}

let fallbackTimer = null;
function clearFallback() {
  clearTimeout(fallbackTimer);
  fallbackTimer = null;
  document.removeEventListener('visibilitychange', onHidden);
  window.removeEventListener('pagehide', clearFallback);
}
function onHidden() {
  if (document.hidden) clearFallback(); // 앱으로 넘어갔다
}

export function openKakao(event) {
  gaEvent('contact_click', { method: 'kakao' });
  if (event) event.preventDefault();
  const { isAndroid, isIOS } = platform();

  if (!isAndroid && !isIOS) {
    kakaoMode.value = 'qr';
    kakaoQrOpen.value = true;
    return;
  }

  clearFallback();
  document.addEventListener('visibilitychange', onHidden);
  window.addEventListener('pagehide', clearFallback);
  // iOS는 "카카오톡에서 열겠습니까?" 확인창이 뜨는 동안에도 페이지가 보이므로
  // 다른 곳으로 이동시키지 않고 안내 창만 띄운다(확인창을 누르면 그대로 앱이 열린다).
  fallbackTimer = setTimeout(() => {
    clearFallback();
    kakaoMode.value = 'mobile';
    kakaoQrOpen.value = true;
  }, 2200);

  window.location.href = kakaoAppUrl();
}
