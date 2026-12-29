<template>
  <MainLayout>
    <div v-if="doc" class="lp-page">
      <!-- 상단 헤더 밴드 -->
      <header class="lp-hero">
        <div class="lp-hero-inner">
          <nav class="lp-crumbs" :aria-label="en ? 'Breadcrumb' : '경로'">
            <router-link :to="lp('/')">{{ en ? 'Home' : '홈' }}</router-link>
            <ChevronRight :size="14" aria-hidden="true" />
            <router-link :to="lp('/guides')">{{ en ? 'Guides' : '미국세금 가이드' }}</router-link>
          </nav>
          <h1>{{ doc.h1 }}</h1>
          <p class="lp-lead">{{ doc.lead }}</p>
          <p v-if="doc.reviewNote" class="lp-review">
            <CalendarCheck :size="15" aria-hidden="true" />{{ doc.reviewNote }}
          </p>
        </div>
      </header>

      <div class="lp-shell">
        <!-- 목차: 넓은 화면은 오른쪽 고정, 휴대폰은 본문 위 접이식 -->
        <aside v-if="toc.length > 1" class="lp-toc">
          <details class="lp-toc-box" :open="tocOpen">
            <summary @click.prevent="tocOpen = !tocOpen">
              <ListIcon :size="16" aria-hidden="true" />
              <span>{{ en ? 'On this page' : '이 글의 목차' }}</span>
              <ChevronDown :size="16" class="lp-toc-caret" aria-hidden="true" />
            </summary>
            <ol>
              <li v-for="item in toc" :key="item.id">
                <a :href="`#${item.id}`" @click="onTocClick">{{ item.label }}</a>
              </li>
            </ol>
          </details>
        </aside>

        <article class="lp">
          <template v-for="(sec, i) in doc.sections" :key="i">
          <section :id="`s-${i + 1}`" class="lp-section">
            <h2><span class="lp-num">{{ String(i + 1).padStart(2, '0') }}</span>{{ sec.h }}</h2>
            <template v-for="(block, j) in sec.body" :key="j">
              <p v-if="typeof block === 'string'">{{ block }}</p>

              <ul v-else-if="block.list" class="lp-list">
                <li v-for="(li, k) in block.list" :key="k">{{ li }}</li>
              </ul>

              <div v-else-if="block.table" class="lp-table">
                <div class="lp-table-scroll" tabindex="0">
                  <table>
                    <thead>
                      <tr><th v-for="(h, k) in block.table.headers" :key="k" scope="col">{{ h }}</th></tr>
                    </thead>
                    <tbody>
                      <tr v-for="(row, r) in block.table.rows" :key="r">
                        <td v-for="(cell, c) in row" :key="c">{{ cell }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p v-if="block.table.headers.length > 2" class="lp-swipe" aria-hidden="true">
                  {{ en ? '← Swipe to see the full table →' : '← 표를 옆으로 밀어서 볼 수 있어요 →' }}
                </p>
              </div>

              <div
                v-else-if="block.callout"
                class="lp-callout"
                :class="`lp-callout--${block.callout.tone || 'info'}`"
              >
                <AlertTriangle v-if="block.callout.tone === 'warn'" :size="18" aria-hidden="true" />
                <Info v-else :size="18" aria-hidden="true" />
                <p>{{ block.callout.text }}</p>
              </div>
            </template>
          </section>

          <!-- 신고 대상 진단기 안내 (진단 결과와 이어지는 가이드의 첫 섹션 뒤) -->
          <aside v-if="i === 0 && showCheck" class="lp-check">
            <div>
              <p class="lp-check-title">{{ guideBanner.title }}</p>
              <p>{{ guideBanner.text }}</p>
            </div>
            <router-link :to="lp('/check')" class="btn btn-navy">{{ guideBanner.button }}</router-link>
          </aside>
          </template>

          <section v-if="doc.faq && doc.faq.length" id="faq" class="lp-section">
            <h2><span class="lp-num">Q&amp;A</span>{{ en ? 'FAQ' : '자주 묻는 질문' }}</h2>
            <div class="lp-faq-list">
              <details v-for="(item, i) in doc.faq" :key="i" class="lp-faq">
                <summary>
                  <h3>{{ item.q }}</h3>
                  <Plus :size="18" class="lp-faq-icon" aria-hidden="true" />
                </summary>
                <p>{{ item.a }}</p>
              </details>
            </div>
          </section>

          <aside class="lp-cta">
            <div class="lp-cta-text">
              <h2>{{ doc.cta.title }}</h2>
              <p>{{ doc.cta.text }}</p>
            </div>
            <div class="lp-cta-actions">
              <router-link :to="lp('/contactus')" class="btn btn-gold">
                {{ doc.cta.button }}<ArrowRight :size="18" aria-hidden="true" />
              </router-link>
            </div>
          </aside>

          <nav v-if="doc.related && doc.related.length" class="lp-related" :aria-label="en ? 'Related guides' : '관련 가이드'">
            <p class="lp-related-title">{{ en ? 'Related guides' : '함께 보면 좋은 가이드' }}</p>
            <ul>
              <li v-for="(r, i) in doc.related" :key="i">
                <router-link :to="lp(r.path)">
                  <BookOpen :size="16" aria-hidden="true" />
                  <span>{{ r.label[locale] || r.label.ko }}</span>
                  <ArrowRight :size="16" class="lp-related-arrow" aria-hidden="true" />
                </router-link>
              </li>
            </ul>
          </nav>

          <footer class="lp-foot">
            <p class="lp-disclaimer">{{ doc.disclaimer }}</p>
            <p class="lp-sources-title">{{ en ? 'Sources' : '출처' }}</p>
            <ul class="lp-sources">
              <li v-for="(s, i) in doc.sources" :key="i">
                <a :href="s.url" target="_blank" rel="noopener nofollow">{{ s.label }}</a>
              </li>
            </ul>
          </footer>
        </article>
      </div>
    </div>
  </MainLayout>
</template>

<script>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  ChevronRight, ChevronDown, CalendarCheck, List as ListIcon, Info, AlertTriangle,
  Plus, ArrowRight, BookOpen,
} from 'lucide-vue-next';
import MainLayout from '../layouts/MainLayout.vue';
import { landingDoc } from '../data/landing';
import { guideBanner, guidesWithCheck } from '../data/check';
import { hasLocale } from '../seo/routeMeta';
import { useLocalePath } from '../composables/useLocalePath';

