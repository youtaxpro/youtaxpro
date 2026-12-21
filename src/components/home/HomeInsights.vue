<template>
  <section id="insights" class="section insights">
    <!-- 샌프란시스코 마을 배경: 섹션 전체 -->
    <div class="insights-bg" aria-hidden="true">
      <picture>
        <source :srcset="villaAvif" type="image/avif" />
        <source :srcset="villaWebp" type="image/webp" />
        <img :src="villaJpg" :alt="$t('imgAlt.sfSkyline')" loading="lazy" decoding="async" />
      </picture>
    </div>
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Insights</span>
        <h2>{{ locale === 'en' ? 'Recently updated guides' : '최신 미국세금 칼럼' }}</h2>
        <p>
          {{ locale === 'en'
            ? 'Our latest U.S. tax guides for Americans in Korea.'
            : '실무에서 자주 나오는 미국세금 주제를 블로그에 쉽게 풀어 둡니다. 궁금한 주제를 먼저 읽어 보세요.' }}
        </p>
      </div>

      <div :class="['insights-grid', { 'insights-grid--single': locale === 'en' }]">
        <!-- 영문 홈: 한국어 블로그 제목 대신 최근 갱신된 영문 가이드를 보여 준다 -->
        <ul v-if="locale === 'en'" class="post-list">
          <li v-for="g in enGuides" :key="g.path">
            <router-link :to="lp(g.path)" class="post">
              <span class="post-meta">
                <em>Guide</em>
                <time v-if="g.updated" :datetime="g.updated">{{ g.updated.replace(/-/g, '.') }}</time>
              </span>
              <strong>{{ g.title }}</strong>
            </router-link>
          </li>
        </ul>
        <ul v-else class="post-list">
          <li v-for="p in posts" :key="p.link">
            <a :href="p.link" target="_blank" rel="noopener" class="post" @click="track('post')">
              <span class="post-meta">
                <em v-if="p.category">{{ p.category }}</em>
                <time :datetime="p.date">{{ formatDate(p.date) }}</time>
              </span>
              <strong>{{ p.title }}</strong>
            </a>
          </li>
        </ul>

        <!-- 채널(티스토리·네이버·인스타그램)은 한국어라 영문 페이지에서는 보이지 않는다 -->
        <ul v-if="locale !== 'en'" class="channels">
          <li v-for="s in SOCIAL" :key="s.key">
            <a :href="s.url" target="_blank" rel="noopener" :class="['channel', `channel--${s.key}`]" @click="track(s.key)">
              <span class="channel-mark" aria-hidden="true">
                <Instagram v-if="s.key === 'instagram'" :size="20" />
                <template v-else>{{ s.key === 'naver' ? 'N' : 'T' }}</template>
              </span>
              <span class="channel-text">
                <strong>{{ s.label[locale] || s.label.ko }}</strong>
                <small>{{ s.desc[locale] || s.desc.ko }}</small>
                <i>{{ s.handle }}</i>
              </span>
              <ArrowUpRight :size="18" class="channel-arrow" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import { useI18n } from 'vue-i18n';
import { Instagram, ArrowUpRight } from 'lucide-vue-next';
import { SOCIAL } from '../../data/site';
import blog from '../../data/blogPosts.json';
import villaJpg from '../../assets/sanfranvilla.jpg';
import villaWebp from '../../assets/optimized/sanfranvilla.webp';
import villaAvif from '../../assets/optimized/sanfranvilla.avif';
import { gaEvent } from '../../seo/analytics';
import { guidesList } from '../../data/landing';
import { useLocalePath } from '../../composables/useLocalePath';

export default {
  name: 'HomeInsights',
  components: { Instagram, ArrowUpRight },
  setup() {
    const { locale } = useI18n();
    const posts = (blog.posts || []).slice(0, 6);
    // 날짜는 한국 시간 기준(UTC+9)으로 표시 — 새벽에 올린 글이 전날로 보이지 않게
    const formatDate = (iso) => (iso
      ? new Date(new Date(iso).getTime() + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, '.')
      : '');
    const track = (target) => gaEvent('blog_click', { target });
    const { lp } = useLocalePath();
    const enGuides = guidesList('en')
      .slice()
      .sort((a, b) => String(b.updated || '').localeCompare(String(a.updated || '')))
      .slice(0, 6);
    return { locale, posts, enGuides, lp, SOCIAL, formatDate, track, villaJpg, villaWebp, villaAvif };
  },
};
</script>

<style scoped>
/* 샌프란시스코 마을 배경 + 남색 오버레이. 제목은 흰색, 카드는 흰 배경을 유지한다. */
.insights { position: relative; isolation: isolate; background: var(--navy-900); overflow: hidden; }
.insights-bg { position: absolute; inset: 0; z-index: -2; }
.insights-bg img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 60%; }
.insights::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(8, 24, 56, 0.72) 0%, rgba(8, 24, 56, 0.6) 35%, rgba(8, 24, 56, 0.35) 100%);
}
.insights .section-head h2 { color: #fff; }
.insights .section-head p { color: rgba(255, 255, 255, 0.88); }
.insights .section-head .eyebrow { color: var(--gold-500); }

.insights-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 2rem;
  align-items: stretch; /* 오른쪽 채널 카드 높이를 왼쪽 칼럼 목록에 맞춤 */
}

.insights-grid--single { grid-template-columns: minmax(0, 1fr); max-width: 760px; margin: 0 auto; }

.post-list {
  list-style: none;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
}
.post-list li + li { border-top: 1px solid var(--line); }
.post { display: block; padding: 1.05rem 1.4rem; color: var(--ink); transition: background-color 0.15s ease; }
.post:hover { background: var(--navy-50); color: var(--ink); }
.post-meta { display: flex; align-items: center; gap: 0.6rem; font-size: 0.76rem; color: var(--muted); margin-bottom: 0.25rem; }
.post-meta em { font-style: normal; font-weight: 700; color: var(--navy-600); }
.post strong { font-size: 0.98rem; font-weight: 600; line-height: 1.5; }

.channels { list-style: none; display: grid; gap: 1rem; grid-auto-rows: 1fr; }
.channels li { display: flex; }
.channel {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem 1.3rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--ink);
  transition: box-shadow 0.18s ease, transform 0.18s ease;
}
.channel:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); color: var(--ink); }

.channel-mark {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  color: #fff;
  font-weight: 800;
  font-size: 1.15rem;
}
.channel--naver .channel-mark { background: #03c75a; }
.channel--tistory .channel-mark { background: #eb531f; }
.channel--instagram .channel-mark { background: linear-gradient(45deg, #f09433, #dc2743 55%, #bc1888); }

.channel-text { display: flex; flex-direction: column; min-width: 0; }
.channel-text strong { font-size: 1rem; }
.channel-text small { font-size: 0.84rem; color: var(--body); line-height: 1.5; }
.channel-text i { font-style: normal; font-size: 0.76rem; color: var(--muted); margin-top: 0.2rem; }
.channel-arrow { flex: none; margin-left: auto; color: var(--muted); }

@media (max-width: 860px) {
  .insights-grid { grid-template-columns: 1fr; }
  .channels { grid-auto-rows: auto; }
  .insights-bg img { object-position: 68% center; }
}
</style>
