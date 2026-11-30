<template>
  <Teleport to="body">
    <div v-if="kakaoQrOpen" class="kq-backdrop" @click.self="close">
      <div ref="dialog" class="kq-dialog" role="dialog" aria-modal="true" aria-labelledby="kq-title" tabindex="-1">
        <button type="button" class="kq-close" aria-label="닫기" @click="close"><X :size="22" aria-hidden="true" /></button>
        <h2 id="kq-title">카카오톡 상담</h2>
        <template v-if="kakaoMode === 'mobile'">
          <p class="kq-sub">카카오톡 ID로 친구 추가한 뒤 메시지를 남겨 주세요.</p>
          <p class="kq-id kq-id--big">카카오톡 ID <strong>{{ kakaoId }}</strong></p>
          <button type="button" class="btn kq-open" @click="copyAndOpen">
            <MessageCircle :size="18" aria-hidden="true" />
            ID 복사하고 카카오톡 열기
          </button>
          <button type="button" class="btn kq-copy" @click="copyId">
            <component :is="copied ? Check : Copy" :size="18" aria-hidden="true" />
            {{ copied ? 'ID가 복사되었습니다' : 'ID만 복사하기' }}
          </button>
          <ol class="kq-steps">
            <li>카카오톡에서 <strong>친구 추가</strong>를 누릅니다.</li>
            <li><strong>ID로 추가</strong>를 선택합니다.</li>
            <li><strong>{{ kakaoId }}</strong>를 붙여넣고 검색해 추가합니다.</li>
          </ol>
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
import { X, Copy, Check, MessageCircle } from 'lucide-vue-next';
import { kakaoQrOpen, kakaoMode, kakaoAppHomeUrl } from '../../composables/useKakao';
import { CONTACT } from '../../data/site';

export default {
  name: 'KakaoQrModal',
  components: { X, MessageCircle },
  setup() {
    const dialog = ref(null);
    const copied = ref(false);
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
    // ID를 복사한 다음 카카오톡 앱 첫 화면을 연다(QR 스캔 화면이 아님).
    const copyAndOpen = async () => {
      await copyId();
      window.location.href = kakaoAppHomeUrl();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    watch(kakaoQrOpen, async (open) => {
      if (open) {
        copied.value = false;
        await nextTick();
        dialog.value?.focus();
      }
    });
    onMounted(() => window.addEventListener('keydown', onKey));
    onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
    return { kakaoQrOpen, kakaoMode, kakaoId, copied, copyId, copyAndOpen, close, dialog, Copy, Check };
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
.kq-id--big { margin: 0.4rem 0 0.2rem; font-size: 1rem; }
.kq-id--big strong { font-size: 1.25rem; letter-spacing: 0.02em; }
.kq-open {
  width: 100%;
  margin-top: 0.9rem;
  padding: 0 1rem;
  border-radius: 12px;
  font-size: 1rem;
  background: #fee500;
  color: #191600;
}
.kq-open:hover { background: #fada0a; color: #191600; }
.kq-copy {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0 1rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  font-size: 0.95rem;
  background: #fff;
  color: var(--navy-800);
}
.kq-copy:hover { background: var(--navy-50); color: var(--navy-800); }
.kq-steps {
  margin: 1rem 0 0;
  padding: 0.9rem 1rem 0.9rem 2.1rem;
  border-radius: 12px;
  background: var(--navy-50);
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--body);
  text-align: left;
}
.kq-steps li + li { margin-top: 0.25rem; }
.kq-steps strong { color: var(--ink); }
</style>
