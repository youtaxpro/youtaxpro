<template>
  <MainLayout>
    <div class="sv-page">
    <!-- 그랜드캐니언(호스슈 벤드) 배경 + 밝은 오버레이 -->
    <picture class="sv-bg" aria-hidden="true">
      <source :srcset="canyonAvif" type="image/avif" />
      <source :srcset="canyonWebp" type="image/webp" />
      <img :src="canyonJpg" :alt="$t('imgAlt.grandCanyon')" decoding="async" />
    </picture>
    <div class="sv">
      <header class="sv-header">
        <h1>{{ t(copy.h1) }}</h1>
        <p class="sv-lead">{{ t(copy.lead) }}</p>
      </header>

      <section v-for="(group, i) in groups" :key="i" class="sv-group">
        <h2>{{ t(group.title) }}</h2>
        <ul class="sv-list">
          <li v-for="item in group.items" :key="item.to">
            <router-link :to="lp(item.to)" class="sv-card">
              <h3>{{ t(item.title) }}</h3>
              <p>{{ t(item.desc) }}</p>
              <span class="sv-more">{{ t(copy.more) }} →</span>
            </router-link>
          </li>
        </ul>
      </section>

      <section class="sv-world">
        <Globe2 :size="28" class="sv-world-icon" aria-hidden="true" />
        <div>
          <h2>{{ t(copy.worldwide.title) }}</h2>
          <p>{{ t(copy.worldwide.text) }}</p>
          <ul class="sv-world-places">
            <li v-for="place in t(copy.worldwide.places)" :key="place">{{ place }}</li>
          </ul>
        </div>
      </section>

      <section class="sv-group">
        <h2>{{ t(copy.stepsTitle) }}</h2>
        <ol class="sv-steps">
          <li v-for="(step, i) in steps" :key="i">
            <span class="sv-step-no">{{ i + 1 }}</span>
            <div>
              <h3>{{ t(step.title) }}</h3>
              <p>{{ t(step.text) }}</p>
            </div>
          </li>
        </ol>
        <p class="sv-fee">{{ t(copy.feeNote) }}</p>
      </section>

      <aside class="sv-cta">
        <h2>{{ t(copy.ctaTitle) }}</h2>
        <p>{{ t(copy.ctaText) }}</p>
        <router-link :to="lp('/contactus')" class="sv-cta-btn">{{ t(copy.ctaButton) }}</router-link>
      </aside>
    </div>
    </div>
  </MainLayout>
</template>

<script>
import { useI18n } from 'vue-i18n';
import { Globe2 } from 'lucide-vue-next';
import MainLayout from '../layouts/MainLayout.vue';
import { useLocalePath } from '../composables/useLocalePath';
import { serviceGroups, serviceSteps, servicesCopy } from '../data/services';
import canyonJpg from '../assets/grand_canyon.jpg';
import canyonWebp from '../assets/optimized/grand_canyon.webp';
import canyonAvif from '../assets/optimized/grand_canyon.avif';

export default {
  name: 'Services',
  components: { MainLayout, Globe2 },
  setup() {
    const { locale } = useI18n();
    const { lp } = useLocalePath();
    const t = (v) => v[locale.value] || v.ko;
    return { groups: serviceGroups, steps: serviceSteps, copy: servicesCopy, t, lp, canyonJpg, canyonWebp, canyonAvif };
  },
};
</script>

<style scoped>
.sv-page {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  clip-path: inset(0); /* 화면에 고정된 배경 사진을 이 영역 안에서만 보이게 */
  width: 100%;
  align-self: stretch;
  padding: 120px 0 4rem;
  background: #061735;
}
/* 페이지가 세로로 길어서, 사진은 화면에 고정해 스크롤해도 전체 구도가 보이게 */
.sv-bg { position: fixed; inset: 0; z-index: -2; }
.sv-bg img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 48%; }
/* 어두운 남색 오버레이: 사진 위의 제목·설명은 흰 글씨로 */
.sv-page::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(6, 23, 53, 0.72) 0%, rgba(6, 23, 53, 0.6) 50%, rgba(6, 23, 53, 0.72) 100%);
}

