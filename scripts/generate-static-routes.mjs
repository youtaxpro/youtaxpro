// vite build 이후 실행.
// GitHub Pages에는 SPA 리라이트 기능이 없어서 /fbar 같은 경로를 직접 열면
// 서버가 먼저 HTTP 404를 반환한다(구글 색인 도구가 이를 거부함).
// 각 라우트 × 로케일(ko/en)에 대해 정적 HTML을 만들어 HTTP 200 + per-page
// 메타태그(title/description/canonical/hreflang) 를 제공한다.
//   ko:  dist/<path>/index.html          (예: /, /fbar/)
//   en:  dist/en/<path>/index.html       (예: /en/, /en/fbar/)
// SPA는 그대로 부팅되어 해당 라우트를 렌더링한다. sitemap.xml 도 여기서 생성.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  routeSeo,
  LOCALES,
  canonicalFor,
  alternatesFor,
  localizedPath,
  hasLocale,
} from '../src/seo/routeMeta.js';
import { i18n } from '../src/i18n/index.js';
import { landingDoc, landingPages, guidesList } from '../src/data/landing/index.js';
import { CONTACT, SOCIAL } from '../src/data/site.js';
import { serviceGroups, serviceSteps, servicesCopy } from '../src/data/services.js';
import { about } from '../src/data/about.js';
import { faqCategories, faqItems } from '../src/data/faq.js';
import { checkIntro, filingLinks, guideBanner, guidesWithCheck } from '../src/data/check.js';

const SITE = 'https://youtaxpro.com';
let blogPosts = [];
try {
  blogPosts = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'blogPosts.json'), 'utf8')).posts || [];
} catch { /* 없으면 생략 */ }

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const template = readFileSync(join(distDir, 'index.html'), 'utf8');

// FAQ 페이지에 FAQPage 구조화 데이터를 주입한다. 내용은 src/data/faq.js 를 그대로 사용.
function faqPageJsonLd(locale) {
  const items = faqItems(locale);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: String(it.a).replace(/\s*[•‧·]\s*/g, ' ').replace(/\s+/g, ' ').trim(),
      },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

// 랜딩 페이지 FAQ → FAQPage 스키마
function landingFaqJsonLd(landingKey, locale) {
  const doc = landingDoc(landingKey, locale);
  if (!doc || !Array.isArray(doc.faq) || !doc.faq.length) return '';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: doc.faq.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: String(it.a).replace(/\s+/g, ' ').trim() },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

// 가이드 페이지: Article + BreadcrumbList 스키마
function landingArticleJsonLd(route, locale) {
  const doc = landingDoc(route.landingKey, locale);
  const page = landingPages[route.landingKey];
  if (!doc || !page) return '';
  const url = canonicalFor(route.path, locale);
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: doc.h1,
    description: route.description[locale] || route.description.ko,
    inLanguage: locale,
    mainEntityOfPage: url,
    image: `${SITE}/preview-image.jpg`,
    ...(page.updated ? { dateModified: `${page.updated}T00:00:00+09:00` } : {}),
    author: {
      '@type': 'Person',
      name: locale === 'en' ? 'Ahreum Im, CPA' : '임아름',
      jobTitle: locale === 'en' ? 'Certified Public Accountant (California)' : '미국공인회계사 (캘리포니아주)',
      '@id': `${SITE}/about/#person`,
      url: canonicalFor('/about', locale),
    },
    publisher: { '@id': `${SITE}/#business` },
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'en' ? 'Home' : '홈', item: canonicalFor('/', locale) },
      { '@type': 'ListItem', position: 2, name: locale === 'en' ? 'Guides' : '가이드', item: canonicalFor('/guides', locale) },
      { '@type': 'ListItem', position: 3, name: doc.h1, item: url },
    ],
  };
  return [article, crumbs].map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n    ');
}