export default {
  name: 'LandingPage',
  components: {
    MainLayout, ChevronRight, ChevronDown, CalendarCheck, ListIcon, Info, AlertTriangle,
    Plus, ArrowRight, BookOpen,
  },
  setup() {
    const route = useRoute();
    const { locale } = useI18n();
    const { lp } = useLocalePath();
    const key = computed(() => route.meta?.seo?.landingKey);
    const doc = computed(() => landingDoc(key.value, locale.value));
    const en = computed(() => locale.value === 'en');
    const showCheck = computed(() => hasLocale('/check', locale.value) && guidesWithCheck.includes(`/${key.value}`));

    const toc = computed(() => {
      if (!doc.value) return [];
      const items = doc.value.sections.map((s, i) => ({ id: `s-${i + 1}`, label: s.h }));
      if (doc.value.faq && doc.value.faq.length) items.push({ id: 'faq', label: en.value ? 'FAQ' : '자주 묻는 질문' });
      return items;
    });

    // 넓은 화면에서는 목차를 펼쳐 두고, 휴대폰에서는 접어 둔다.
    const wide = '(min-width: 1080px)';
    const tocOpen = ref(false);
    let mq;
    const sync = () => { tocOpen.value = mq.matches; };
    onMounted(() => {
      mq = window.matchMedia(wide);
      sync();
      mq.addEventListener?.('change', sync);
    });
    onBeforeUnmount(() => mq?.removeEventListener?.('change', sync));
    const onTocClick = () => { if (mq && !mq.matches) tocOpen.value = false; };

    return { doc, showCheck, guideBanner, locale, en, lp, toc, tocOpen, onTocClick };
  },
};
</script>

