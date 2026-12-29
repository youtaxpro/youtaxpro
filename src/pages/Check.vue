<template>
  <MainLayout>
    <div class="ck-page">
      <div class="ck">
        <!-- 시작 -->
        <section v-if="stage === 'intro'" class="ck-card ck-intro">
          <span class="ck-badge">약 1분</span>
          <h1>{{ intro.title }}</h1>
          <p class="ck-lead">{{ intro.lead }}</p>
          <button type="button" class="btn btn-gold ck-btn" @click="start">{{ intro.start }}</button>
        </section>
        <section v-if="stage === 'intro'" class="ck-filings">
          <h2>{{ intro.filingsTitle }}</h2>
          <ul>
            <li v-for="f in filingLinks" :key="f.to"><router-link :to="lp(f.to)">{{ f.title }}</router-link></li>
          </ul>
        </section>

        <!-- 질문 (한 화면에 하나씩) -->
        <form v-if="stage === 'question'" class="ck-card" @submit.prevent="next">
          <p class="ck-step">질문 {{ index + 1 }} / {{ steps.length }}</p>
          <div class="ck-bar" aria-hidden="true"><span :style="{ width: `${((index + 1) / steps.length) * 100}%` }"></span></div>

          <h1 id="ck-question" ref="heading" tabindex="-1" class="ck-question">{{ question.title }}</h1>
          <p v-if="question.help" id="ck-help" class="ck-help">{{ question.help }}</p>

          <div
            class="ck-options"
            :role="question.multiple ? 'group' : 'radiogroup'"
            aria-labelledby="ck-question"
            :aria-describedby="question.help ? 'ck-help' : undefined"
          >
            <label v-for="[value, label, note] in question.options" :key="`${key}-${value}`" class="ck-option">
              <input
                :type="question.multiple ? 'checkbox' : 'radio'"
                :name="key"
                :value="value"
                :checked="isSelected(value)"
                @change="select(value)"
              />
              <span>{{ label }}<small v-if="note">{{ note }}</small></span>
            </label>
          </div>

          <label v-if="question.extra" class="ck-extra" :class="{ 'is-off': answers.income === 'zero' }">
            <input v-model="answers[question.extra.key]" type="checkbox" :disabled="answers.income === 'zero'" />
            <span>{{ question.extra.label }}</span>
          </label>

          <div class="ck-nav">
            <button type="button" class="btn btn-line ck-btn" @click="back">이전</button>
            <button type="submit" class="btn btn-navy ck-btn" :disabled="!answered">
              {{ index === steps.length - 1 ? '결과 보기' : '다음' }}
            </button>
          </div>
        </form>

        <!-- 결과 -->
        <section v-if="stage === 'result'" class="ck-card">
          <p class="ck-step">진단 결과</p>
          <h1 ref="heading" tabindex="-1" class="ck-question">{{ title }}</h1>

          <ul v-if="resultCards.length" class="ck-results">
            <li v-for="card in resultCards" :key="card.key">
              <h2>{{ card.title }}</h2>
              <p>{{ card.text }}</p>
              <!-- 답변을 저장하지 않으므로, 결과가 사라지지 않게 새 탭에서 연다 -->
              <a :href="lp(card.to)" target="_blank" rel="noopener">{{ card.link || '가이드 보기' }} →<span class="ck-sr"> (새 탭: {{ card.title }})</span></a>
            </li>
          </ul>

          <p class="ck-note">{{ resultCards.length ? copy.some : copy.none }}</p>

          <div class="ck-actions">
            <a class="btn btn-gold" :href="kakaoWebUrl" @click="openKakao">카카오톡으로 상담하기</a>
            <router-link class="btn btn-navy" :to="lp('/contactus')">상담 신청하기</router-link>
          </div>
          <div class="ck-sub">
            <button type="button" @click="share">링크 공유하기</button>
            <button type="button" @click="start">다시 하기</button>
          </div>
          <p class="ck-shared" role="status">{{ shareMessage }}</p>
        </section>
      </div>
    </div>
  </MainLayout>
</template>