.sv {
  max-width: 980px;
  margin: 0 auto;
  padding: 0 1.25rem;
  text-align: left;
}

.sv-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.sv-header h1 {
  font-size: 1.9rem;
  color: #fff;
  margin-bottom: 0.7rem;
}

.sv-lead {
  max-width: 680px;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.98rem;
  line-height: 1.7;
}

.sv-group {
  margin-bottom: 2.5rem;
}

.sv-world {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  margin-bottom: 2.5rem;
  padding: 1.5rem;
  background: #fff;
  border: 1px solid var(--line);
  border-left: 4px solid var(--gold-500);
  border-radius: 14px;
  box-shadow: var(--shadow-sm);
}
.sv-world-icon { flex: none; color: var(--navy-600); margin-top: 0.1rem; }
.sv-world h2 { font-size: 1.15rem; color: var(--navy-900); margin: 0 0 0.5rem; }
.sv-world p { font-size: 0.93rem; line-height: 1.7; color: var(--body); margin: 0 0 0.9rem; }
.sv-world-places { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 0.4rem; }
.sv-world-places li {
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  background: var(--navy-50);
  color: var(--navy-800);
  font-size: 0.8rem;
  font-weight: 600;
}
@media (max-width: 600px) {
  .sv-world { flex-direction: column; gap: 0.6rem; padding: 1.25rem; }
}

.sv-group > h2 {
  font-size: 1.2rem;
  color: #fff;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid rgba(255, 255, 255, 0.25);
  margin: 0 0 1rem;
}

.sv-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.sv-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.25rem;
  text-decoration: none;
  color: #2d3748;
  transition: box-shadow 0.15s ease, transform 0.15s ease, border-color 0.15s ease;
}

.sv-card:hover {
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1);
  transform: translateY(-3px);
  border-color: #c7d2fe;
}

.sv-card h3 {
  font-size: 1.02rem;
  color: #0f172a;
  line-height: 1.4;
  margin: 0 0 0.5rem;
}

.sv-card p {
  flex: 1;
  font-size: 0.88rem;
  line-height: 1.6;
  color: #475569;
  margin: 0 0 0.9rem;
}

.sv-more {
  font-size: 0.83rem;
  font-weight: 700;
  color: #0047ab;
}

.sv-steps {
  list-style: none;
  padding: 0;
  margin: 0 0 1.25rem;
  display: grid;
  gap: 0.75rem;
}

.sv-steps li {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  background: #f7f8fb;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1rem 1.1rem;
}

.sv-step-no {
  flex: none;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: #0b2d63;
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sv-steps h3 {
  font-size: 1rem;
  color: #0f172a;
  margin: 0 0 0.2rem;
}

.sv-steps p {
  font-size: 0.9rem;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}

.sv-fee {
  font-size: 0.9rem;
  color: #475569;
  background: #fff4d6;
  border-radius: 10px;
  padding: 0.85rem 1rem;
  margin: 0;
}

.sv-cta {
  background: #0b2d63;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 14px;
  padding: 2rem 1.5rem;
  text-align: center;
}

.sv-cta h2 {
  color: #fff;
  font-size: 1.3rem;
  margin: 0 0 0.5rem;
}

.sv-cta p {
  color: #dbe4f3;
  margin: 0 0 1.2rem;
}

.sv-cta-btn {
  display: inline-block;
  background: #fdb515;
  color: #061735;
  font-weight: 700;
  padding: 0.7rem 1.4rem;
  border-radius: 10px;
  text-decoration: none;
}

@media (max-width: 600px) {
  .sv-page {
    padding-top: 90px;
  }

  .sv-header h1 {
    font-size: 1.6rem;
  }
}
</style>
