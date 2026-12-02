<template>
  <MainLayout>
    <div class="fq">
      <PageHero
        eyebrow="FAQ"
        :title="$t('faq.title')"
        :lead="locale === 'en'
          ? 'Answers to common U.S. tax questions from Americans in Korea, U.S. residents with Korean assets, and Korean-American families worldwide.'
          : '한국 거주 미국 시민권자·영주권자, 한국 자산이 있는 미국 거주자, 그리고 전 세계 한인 가정이 가장 많이 묻는 미국 세금 질문을 주제별로 모았습니다.'"
      />

      <section class="section">
        <div class="container fq-wrap">
          <div class="fq-main">
            <div class="fq-tools">
              <label class="fq-search">
                <Search :size="18" aria-hidden="true" />
                <input
                  v-model="query"
                  type="search"
                  :placeholder="locale === 'en' ? 'Search questions (e.g. FBAR, gift, child)' : '질문 검색 (예: FBAR, 증여, 자녀)'"
                  :aria-label="locale === 'en' ? 'Search FAQ' : 'FAQ 검색'"
                />
              </label>
              <div class="fq-cats" role="group" :aria-label="locale === 'en' ? 'FAQ categories' : 'FAQ 카테고리'">
                <button type="button" class="fq-cat" :class="{ active: active === 'all' }" :aria-pressed="active === 'all'" @click="select('all')">
                  {{ locale === 'en' ? 'All' : '전체' }} <span>{{ total }}</span>
                </button>
                <button
                  v-for="cat in categories"
                  :key="cat.id"
                  type="button"
                  class="fq-cat"
                  :class="{ active: active === cat.id }"
                  :aria-pressed="active === cat.id"
                  @click="select(cat.id)"
                >
                  {{ cat.title }} <span>{{ cat.items.length }}</span>
                </button>
              </div>
              <p v-if="q" class="fq-result" aria-live="polite">
                {{ locale === 'en' ? `${matchCount} result${matchCount === 1 ? '' : 's'} for "${query.trim()}"` : `"${query.trim()}" 검색 결과 ${matchCount}개` }}
              </p>
            </div>

            <p v-if="!visible.length" class="fq-empty">
              {{ locale === 'en' ? 'No matching questions. Try another word, or ask us directly.' : '일치하는 질문이 없습니다. 다른 단어로 검색하시거나 직접 문의해 주세요.' }}
            </p>

            <section v-for="cat in visible" :id="cat.id" :key="cat.id" class="fq-group">
              <h2 class="fq-group-title">{{ cat.title }}</h2>
              <div class="fq-list">
                <div v-for="item in cat.items" :key="item.key" class="fq-item" :class="{ open: open === item.key }">
                  <h3>
                    <button
                      :id="`fq-q-${item.key}`"
                      type="button"
                      class="fq-q"
                      :aria-expanded="open === item.key"
                      :aria-controls="`fq-a-${item.key}`"
                      @click="open = open === item.key ? null : item.key"
                    >
                      <span class="fq-num">Q{{ item.n }}</span>
                      <span class="fq-q-text">{{ item.q }}</span>
                      <ChevronDown :size="20" class="fq-chev" aria-hidden="true" />
                    </button>
                  </h3>
                  <div v-show="open === item.key" :id="`fq-a-${item.key}`" class="fq-a" role="region" :aria-labelledby="`fq-q-${item.key}`">
                    <p>{{ item.a }}</p>
                    <router-link v-if="item.link" :to="lp(item.link)" class="fq-more">
                      {{ locale === 'en' ? 'Read the full guide →' : '관련 가이드 자세히 보기 →' }}
                    </router-link>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside class="fq-side">
            <div class="fq-box">
              <h3>{{ locale === 'en' ? 'Still have questions?' : '원하는 답을 찾지 못하셨나요?' }}</h3>
              <p>
                {{ locale === 'en'
                  ? 'Tell us your situation and a CPA will get back to you within one business day.'
                  : '상황을 알려 주시면 담당 CPA가 1 영업일 이내에 답변드립니다.' }}
              </p>
              <router-link :to="lp('/contactus')" class="btn btn-gold">{{ $t('nav.contactUs') }}</router-link>
            </div>
            <div class="fq-box fq-box--light">
              <h3>{{ locale === 'en' ? 'Tax guides' : '주제별 가이드' }}</h3>
              <ul>
                <li v-for="g in guides" :key="g.path"><router-link :to="lp(g.path)">{{ g.title }}</router-link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  </MainLayout>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { ChevronDown, Search } from 'lucide-vue-next';
import MainLayout from '../layouts/MainLayout.vue';
import PageHero from '../components/common/PageHero.vue';
import { guidesList } from '../data/landing';
import { faqCategories } from '../data/faq';
import { useLocalePath } from '../composables/useLocalePath';