<script>
import { computed, nextTick, reactive, ref } from 'vue';
import MainLayout from '../layouts/MainLayout.vue';
import { useLocalePath } from '../composables/useLocalePath';
import { kakaoWebUrl, openKakao } from '../composables/useKakao';
import { cards, checkIntro, evaluate, filingLinks, isAnswered, questions, resultCopy, resultTitle, stepsFor } from '../data/check';

const emptyAnswers = () => ({
  status: '', exitWhen: '', exitFiled: '', usIncome: '', marital: '', income: '', selfEmployed: false, accounts: '', assets: [], past: '',
});

// 답변은 이 화면의 메모리에만 있다. 저장·전송하지 않고 분석 도구에도 보내지 않는다.
export default {
  name: 'Check',
  components: { MainLayout },
  setup() {
    const { lp } = useLocalePath();
    const stage = ref('intro'); // intro | question | result
    const index = ref(0);
    const answers = reactive(emptyAnswers());
    const heading = ref(null);
    const shareMessage = ref('');

    const steps = computed(() => stepsFor(answers));
    const key = computed(() => steps.value[index.value]);
    const question = computed(() => questions[key.value]);
    const answered = computed(() => isAnswered(key.value, answers));
    const result = computed(() => evaluate(answers));
    const title = computed(() => resultTitle(result.value));
    const resultCards = computed(() =>
      [...(result.value.identity ? ['identity'] : []), ...result.value.filings].map((k) => ({ key: k, ...cards[k] })),
    );

    // 화면이 바뀌면 제목으로 초점을 옮겨 화면 낭독기와 키보드 사용자가 따라오게 한다.
    const showTop = async () => {
      await nextTick();
      window.scrollTo({ top: 0, behavior: 'auto' });
      heading.value?.focus({ preventScroll: true });
    };

    const start = () => {
      Object.assign(answers, emptyAnswers());
      shareMessage.value = '';
      index.value = 0;
      stage.value = 'question';
      showTop();
    };
    const next = () => {
      if (!answered.value) return;
      if (index.value < steps.value.length - 1) index.value += 1;
      else stage.value = 'result';
      showTop();
    };
    const back = () => {
      if (index.value > 0) index.value -= 1;
      else stage.value = 'intro';
      showTop();
    };

    const isSelected = (value) =>
      question.value.multiple ? answers[key.value].includes(value) : answers[key.value] === value;

    const select = (value) => {
      const k = key.value;
      if (!question.value.multiple) {
        answers[k] = value;
        if (k === 'income' && value === 'zero') answers.selfEmployed = false;
        return;
      }
      const current = answers[k];
      if (current.includes(value)) answers[k] = current.filter((v) => v !== value);
      else if (value === 'none') answers[k] = ['none'];
      else answers[k] = [...current.filter((v) => v !== 'none'), value];
    };

    // 진단기 주소만 공유한다. 답변과 결과는 넣지 않는다.
    const share = async () => {
      const url = window.location.origin + lp('/check');
      shareMessage.value = '';
      try {
        if (navigator.share) {
          await navigator.share({ title: checkIntro.title, url });
        } else {
          await navigator.clipboard.writeText(url);
          shareMessage.value = '링크를 복사했습니다.';
        }
      } catch (error) {
        if (error?.name !== 'AbortError') shareMessage.value = `이 주소를 복사해 주세요: ${url}`;
      }
    };

    return {
      intro: checkIntro, filingLinks, copy: resultCopy, stage, index, steps, key, question, answers, answered, heading,
      title, resultCards, shareMessage, start, next, back, isSelected, select, share, lp, kakaoWebUrl, openKakao,
    };
  },
};
</script>

<style scoped>
.ck-page {
  width: 100%;
  align-self: stretch;
  min-height: 80vh;
  padding: 128px 0 96px;
  background: linear-gradient(180deg, var(--navy-100) 0%, var(--bg) 420px);
  text-align: left;
}
.ck { max-width: 680px; margin: 0 auto; padding: 0 20px; }
.ck-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
  padding: 40px;
}
.ck-intro { text-align: center; padding: 56px 40px; }
.ck-intro h1 { font-size: clamp(1.6rem, 4vw, 2.1rem); color: var(--navy-900); }
.ck-badge {
  display: inline-block;
  margin-bottom: 16px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--gold-100);
  color: var(--navy-900);
  font-size: 0.82rem;
  font-weight: 700;
}
.ck-lead { max-width: 460px; margin: 16px auto 28px; color: var(--body); line-height: 1.7; }


