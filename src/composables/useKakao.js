import { ref } from 'vue';
import { CONTACT } from '../data/site';
import { gaEvent } from '../seo/analytics';

// 카카오톡 상담 열기
// - PC: 휴대폰으로 스캔할 QR 코드 창을 띄운다.
// - 휴대폰: 개인 QR 링크(qr.kakao.com/talk/…)는 같은 휴대폰에서 열면 카카오톡 QR 스캔 화면만 뜨므로,
//   ID 복사 · 친구 추가 안내 창을 띄운다. 카카오톡 채널(pf.kakao.com/…/chat) 링크가 생기면 휴대폰은 그 링크로 바꾼다.
export const kakaoQrOpen = ref(false);
export const kakaoMode = ref('qr'); // 'qr' (PC) | 'mobile' (ID 안내)
export const kakaoWebUrl = `https://qr.kakao.com/talk/${CONTACT.kakaoQrId}`;

function isMobile() {
  const ua = navigator.userAgent || '';
  return (
    /Android|iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

// 카카오톡 앱 첫 화면 열기(QR 스캔용 kakaotalkqrcode:// 스킴은 쓰지 않는다).
// Android는 앱 이름을 지정한 intent 링크, iPhone은 kakaotalk:// 스킴.
export function kakaoAppHomeUrl() {
  const ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) return 'intent://#Intent;scheme=kakaotalk;package=com.kakao.talk;end;';
  return 'kakaotalk://';
}

export function openKakao(event) {
  gaEvent('contact_click', { method: 'kakao' });
  if (event) event.preventDefault();
  kakaoMode.value = isMobile() ? 'mobile' : 'qr';
  kakaoQrOpen.value = true;
}