<style scoped>
.lp-page {
  width: 100%;
  min-width: 0;
  align-self: stretch;
  background: var(--bg);
}

/* ── 헤더 밴드 ── */
.lp-hero {
  position: relative;
  overflow: hidden;
  padding: 72px 0 0;
  background:
    radial-gradient(120% 140% at 100% 0%, rgba(253, 181, 21, 0.16) 0%, rgba(253, 181, 21, 0) 45%),
    linear-gradient(135deg, var(--navy-950) 0%, var(--navy-800) 60%, var(--navy-600) 100%);
  color: #fff;
}
.lp-hero-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 2.75rem 24px 3rem;
  text-align: left;
}
.lp-crumbs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 1.1rem;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.6);
}
.lp-crumbs a { color: rgba(255, 255, 255, 0.78); font-weight: 500; }
.lp-crumbs a:hover { color: var(--gold-500); }
.lp-hero h1 {
  max-width: 760px;
  font-size: clamp(1.55rem, 1.1rem + 2vw, 2.35rem);
  line-height: 1.3;
  color: #fff;
  margin-bottom: 1rem;
}
.lp-lead {
  max-width: 760px;
  font-size: 1.02rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.86);
}
.lp-review {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 1.25rem;
  padding: 0.35rem 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.82);
  background: rgba(255, 255, 255, 0.06);
}

/* ── 본문 레이아웃 ── */
.lp-shell {
  max-width: 1120px;
  margin: 0 auto;
  padding: 2.5rem 24px 4.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.lp {
  min-width: 0;
  max-width: 780px;
  color: #334155;
  font-size: 1rem;
  line-height: 1.85;
  text-align: left;
}

/* 목차 */
.lp-toc { min-width: 0; text-align: left; }
.lp-toc-box {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.lp-toc-box summary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.9rem 1.1rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--navy-900);
  cursor: pointer;
  list-style: none;
}
.lp-toc-box summary::-webkit-details-marker { display: none; }
.lp-toc-caret { margin-left: auto; color: var(--muted); transition: transform 0.2s ease; }
.lp-toc-box[open] .lp-toc-caret { transform: rotate(180deg); }
.lp-toc-box ol {
  list-style: none;
  counter-reset: toc;
  margin: 0;
  padding: 0 0.6rem 0.8rem;
  border-top: 1px solid var(--line);
  padding-top: 0.6rem;
}
.lp-toc-box li { counter-increment: toc; }
.lp-toc-box a {
  display: flex;
  gap: 0.6rem;
  padding: 0.45rem 0.5rem;
  border-radius: 8px;
  font-size: 0.86rem;
  line-height: 1.45;
  color: var(--body);
}
.lp-toc-box a::before {
  content: counter(toc, decimal-leading-zero);
  flex: none;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--gold-600);
  padding-top: 0.1rem;
}
.lp-toc-box a:hover { background: var(--navy-50); color: var(--navy-800); }

/* 섹션 */
.lp-section {
  margin-bottom: 1.25rem;
  padding: 1.9rem 2rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  scroll-margin-top: 96px;
}
.lp-section h2 {
  display: flex;
  align-items: baseline;
  gap: 0.7rem;
  font-size: 1.3rem;
  line-height: 1.4;
  color: var(--navy-900);
  margin-bottom: 1rem;
}
.lp-num {
  flex: none;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--gold-600);
  padding: 0.15rem 0.5rem;
  border-radius: 6px;
  background: var(--gold-100);
  transform: translateY(-2px);
}
.lp-section p { margin-bottom: 0.85rem; }
.lp-section > p:last-child { margin-bottom: 0; }

