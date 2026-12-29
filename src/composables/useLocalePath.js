import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { hasLocale, localeOfPath, localizedPath, stripLocalePrefix } from '../seo/routeMeta';

// GitHub Pages는 /fbar 를 /fbar/ 로 301 리다이렉트한다. 렌더링된 내부 링크가
// 리다이렉트되는 주소를 가리키면 Google이 슬래시 없는 URL을 따로 색인하므로,
// canonical·sitemap과 같은 후행 슬래시 형태로 맞춘다.
const withSlash = (p) => p.replace(/\/?$/, '/');

// 현재 URL의 로케일에 맞춰 내부 링크 경로를 만들어 준다.
// 템플릿에서 <router-link :to="lp('/faq')"> / <router-link :to="lp('/#services')">
export function useLocalePath() {
  const route = useRoute();
  const currentLocale = computed(() => localeOfPath(route.path));

  const lp = (base) => {
    const [path, hash] = String(base).split('#');
    const out = withSlash(localizedPath(path || '/', currentLocale.value));
    return hash ? `${out}#${hash}` : out;
  };

  // 같은 페이지의 반대 언어 경로 (언어 전환 버튼용). 그 언어판이 없는 페이지는 홈으로 보낸다.
  const switchLocalePath = (targetLocale) => {
    if (!hasLocale(route.path, targetLocale)) return withSlash(localizedPath('/', targetLocale));
    const out = withSlash(localizedPath(stripLocalePrefix(route.path), targetLocale));
    return out + (route.hash || '');
  };

  return { currentLocale, lp, switchLocalePath };
}