// CPA 프로필 페이지: ProfilePage + Person 스키마 (가이드 Article 의 author 와 같은 @id)
function aboutJsonLd(locale) {
  const en = locale === 'en';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/about/#person`,
      name: en ? 'Ahreum Im' : '임아름',
      alternateName: en ? '임아름' : 'Ahreum Im',
      honorificSuffix: 'CPA',
      jobTitle: en ? 'Certified Public Accountant (California)' : '미국공인회계사 (캘리포니아주)',
      url: canonicalFor('/about', locale),
      image: `${SITE}/preview-image.jpg`,
      worksFor: { '@id': `${SITE}/#business` },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of California, Berkeley' },
      memberOf: [
        { '@type': 'Organization', name: 'American Institute of Certified Public Accountants (AICPA)' },
        { '@type': 'Organization', name: 'California Society of CPAs (CalCPA)' },
      ],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'Certified Public Accountant (California)',
      },
      knowsAbout: ['U.S. individual income tax', 'FBAR', 'FATCA Form 8938', 'Streamlined Filing Compliance Procedures', 'Foreign Earned Income Exclusion', 'PFIC', 'U.S. expatriation tax'],
      knowsLanguage: ['ko', 'en'],
      sameAs: SOCIAL.map((s) => s.url),
    },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

// 서비스 안내 페이지: 서비스 목록(ItemList) 스키마
function servicesJsonLd(locale) {
  const items = serviceGroups.flatMap((g) => g.items);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: servicesCopy.h1[locale],
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.title[locale],
      url: canonicalFor(it.to, locale),
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

// 가이드 목록 페이지: CollectionPage(가이드 ItemList) + BreadcrumbList 스키마
function guidesJsonLd(route, locale) {
  const en = locale === 'en';
  const url = canonicalFor('/guides', locale);
  const page = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: (route.title[locale] || route.title.ko).split(' | ')[0],
    description: route.description[locale] || route.description.ko,
    url,
    inLanguage: locale,
    isPartOf: { '@id': `${SITE}/#website` },
    publisher: { '@id': `${SITE}/#business` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: guidesList(locale).map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: g.title,
        url: canonicalFor(g.path, locale),
      })),
    },
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: en ? 'Home' : '홈', item: canonicalFor('/', locale) },
      { '@type': 'ListItem', position: 2, name: en ? 'Guides' : '가이드', item: url },
    ],
  };
  return [page, crumbs].map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n    ');
}

// 신고 대상 진단기: WebApplication + BreadcrumbList 스키마
function checkJsonLd(route, locale) {
  const url = canonicalFor(route.path, locale);
  const name = route.title[locale].split(' | ')[0];
  const app = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description: route.description[locale],
    url,
    inLanguage: locale,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    publisher: { '@id': `${SITE}/#business` },
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: canonicalFor('/', locale) },
      { '@type': 'ListItem', position: 2, name, item: url },
    ],
  };
  return [app, crumbs].map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n    ');
}

function webSiteJsonLd(locale) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: canonicalFor('/', locale),
    name: 'Berkeley U.S. Tax Advisors',
    alternateName: ['버클리유에스택스어드바이저', 'youtaxpro'],
    inLanguage: locale,
    publisher: { '@id': `${SITE}/#business` },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

// --- 정적 본문 -------------------------------------------------------
// SPA는 <div id="app"> 가 비어 있어 JS를 실행하지 않는 크롤러(네이버 등)는 본문을 못 읽는다.
// 화면에 렌더링되는 것과 같은 내용을 단순 HTML로 미리 넣어 둔다. 앱이 마운트되면 교체된다.
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const href = (basePath, locale) => canonicalFor(basePath, locale).replace(SITE, '');

function blockHtml(block) {
  if (typeof block === 'string') return `<p>${esc(block)}</p>`;
  if (block.list) return `<ul>${block.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>`;
  if (block.callout) return `<p><strong>${esc(block.callout.text)}</strong></p>`;
  if (block.table) {
    const head = `<tr>${block.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>`;
    const rows = block.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
    return `<table>${head}${rows}</table>`;
  }
  return '';
}

function guideLinksHtml(locale) {
  return `<ul>${guidesList(locale)
    .map((g) => `<li><a href="${href(g.path, locale)}">${esc(g.title)}</a> — ${esc(g.summary)}</li>`)
    .join('')}</ul>`;
}