export default {
  name: 'FAQ',
  components: { MainLayout, PageHero, ChevronDown, Search },
  setup() {
    const { locale } = useI18n();
    const { lp } = useLocalePath();
    const categories = computed(() => {
      let n = 0;
      return faqCategories(locale.value).map((cat) => ({
        ...cat,
        items: cat.items.map((it, i) => ({ ...it, n: ++n, key: `${cat.id}-${i}` })),
      }));
    });
    const total = computed(() => categories.value.reduce((sum, c) => sum + c.items.length, 0));
    const active = ref('all');
    const query = ref('');
    const q = computed(() => query.value.trim().toLowerCase());
    // 검색어가 있으면 카테고리와 관계없이 전체에서 찾는다.
    const visible = computed(() => {
      if (q.value) {
        return categories.value
          .map((cat) => ({
            ...cat,
            items: cat.items.filter((it) => it.q.toLowerCase().includes(q.value) || it.a.toLowerCase().includes(q.value)),
          }))
          .filter((cat) => cat.items.length);
      }
      return active.value === 'all' ? categories.value : categories.value.filter((c) => c.id === active.value);
    });
    const matchCount = computed(() => visible.value.reduce((sum, c) => sum + c.items.length, 0));
    const open = ref(`${faqCategories(locale.value)[0].id}-0`);
    const guides = computed(() => guidesList(locale.value));
    const select = (id) => {
      active.value = id;
      query.value = '';
      const cat = categories.value.find((c) => c.id === id);
      open.value = cat ? cat.items[0].key : null;
      const url = id === 'all' ? location.pathname + location.search : `#${id}`;
      history.replaceState(history.state, '', url);
    };
    onMounted(() => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (categories.value.some((c) => c.id === id)) select(id);
    });
    return { locale, lp, open, categories, visible, total, active, query, q, matchCount, guides, select };
  },
};
</script>

<style scoped>
.fq { width: 100%; background: var(--bg); text-align: left; }
.section { padding: 72px 0 96px; }

.fq-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 2rem;
  align-items: start;
}

.fq-main { display: grid; gap: 2.5rem; min-width: 0; }
.fq-tools { display: grid; gap: 1rem; }
.fq-search {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0 1rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: #fff;
  color: var(--muted);
}
.fq-search:focus-within { border-color: var(--navy-600); }
.fq-search input {
  flex: 1;
  min-width: 0;
  padding: 0.85rem 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 1rem;
}
.fq-result { font-size: 0.9rem; color: var(--muted); }
.fq-empty { padding: 2rem 1.25rem; border: 1px dashed var(--line); border-radius: var(--radius); background: #fff; color: var(--body); text-align: center; }
.fq-cats { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.fq-cat {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  color: var(--ink);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
}
.fq-cat { cursor: pointer; font-family: inherit; line-height: 1.4; }
.fq-cat:hover { border-color: var(--navy-600); color: var(--navy-600); }
.fq-cat.active { background: var(--navy-800); border-color: var(--navy-800); color: #fff; }
.fq-cat.active span { color: var(--gold-500); }
.fq-cat span { color: var(--muted); font-weight: 500; font-size: 0.8rem; }
.fq-group { scroll-margin-top: 96px; }
.fq .fq-group-title { font-size: 1.25rem; font-weight: 800; color: var(--ink); margin-bottom: 0.9rem; }
.fq-list { display: grid; gap: 0.75rem; }
.fq-item {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: border-color 0.15s ease;
}
.fq-item.open { border-color: var(--navy-100); }

.fq-item h3 { font-size: inherit; margin: 0; }
.fq-q {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  width: 100%;
  padding: 1.15rem 1.25rem;
  border-radius: 0;
  background: transparent;
  color: var(--ink);
  text-align: left;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.5;
}
.fq-q:hover { background: var(--navy-50); }
.fq-num {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--navy-800);
  color: var(--gold-500);
  font-size: 0.85rem;
  font-weight: 800;
}
.fq-q-text { flex: 1; }
.fq-chev { flex: none; color: var(--muted); transition: transform 0.2s ease; }
.fq-item.open .fq-chev { transform: rotate(180deg); }

.fq-a { padding: 0 1.25rem 1.3rem calc(1.25rem + 38px + 0.9rem); }
.fq-a p { white-space: pre-line; color: var(--body); font-size: 0.95rem; line-height: 1.8; }
.fq-more { display: inline-block; margin-top: 0.75rem; font-size: 0.9rem; font-weight: 700; color: var(--navy-600); }

.fq-side { display: grid; gap: 1rem; position: sticky; top: 96px; }
.fq-box { padding: 1.5rem; border-radius: var(--radius); background: var(--navy-900); color: #fff; }
.fq .fq-box h3 { font-size: 1.05rem; font-weight: 700; margin-bottom: 0.5rem; color: #fff; }
.fq .fq-box--light h3 { color: var(--ink); }
.fq-box p { font-size: 0.9rem; color: rgba(255, 255, 255, 0.75); margin-bottom: 1.1rem; line-height: 1.65; }
.fq-box .btn { width: 100%; }
.fq-box--light { background: #fff; color: var(--ink); border: 1px solid var(--line); }
.fq-box--light ul { list-style: none; display: grid; gap: 0.55rem; }
.fq-box--light a { font-size: 0.9rem; color: var(--navy-600); font-weight: 600; }

@media (max-width: 960px) {
  .fq-wrap { grid-template-columns: 1fr; }
  .fq-side { position: static; }
}
@media (max-width: 560px) {
  .fq-a { padding-left: 1.25rem; }
  .fq-num { width: 32px; height: 32px; }
}
</style>