.lp-list {
  list-style: none;
  margin: 0.25rem 0 1rem;
  padding: 0;
}
.lp-list li {
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 0.55rem;
}
.lp-list li::before {
  content: '';
  position: absolute;
  left: 0.2rem;
  top: 0.72em;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: var(--gold-500);
  transform: rotate(45deg);
}

/* 신고 대상 진단기 안내 */
.lp-check {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  margin-bottom: 1.25rem;
  padding: 1.25rem 2rem;
  background: var(--gold-100);
  border: 1px solid #fde4b0;
  border-radius: var(--radius);
  font-size: 0.93rem;
  line-height: 1.6;
}
.lp-check-title { font-size: 1.05rem; font-weight: 700; color: var(--navy-900); }
.lp-check .btn { flex: none; }

/* 표 */
.lp-table { margin: 1rem 0 1.25rem; }
.lp-table-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border: 1px solid var(--line);
  border-radius: 12px;
}
.lp-table-scroll:focus-visible { outline-offset: 2px; }
.lp-table table {
  border-collapse: collapse;
  width: 100%;
  font-size: 0.9rem;
  line-height: 1.6;
}
.lp-table th,
.lp-table td {
  padding: 0.75rem 0.9rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--line);
}
.lp-table th {
  background: var(--navy-800);
  color: #fff;
  font-size: 0.84rem;
  white-space: nowrap;
}
.lp-table tbody tr:nth-child(even) td { background: var(--navy-50); }
.lp-table tbody tr:last-child td { border-bottom: none; }
.lp-table td:first-child { font-weight: 600; color: var(--ink); }
.lp-swipe { display: none; }