function bodyHtml(route, locale) {
  const en = locale === 'en';
  const msg = i18n.global.getLocaleMessage(locale);
  const parts = [];

  if (route.landingKey) {
    const doc = landingDoc(route.landingKey, locale);
    parts.push(`<h1>${esc(doc.h1)}</h1>`, `<p>${esc(doc.lead)}</p>`);
    const showCheck = hasLocale('/check', locale) && guidesWithCheck.includes(route.path);
    doc.sections.forEach((sec, i) => {
      parts.push(`<h2>${esc(sec.h)}</h2>`, ...sec.body.map(blockHtml));
      if (i === 0 && showCheck) {
        parts.push(`<p>${esc(guideBanner.title)} ${esc(guideBanner.text)} <a href="${href('/check', locale)}">${esc(guideBanner.button)}</a></p>`);
      }
    });
    if (doc.faq?.length) {
      parts.push(`<h2>${en ? 'FAQ' : '자주 묻는 질문'}</h2>`);
      for (const f of doc.faq) parts.push(`<h3>${esc(f.q)}</h3>`, `<p>${esc(f.a)}</p>`);
    }
    parts.push(`<h2>${en ? 'Related guides' : '관련 가이드'}</h2>`, guideLinksHtml(locale));
  } else if (route.path === '/') {
    parts.push(
      `<h1>${en ? 'U.S. tax filing for Americans living in Korea' : '한국 거주 미국 시민권자·영주권자를 위한 미국세무·미국세금 신고'}</h1>`,
      `<p>${esc(route.description[locale])}</p>`,
      ...(hasLocale('/check', locale) ? [`<p><a href="${href('/check', locale)}">신고 대상 1분 확인</a></p>`] : []),
      `<h2>${en ? 'Services' : '서비스 안내'}</h2>`,
      `<ul>${Array.from({ length: 8 }, (_, i) => `<li>${esc(msg.services[`service${i + 1}`].items[0])}</li>`).join('')}</ul>`,
      `<h2>${en ? 'U.S. tax guides' : '주제별 미국세금 가이드'}</h2>`,
      guideLinksHtml(locale),
      `<h2>${esc(msg.profile.name)} — ${esc(msg.profile.title)}</h2>`,
      `<p>${esc(msg.profile.sections.intro.content)} ${esc(msg.profile.sections.experience.content)}</p>`,
    );
    // 블로그 글은 한국어라 영문 홈에는 넣지 않는다(영문 가이드 목록은 위에 이미 있다).
    if (blogPosts.length && !en) {
      parts.push(
        `<h2>${en ? 'Latest columns' : '최신 미국세금 칼럼'}</h2>`,
        `<ul>${blogPosts.slice(0, 6).map((p) => `<li><a href="${esc(p.link)}">${esc(p.title)}</a></li>`).join('')}</ul>`,
      );
    }
  } else if (route.path === '/check') {
    parts.push(
      `<h1>${esc(checkIntro.title)}</h1>`,
      `<p>${esc(checkIntro.lead)}</p>`,
      `<h2>${esc(checkIntro.filingsTitle)}</h2>`,
      `<ul>${filingLinks.map((f) => `<li><a href="${href(f.to, locale)}">${esc(f.title)}</a></li>`).join('')}</ul>`,
    );
  } else if (route.path === '/services') {
    parts.push(`<h1>${esc(servicesCopy.h1[locale])}</h1>`, `<p>${esc(servicesCopy.lead[locale])}</p>`);
    for (const g of serviceGroups) {
      parts.push(
        `<h2>${esc(g.title[locale])}</h2>`,
        `<ul>${g.items.map((it) => `<li><a href="${href(it.to, locale)}">${esc(it.title[locale])}</a> — ${esc(it.desc[locale])}</li>`).join('')}</ul>`,
      );
    }
    parts.push(
      `<h2>${esc(servicesCopy.worldwide.title[locale])}</h2>`,
      `<p>${esc(servicesCopy.worldwide.text[locale])}</p>`,
      `<h2>${esc(servicesCopy.stepsTitle[locale])}</h2>`,
      `<ol>${serviceSteps.map((st) => `<li><strong>${esc(st.title[locale])}</strong> — ${esc(st.text[locale])}</li>`).join('')}</ol>`,
      `<p>${esc(servicesCopy.feeNote[locale])}</p>`,
    );
  } else if (route.path === '/about') {
    const a = about[locale];
    parts.push(
      `<h1>${esc(a.h1)}</h1>`,
      `<p><strong>${esc(a.name)} (${esc(a.nameAlt)})</strong> — ${esc(a.title)}</p>`,
      `<p>${esc(a.lead)}</p>`,
      `<h2>${esc(a.factsTitle)}</h2>`,
      `<ul>${a.facts.map((f) => `<li><strong>${esc(f[0])}</strong>: ${esc(f[1])}</li>`).join('')}</ul>`,
    );
    for (const sec of a.sections) {
      parts.push(`<h2>${esc(sec.h)}</h2>`, ...(sec.body || []).map((p) => `<p>${esc(p)}</p>`));
      if (sec.list) parts.push(`<ul>${sec.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>`);
    }
    parts.push(
      `<p><a href="${href('/services', locale)}">${esc(a.servicesLink)}</a> · <a href="${href('/guides', locale)}">${esc(a.guidesLink)}</a></p>`,
    );
  } else if (route.path === '/faq') {
    parts.push(`<h1>${esc(msg.faq.title)}</h1>`);
    for (const cat of faqCategories(locale)) {
      parts.push(`<h2>${esc(cat.title)}</h2>`);
      for (const it of cat.items) parts.push(`<h3>${esc(it.q)}</h3>`, `<p>${esc(it.a)}</p>`);
    }
  } else {
    parts.push(`<h1>${esc((route.title[locale] || route.title.ko).split(' | ')[0])}</h1>`, `<p>${esc(route.description[locale])}</p>`);
    if (route.path === '/guides') parts.push(guideLinksHtml(locale));
  }

  parts.push(
    `<h2>${en ? 'Contact' : '상담 문의'}</h2>`,
    `<p>${esc(msg.footer.companyName)} · ${esc(msg.footer.address)} · <a href="${CONTACT.phoneHref}">${CONTACT.phoneDisplay}</a> · <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>`,
    `<p><a href="${href('/', locale)}">${en ? 'Home' : '홈'}</a> · <a href="${href('/about', locale)}">${en ? 'About the CPA' : 'CPA 프로필'}</a> · <a href="${href('/services', locale)}">${en ? 'Services' : '서비스 안내'}</a> · <a href="${href('/guides', locale)}">${en ? 'Guides' : '가이드'}</a> · <a href="${href('/faq', locale)}">FAQ</a> · <a href="${href('/contactus', locale)}">${en ? 'Contact' : '문의하기'}</a>${en ? '' : ` · ${SOCIAL.map((s) => `<a href="${s.url}">${esc(s.label[locale])}</a>`).join(' · ')}`}</p>`,
  );
  return `<div class="prerender">${parts.join('')}</div>`;
}