.ck-filings { margin-top: 32px; text-align: center; }
.ck-filings h2 { font-size: 1rem; color: var(--navy-900); }
.ck-filings ul { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 14px; }
.ck-filings a {
  display: block;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  color: var(--navy-800);
  font-size: 0.88rem;
}
.ck-filings a:hover { border-color: var(--navy-600); }

.ck-step { color: var(--muted); font-size: 0.86rem; font-weight: 700; }
.ck-bar { height: 6px; margin: 10px 0 28px; border-radius: 999px; background: var(--navy-100); overflow: hidden; }
.ck-bar span { display: block; height: 100%; border-radius: inherit; background: var(--gold-500); transition: width 0.25s ease; }
.ck-question { font-size: 1.4rem; line-height: 1.4; color: var(--navy-900); }
.ck-question:focus { outline: none; }
.ck-help { margin-top: 10px; color: var(--body); font-size: 0.94rem; }

.ck-options { display: grid; gap: 10px; margin-top: 24px; }
.ck-option,
.ck-extra { display: flex; align-items: center; gap: 12px; cursor: pointer; }
.ck-option {
  min-height: 56px;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 10px;
  color: var(--ink);
  font-weight: 600;
  line-height: 1.45;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.ck-option:hover { border-color: var(--navy-600); }
.ck-option:has(input:checked) { border-color: var(--navy-600); background: var(--navy-50); }
.ck-option:has(input:focus-visible) { outline: 3px solid var(--gold-500); outline-offset: 2px; }
.ck-option input:focus-visible { outline: none; }
.ck-option input,
.ck-extra input { flex: none; width: 20px; height: 20px; accent-color: var(--navy-800); }
.ck-option small { display: block; color: var(--muted); font-size: 0.84rem; font-weight: 400; }
.ck-extra { margin-top: 18px; padding: 4px 16px; color: var(--body); font-size: 0.95rem; }
.ck-extra.is-off { opacity: 0.45; cursor: default; }

.ck-nav { display: flex; justify-content: space-between; gap: 12px; margin-top: 32px; }
.ck-btn { min-width: 120px; }
.ck-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

.ck-results { list-style: none; display: grid; gap: 12px; margin-top: 24px; }
.ck-results li { padding: 18px 20px; border: 1px solid var(--line); border-radius: 10px; }
.ck-results h2 { font-size: 1.05rem; color: var(--navy-800); }
.ck-results p { margin: 6px 0 10px; color: var(--body); font-size: 0.94rem; }
.ck-results a { color: var(--navy-600); font-size: 0.9rem; font-weight: 700; }
.ck-results a:hover { text-decoration: underline; }
.ck-note { margin-top: 22px; color: var(--body); font-size: 0.9rem; }
.ck-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 22px; }
.ck-sub { display: flex; justify-content: center; gap: 8px; margin-top: 14px; }
.ck-sub button { padding: 10px 14px; background: none; color: var(--body); font-size: 0.9rem; }
.ck-sub button:hover { color: var(--navy-800); text-decoration: underline; }
.ck-shared { min-height: 1.5em; color: var(--body); font-size: 0.88rem; text-align: center; overflow-wrap: anywhere; }
.ck-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (max-width: 560px) {
  .ck-page { padding: 92px 0 190px; } /* 아래쪽 상담 버튼(고정)에 가리지 않게 여백을 둔다 */
  .ck { padding: 0 14px; }
  .ck-card { padding: 24px 18px; }
  .ck-intro { padding: 40px 20px; }
  .ck-question { font-size: 1.22rem; }
  .ck-bar { margin-bottom: 22px; }
  .ck-nav .ck-btn { flex: 1; min-width: 0; }
  .ck-actions { grid-template-columns: 1fr; }
}
</style>
