<template>
  <Teleport to="body">
    <div v-if="kakaoQrOpen" class="kq-backdrop" @click.self="close">
      <div ref="dialog" class="kq-dialog" role="dialog" aria-modal="true" aria-labelledby="kq-title" tabindex="-1">
        <button type="button" class="kq-close" aria-label="닫기" @click="close"><X :size="22" aria-hidden="true" /></button>
        <h2 id="kq-title">카카오톡 상담</h2>
        <template v-if="kakaoMode === 'mobile'">
          <p class="kq-sub">카카오톡이 자동으로 열리지 않았나요?<br />아래 버튼을 누르거나, ID로 친구 추가해 주세요.</p>
          <a :href="appUrl" class="btn kq-open">카카오톡 열기</a>
          <button type="button" class="btn kq-copy" @click="copyId">
            <component :is="copied ? Check : Copy" :size="18" aria-hidden="true" />
            {{ copied ? 'ID가 복사되었습니다' : `ID 복사하기 (${kakaoId})` }}
          </button>
          <p class="kq-help">카카오톡 › 친구 추가 › ID로 추가에서 <strong>{{ kakaoId }}</strong>를 검색해 주세요.</p>
          <p class="kq-help">인스타그램·네이버 앱 안에서 보고 계시면 카카오톡이 열리지 않을 수 있어요. 오른쪽 위 메뉴에서 ‘다른 브라우저로 열기’를 눌러 주세요.</p>
        </template>
        <template v-else>
          <p class="kq-sub">휴대폰 카메라나 카카오톡으로 QR 코드를 스캔해 주세요.</p>
          <img src="/kakao-qr.webp" alt="Berkeley US Tax 카카오톡 QR 코드" width="300" height="370" />
          <p class="kq-id">카카오톡 ID <strong>{{ kakaoId }}</strong></p>
        </template>
      </div>
    </div>
  </Teleport>
</template>

<script>
import { watch, ref, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { X, Copy, Check } from 'lucide-vue-next';
import { kakaoQrOpen, kakaoMode, kakaoAppUrl } from '../../composables/useKakao';
import { CONTACT } from '../../data/site';

export default {
  name: 'KakaoQrModal',
  components: { X },
  setup() {
    const dialog = ref(null);
    const copied = ref(false);
    const appUrl = ref('');
    const kakaoId = CONTACT.kakaoId;
    const close = () => { kakaoQrOpen.value = false; };
    const copyId = async () => {
      try {
        await navigator.clipboard.writeText(kakaoId);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = kakaoId;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch { /* 무시 */ }
        ta.remove();
      }
      copied.value = true;
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    watch(kakaoQrOpen, async (open) => {
      if (open) {
        copied.value = false;
        appUrl.value = kakaoAppUrl();
        await nextTick();
        dialog.value?.focus();
      }
    });
    onMounted(() => window.addEventListener('keydown', onKey));
    onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
    return { kakaoQrOpen, kakaoMode, kakaoId, appUrl, copied, copyId, close, dialog, Copy, Check };
  },
};
</script>

<style scoped>
.kq-backdrop {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(6, 23, 53, 0.6);
  backdrop-filter: blur(3px);
}
.kq-dialog {
  position: relative;
  width: 100%;
  max-width: 360px;
  padding: 1.75rem 1.5rem 1.5rem;
  border-radius: 18px;
  background: #fff;
  color: var(--ink);
  text-align: center;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
  outline: none;
}
.kq-close {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 6px;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  line-height: 0;
}
.kq-close:hover { background: var(--navy-50); color: var(--ink); }
.kq-dialog h2 { font-size: 1.2rem; color: var(--navy-900); margin-bottom: 0.3rem; }
.kq-sub { font-size: 0.88rem; color: var(--body); margin-bottom: 1rem; }
.kq-dialog img { display: block; width: 100%; height: auto; border-radius: 12px; }
.kq-id { margin-top: 0.9rem; font-size: 0.9rem; color: var(--body); }
.kq-id strong { color: var(--ink); }
.kq-open,
.kq-copy {
  width: 100%;
  margin-top: 0.6rem;
  border-radius: 12px;
  font-size: 1rem;
}
.kq-open { background: #fee500; color: #191600; }
.kq-open:hover { background: #fada0a; color: #191600; }
.kq-copy { padding: 0 1rem; border: 1px solid var(--line); background: #fff; color: var(--navy-800); }
.kq-copy:hover { background: var(--navy-50); }
.kq-help { margin-top: 0.8rem; font-size: 0.82rem; line-height: 1.6; color: var(--muted); text-align: left; }
.kq-help strong { color: var(--ink); }
</style>