// $ 등 특수문자를 안전하게 넣기 위해 문자열이 아닌 함수 치환을 사용한다.
function replaceAttr(html, regex, value) {
  return html.replace(regex, (_m, pre, post) => pre + value + post);
}

function hreflangTags(basePath) {
  return alternatesFor(basePath)
    .map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
    .join('\n    ');
}

// index.html 의 AccountingService(#business) 스키마는 한국어로 적혀 있다.
// 영문 페이지에서는 같은 업체 정보를 영어로 바꿔 넣는다(@id 는 그대로 두어 같은 업체로 묶이게).
const BUSINESS_LD_RE = /<script type="application\/ld\+json">\s*(\{[\s\S]*?"@type":\s*"AccountingService"[\s\S]*?\})\s*<\/script>/;
function englishBusinessLd(html) {
  const m = html.match(BUSINESS_LD_RE);
  if (!m) return html;
  const data = JSON.parse(m[1]);
  Object.assign(data, {
    alternateName: ['Berkeley U.S. Tax Advisors Co., Ltd.', '주식회사 버클리유에스택스어드바이저'],
    description:
      'U.S. tax filing for American citizens and green card holders living in Korea. A California CPA handles FBAR, FATCA, PFIC, exit tax, foreign asset reporting and double taxation.',
    url: canonicalFor('/', 'en'),
    address: {
      ...data.address,
      streetAddress: 'Ste 201, 573 Samseong-ro',
      addressLocality: 'Gangnam-gu',
      addressRegion: 'Seoul',
    },
    areaServed: [
      { '@type': 'Country', name: 'South Korea' },
      { '@type': 'Country', name: 'United States' },
    ],
    founder: {
      ...data.founder,
      name: 'Ahreum Im',
      jobTitle: 'Certified Public Accountant (California)',
    },
  });
  const ld = `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
  return html.replace(BUSINESS_LD_RE, () => ld);
}

function applyMeta(html, route, locale) {
  const title = route.title[locale] || route.title.ko;
  const description = route.description[locale] || route.description.ko;
  const canonical = canonicalFor(route.path, locale);

  let out = html.replace(/<html lang="[^"]*"/, `<html lang="${locale}"`);
  if (locale === 'en') out = englishBusinessLd(out);
  // 템플릿에 박혀 있던 기본 hreflang 링크 제거 (아래에서 페이지별로 다시 주입)
  out = out.replace(/[ \t]*<link rel="alternate" hreflang="[^"]*"[^>]*>\n?/g, '');
  out = out.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`);
  out = replaceAttr(out, /(<meta name="title" content=")[^"]*(")/, title);
  out = replaceAttr(out, /(<meta name="description" content=")[^"]*(")/, description);
  out = replaceAttr(out, /(<meta property="og:title" content=")[^"]*(")/, title);
  out = replaceAttr(out, /(<meta property="og:description" content=")[^"]*(")/, description);
  out = replaceAttr(out, /(<meta property="og:url" content=")[^"]*(")/, canonical);
  out = replaceAttr(out, /(<meta name="twitter:title" content=")[^"]*(")/, title);
  out = replaceAttr(out, /(<meta name="twitter:description" content=")[^"]*(")/, description);
  out = replaceAttr(out, /(<meta name="twitter:url" content=")[^"]*(")/, canonical);
  out = replaceAttr(out, /(<link rel="canonical" href=")[^"]*(")/, canonical);

  const head = [
    hreflangTags(route.path),
    `<meta property="og:locale" content="${locale === 'en' ? 'en_US' : 'ko_KR'}" />`,
  ];
  if (route.path === '/faq') head.push(faqPageJsonLd(locale));
  if (route.landingKey) {
    const s = landingFaqJsonLd(route.landingKey, locale);
    if (s) head.push(s);
    const a = landingArticleJsonLd(route, locale);
    if (a) head.push(a);
  }
  if (route.path === '/check') head.push(checkJsonLd(route, locale));
  if (route.path === '/about') head.push(aboutJsonLd(locale));
  if (route.path === '/services') head.push(servicesJsonLd(locale));
  if (route.path === '/guides') head.push(guidesJsonLd(route, locale));
  if (route.path === '/') head.push(webSiteJsonLd(locale));
  out = out.replace('<div id="app"></div>', () => `<div id="app">${bodyHtml(route, locale)}</div>`);
  return out.replace('</head>', () => `  ${head.filter(Boolean).join('\n    ')}\n  </head>`);
}

function outFileFor(basePath, locale) {
  const p = localizedPath(basePath, locale); // '/', '/en', '/fbar', '/en/fbar'
  const rel = p === '/' ? '' : p.replace(/^\//, '');
  return join(distDir, rel, 'index.html');
}

let count = 0;
for (const locale of LOCALES) {
  const pages = routeSeo.filter((r) => hasLocale(r.path, locale));
  for (const route of pages) {
    const file = outFileFor(route.path, locale);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, applyMeta(template, route, locale), 'utf8');
    count += 1;
  }
  console.log(`  ✓ ${locale}: ${pages.length} pages`);
}

// --- sitemap.xml (ko + en, hreflang 대체 링크 포함) ---
// lastmod: 가이드는 landingPages[].updated, 가이드 목록은 그중 가장 최근,
// 홈은 가이드·최신 칼럼(블로그 RSS) 중 가장 최근, 나머지는 routeSeo[].updated.
const maxDate = (dates) => dates.filter(Boolean).sort().pop();
const latestGuideUpdate = maxDate(Object.values(landingPages).map((p) => p.updated));
const kstDate = (iso) => {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? null : new Date(t + 9 * 3600 * 1000).toISOString().slice(0, 10);
};
const latestPostDate = maxDate(blogPosts.slice(0, 6).map((p) => kstDate(p.date)));
function lastmodFor(route) {
  if (route.landingKey) return landingPages[route.landingKey]?.updated;
  if (route.path === '/guides') return latestGuideUpdate;
  if (route.path === '/') return maxDate([latestGuideUpdate, latestPostDate]);
  return route.updated;
}
const XHTML_NS = 'xmlns:xhtml="http://www.w3.org/1999/xhtml"';
const urls = [];
for (const route of routeSeo) {
  for (const locale of LOCALES.filter((l) => hasLocale(route.path, l))) {
    const alts = alternatesFor(route.path)
      .filter((a) => a.hreflang !== 'x-default')
      .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
      .join('\n');
    const updated = lastmodFor(route);
    urls.push(
      `  <url>\n    <loc>${canonicalFor(route.path, locale)}</loc>\n${alts ? `${alts}\n` : ''}` +
        (updated ? `    <lastmod>${updated}</lastmod>\n` : '') +
        `    <changefreq>${route.path === '/' ? 'daily' : 'monthly'}</changefreq>\n  </url>`
    );
  }
}
writeFileSync(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ${XHTML_NS}>\n${urls.join('\n')}\n</urlset>\n`,
  'utf8'
);

// --- llms.txt (AI 검색엔진·에이전트용 사이트 요약) ---
// https://llmstxt.org 형식. 페이지 목록은 routeSeo 에서 만들어 항상 사이트와 일치시킨다.
const llmsLine = (r, locale) =>
  `- [${(r.title[locale] || r.title.ko).split(' | ')[0]}](${canonicalFor(r.path, locale)}): ${r.description[locale] || r.description.ko}`;
const byPath = Object.fromEntries(routeSeo.map((r) => [r.path, r]));
const servicePaths = ['/services', '/tax-return', '/fatca', '/amended-return', '/irs-notice', '/nonresident'];
const companyPaths = ['/about', '/faq', '/contactus'];
const guidePaths = routeSeo
  .map((r) => r.path)
  .filter((p) => p !== '/' && p !== '/privacy' && !servicePaths.includes(p) && !companyPaths.includes(p));
const section = (title, paths, locale) => `## ${title}\n\n${paths.filter((p) => hasLocale(p, locale)).map((p) => llmsLine(byPath[p], locale)).join('\n')}\n`;
const llms = `# Berkeley U.S. Tax Advisors (버클리유에스택스어드바이저)

> U.S. tax filing for American citizens and green card holders living in Korea, handled by a California CPA in Gangnam, Seoul. 한국 거주 미국 시민권자·영주권자를 위한 미국 세금 신고 전문 사무소입니다.

- CPA: Ahreum Im (임아름), Certified Public Accountant (California); AICPA and CalCPA member; 10+ years in U.S. individual tax; 5,000+ individual returns prepared
- Office: ${i18n.global.getLocaleMessage('en').footer.address}
- Phone: +82-10-5909-4868 · Email: ${CONTACT.email}
- Languages: Korean, English
- Fees are quoted after a consultation, before work begins. They are not published on the site.
- Content is general information, not tax advice. Each guide lists its IRS or FinCEN sources.

${section('Services (Korean)', servicePaths, 'ko')}
${section('Tax guides (Korean)', guidePaths, 'ko')}
${section('About and contact (Korean)', companyPaths, 'ko')}
${section('Services (English)', servicePaths, 'en')}
${section('Tax guides (English)', guidePaths, 'en')}
${section('About and contact (English)', companyPaths, 'en')}
## Optional

${SOCIAL.map((s) => `- [${s.label.en}](${s.url}): ${s.desc.en}`).join('\n')}
`;
writeFileSync(join(distDir, 'llms.txt'), llms, 'utf8');

console.log(`[generate-static-routes] ${count} pages + sitemap.xml + llms.txt written`);