/* 안내 박스 */
.lp-callout {
  display: flex;
  gap: 0.7rem;
  margin: 1rem 0 1.25rem;
  padding: 1rem 1.1rem;
  border-radius: 12px;
  font-size: 0.93rem;
  line-height: 1.75;
}
.lp-callout svg { flex: none; margin-top: 0.2rem; }
.lp-callout p { margin: 0 !important; }
.lp-callout--info { background: var(--navy-50); border: 1px solid var(--navy-100); color: #1e3a6a; }
.lp-callout--info svg { color: var(--navy-600); }
.lp-callout--warn { background: #fff8eb; border: 1px solid #fde4b0; color: #6b4a07; }
.lp-callout--warn svg { color: var(--gold-600); }

/* FAQ 아코디언 */
.lp-faq-list { display: flex; flex-direction: column; gap: 0.6rem; }
.lp-faq {
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.lp-faq[open] { border-color: var(--navy-100); box-shadow: var(--shadow-sm); }
.lp-faq summary {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.1rem;
  cursor: pointer;
  list-style: none;
}
.lp-faq summary::-webkit-details-marker { display: none; }
.lp-faq h3 {
  flex: 1;
  font-size: 0.98rem;
  line-height: 1.5;
  color: var(--ink);
}
.lp-faq-icon { flex: none; color: var(--navy-600); transition: transform 0.2s ease; }
.lp-faq[open] .lp-faq-icon { transform: rotate(45deg); }
.lp-faq p {
  margin: 0 !important;
  padding: 0 1.1rem 1.1rem;
  font-size: 0.94rem;
  color: var(--body);
}

/* 상담 CTA */
.lp-cta {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  margin: 2rem 0;
  padding: 2rem;
  border-radius: 18px;
  color: #fff;
  background:
    radial-gradient(90% 120% at 100% 0%, rgba(253, 181, 21, 0.18) 0%, rgba(253, 181, 21, 0) 50%),
    linear-gradient(135deg, var(--navy-900) 0%, var(--navy-600) 100%);
  box-shadow: var(--shadow-md);
}
.lp-cta h2 { color: #fff; font-size: 1.3rem; line-height: 1.4; margin-bottom: 0.45rem; }
.lp-cta p { color: rgba(255, 255, 255, 0.84); font-size: 0.95rem; line-height: 1.7; }
.lp-cta-actions { display: flex; flex-wrap: wrap; gap: 0.7rem; }
.lp-cta .btn-gold:hover { color: var(--navy-950); }

/* 관련 가이드 */
.lp-related { margin: 2rem 0; }
.lp-related-title {
  font-weight: 700;
  color: var(--navy-900);
  margin-bottom: 0.75rem;
}
.lp-related ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.6rem;
}
.lp-related a {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  height: 100%;
  padding: 0.85rem 1rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  color: var(--navy-800);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}
.lp-related a svg { flex: none; color: var(--navy-600); }
.lp-related a span { flex: 1; }
.lp-related-arrow { color: var(--muted) !important; transition: transform 0.15s ease; }
.lp-related a:hover { border-color: var(--navy-100); box-shadow: var(--shadow-sm); transform: translateY(-2px); color: var(--navy-800); }
.lp-related a:hover .lp-related-arrow { transform: translateX(3px); color: var(--gold-600) !important; }

/* 면책 · 출처 */
.lp-foot {
  border-top: 1px solid var(--line);
  padding-top: 1.5rem;
  font-size: 0.82rem;
  line-height: 1.7;
  color: var(--muted);
}
.lp-disclaimer { margin-bottom: 1rem; }
.lp-sources-title { font-weight: 700; margin-bottom: 0.35rem; color: var(--body); }
.lp-sources { margin: 0 0 0 1.1rem; }
.lp-sources li { margin-bottom: 0.2rem; overflow-wrap: anywhere; }
.lp-sources a { color: var(--navy-600); text-decoration: underline; text-underline-offset: 2px; }

/* ── 넓은 화면: 본문 + 오른쪽 목차 ── */
@media (min-width: 1080px) {
  .lp-shell {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 260px;
    align-items: start;
    gap: 2.5rem;
  }
  .lp { grid-column: 1; grid-row: 1; max-width: none; }
  .lp-toc { grid-column: 2; grid-row: 1; position: sticky; top: 96px; }
  .lp-toc-box summary { cursor: default; }
  .lp-toc-caret { display: none; }
}

@media (min-width: 720px) {
  .lp-cta { flex-direction: row; align-items: center; justify-content: space-between; padding: 2.25rem 2.5rem; }
  .lp-cta-actions { flex: none; flex-direction: column; }
}

/* ── 휴대폰 ── */
@media (max-width: 640px) {
  .lp-hero { padding-top: 64px; }
  .lp-hero-inner { padding: 1.9rem 16px 2.1rem; }
  .lp-lead { font-size: 0.96rem; line-height: 1.75; }
  .lp-shell { padding: 1.25rem 12px 6rem; gap: 1rem; }
  .lp { font-size: 0.96rem; line-height: 1.8; }
  .lp-section { padding: 1.4rem 1.15rem; border-radius: 12px; }
  .lp-section h2 { font-size: 1.12rem; flex-direction: column; gap: 0.45rem; }
  .lp-num { transform: none; }
  .lp-check { flex-direction: column; align-items: stretch; padding: 1.25rem 1.15rem; border-radius: 12px; }
  .lp-table { margin-left: -0.4rem; margin-right: -0.4rem; }
  .lp-table table { min-width: 520px; font-size: 0.85rem; }
  .lp-table th, .lp-table td { padding: 0.6rem 0.7rem; }
  .lp-swipe { display: block; margin: 0.45rem 0 0 !important; font-size: 0.75rem; color: var(--muted); text-align: center; }
  .lp-cta { padding: 1.6rem 1.25rem; }
  .lp-cta-actions .btn { flex: 1 1 100%; }
  .lp-related ul { grid-template-columns: 1fr; }
}
</style>
