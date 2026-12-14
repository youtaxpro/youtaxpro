// 라우트별 SEO 메타데이터.
// 라우터(src/router/index.js)와 빌드 후 정적 페이지 생성 스크립트
// (scripts/generate-static-routes.mjs)가 함께 사용하므로 Vue 의존성이 없어야 한다.

export const SITE_URL = 'https://youtaxpro.com';
export const SITE_NAME = 'Berkeley U.S. Tax Advisors';

// 정적 HTML 생성 시 사용할 기본 언어
export const DEFAULT_LOCALE = 'ko';

export const routeSeo = [
  {
    path: '/',
    name: 'Home',
    title: {
      ko: '미국세무·미국세금 신고 전문 CPA | 버클리유에스택스',
      en: 'U.S. Tax Filing for Americans in Korea | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국 거주 미국 시민권자·영주권자 미국세무·미국세금 신고 전문. 캘리포니아 CPA가 FBAR·FATCA·해외자산 신고를 처리합니다.',
      en: 'U.S. tax filing for American citizens and green card holders living in Korea. A California CPA handles FBAR, FATCA, PFIC, Exit Tax and double-taxation issues.',
    },
  },
  {
    path: '/faq',
    name: 'FAQ',
    updated: '2026-12-07', // 내용을 고칠 때마다 갱신 (sitemap lastmod)
    title: {
      ko: '미국세금 자주 묻는 질문(FAQ) | 버클리유에스택스',
      en: 'U.S. Tax FAQ for Americans in Korea | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '신고 의무·마감일, FBAR·FATCA·PFIC, 이중과세·자녀세액공제, 미신고·벌금, 한국 부동산·증여, 시민권 포기까지 한국·미국 거주자가 많이 묻는 미국세금 질문 60여 개.',
      en: 'Over 60 answers on U.S. tax for Americans in Korea and U.S. residents with Korean assets: filing rules, FBAR/FATCA/PFIC, double taxation, late filing, Korean property and gifts, and renunciation.',
    },
  },
  {
    path: '/contactus',
    name: 'ContactUs',
    updated: '2026-11-12', // 내용을 고칠 때마다 갱신 (sitemap lastmod)
    title: {
      ko: '상담 문의·오시는 길 | 강남 미국세금 | 버클리유에스택스',
      en: 'Contact & Location | U.S. Tax Advisors in Gangnam, Seoul',
    },
    description: {
      ko: '서울 강남 삼성로 사무실 위치와 전화·이메일·영업시간 안내. 한국에서 미국세금 상담을 받아보세요.',
      en: 'Office location in Samseong-ro, Gangnam, Seoul, with phone, email and business hours. Book a U.S. tax consultation in Korea.',
    },
  },
  {
    path: '/guides',
    name: 'GuidesIndex',
    title: {
      ko: '미국세금 가이드 모음 | 버클리유에스택스',
      en: 'U.S. Tax Guides for Americans in Korea | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: 'FEIE, 국적포기세, PFIC, ITIN, FBAR, Streamlined 등 한국 거주 미국인을 위한 미국세금 가이드 모음.',
      en: 'Plain-language guides to FEIE, the exit tax, PFIC, ITIN, FBAR/FATCA, and the Streamlined procedures for U.S. citizens and green card holders living in Korea.',
    },
  },
  {
    path: '/itin',
    name: 'ItinLanding',
    landingKey: 'itin',
    title: {
      ko: 'ITIN 발급 신청 방법 (Form W-7) | 버클리유에스택스',
      en: 'ITIN Application Guide (Form W-7) | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '미국 납세자번호 ITIN 발급 방법. SSN이 없는 배우자·부양가족의 Form W-7 신청 경로, 여권 인증, 만료·갱신 정리.',
      en: 'The U.S. taxpayer ID for people not eligible for an SSN. Spouse and dependent ITINs, Form W-7 routes (mail / CAA), passport certification, and ITIN expiration and renewal.',
    },
  },
  {
    path: '/feie',
    name: 'FeieLanding',
    landingKey: 'feie',
    title: {
      ko: '해외근로소득 공제(FEIE) 가이드 | 버클리유에스택스',
      en: 'Foreign Earned Income Exclusion (FEIE) Guide | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '해외 거주 미국 시민권자·영주권자의 FEIE 요건, 연도별 한도, Form 2555 신청법, 외국납부세액공제와의 선택 기준.',
      en: 'FEIE requirements (tax home, residence/presence tests), the annual cap by year, how to claim it on Form 2555, and the FEIE-vs-Foreign Tax Credit choice for Korea-based U.S. taxpayers.',
    },
  },
  {
    path: '/exit-tax',
    name: 'ExitTaxLanding',
    landingKey: 'exit-tax',
    title: {
      ko: 'Exit Tax 국적포기세 대상·계산·Form 8854 | 버클리유에스택스',
      en: 'U.S. Exit Tax (Expatriation Tax) Guide | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '미국 시민권 포기·영주권 반납 시 Exit Tax 대상 판정(순자산 200만 달러 등), 간주매각 과세, Form 8854 정리.',
      en: 'Covered-expatriate tests, mark-to-market taxation of worldwide assets, Form 8854, and how Korean assets and pensions are valued when you give up U.S. citizenship or a long-term green card.',
    },
  },
  {
    path: '/pfic',
    name: 'PficLanding',
    landingKey: 'pfic',
    title: {
      ko: 'PFIC 가이드 | 한국 펀드·ETF 미국 세금 | 버클리유에스택스',
      en: 'PFIC (Foreign Fund Taxation) Guide | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국 펀드·ETF·리츠는 대부분 PFIC입니다. Form 8621 신고, 초과분배 과세, QEF·시가평가 선택을 CPA가 정리.',
      en: 'Most Korean funds, ETFs and REITs are PFICs. Form 8621 filing, the §1291 excess-distribution regime, QEF and mark-to-market elections, and how listed Korean ETFs and pension-account funds are treated.',
    },
  },
  {
    path: '/tax-calendar',
    name: 'TaxCalendarLanding',
    landingKey: 'tax-calendar',
    title: {
      ko: '2027 미국 세금 신고 기간·마감일 총정리 | 버클리유에스택스',
      en: '2027 U.S. Tax Calendar & Key Amounts for Americans in Korea | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '2027년 미국 세금 신고 기간: 4월 15일 마감, 해외 거주자 6월 15일, 연장 시 10월 15일. 표준공제·FEIE·증여 면제액도 정리.',
      en: 'Deadlines for returns filed in 2027 (April 15, June 15 abroad, October 15) and the 2026–2027 standard deduction, FEIE, exit tax and gift exclusion amounts.',
    },
  },
  {
    path: '/gift-inheritance',
    name: 'GiftInheritanceLanding',
    landingKey: 'gift-inheritance',
    title: {
      ko: '한국 증여·상속 미국 신고 (Form 3520) | 버클리유에스택스',
      en: 'Gifts & Inheritances from Korea: Form 3520 Guide | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국 부모님께 받은 증여·상속은 연 10만 달러 초과 시 Form 3520 보고 의무. 미보고 벌금, 취득가액, 면제액 정리.',
      en: 'Gifts and inheritances from Korean family over USD 100,000 must be reported on Form 3520. Penalties, basis rules, and 2026–2027 gift tax exclusions.',
    },
  },
  {
    path: '/korea-real-estate',
    name: 'KoreaRealEstateLanding',
    landingKey: 'korea-real-estate',
    title: {
      ko: '한국 부동산 매각과 미국 세금 | 버클리유에스택스',
      en: 'Selling Korean Real Estate: U.S. Tax Guide | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국에서 비과세인 아파트 매각도 미국에는 양도차익 신고 대상. 주택 양도 공제, 환율 환산, 외국납부세액공제 정리.',
      en: 'A Korean home sale is reportable in the U.S. even if Korea exempts it. Section 121 exclusion, currency translation, Foreign Tax Credit and depreciation recapture.',
    },
  },
  {
    path: '/fbar',
    name: 'Fbar',
    landingKey: 'fbar',
    title: {
      ko: 'FBAR 신고 방법·대상·기한 (FATCA 포함) | 버클리유에스택스',
      en: 'FBAR & FATCA Guide for Americans in Korea | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국 계좌 합계가 연중 1만 달러를 넘으면 FBAR 신고. 대상 계좌, 최고 잔액·환율 계산, 기한, 벌금, Form 8938 차이.',
      en: 'FBAR (FinCEN Form 114) is required if your foreign accounts exceed USD 10,000 at any point in the year. Which Korean accounts count, maximum value and exchange rate, deadlines, penalties, and how Form 8938 differs.',
    },
  },
  {
    path: '/services',
    name: 'Services',
    updated: '2026-11-30', // 내용을 고칠 때마다 갱신 (sitemap lastmod)
    title: {
      ko: '미국세무·미국세금 서비스 안내 | 버클리유에스택스',
      en: 'U.S. Tax Services for Americans in Korea | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '소득세 신고, FBAR·FATCA, Streamlined, 수정 신고, IRS 통지서 대응까지 캘리포니아 CPA의 미국세무·미국세금 서비스.',
      en: 'Income tax returns, FBAR and FATCA, Streamlined procedures, amended returns and IRS notices: U.S. tax services from a California CPA in Seoul.',
    },
  },
  {
    path: '/about',
    name: 'About',
    updated: '2026-11-12', // 내용을 고칠 때마다 갱신 (sitemap lastmod)
    title: {
      ko: '임아름 CPA 프로필 | 버클리유에스택스',
      en: 'Ahreum Im, CPA (California) | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '캘리포니아주 미국공인회계사 임아름. UC Berkeley 졸업, H&R Block 10년, 개인 세무 신고 5,000건 이상의 미국 세무 경력.',
      en: 'Ahreum Im, California CPA. UC Berkeley graduate, ten years at H&R Block, more than 5,000 individual U.S. returns prepared.',
    },
  },
  {
    path: '/tax-return',
    name: 'TaxReturn',
    landingKey: 'tax-return',
    title: {
      ko: '미국 소득세 신고 대행 (Form 1040) | 버클리유에스택스',
      en: 'U.S. Income Tax Return Preparation (Form 1040) | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국 거주 미국 시민권자·영주권자의 Form 1040 신고 대행. 한국 소득 반영, 이중과세 방지, 해외자산 보고까지 CPA가 처리.',
      en: 'Form 1040 preparation for U.S. citizens and green card holders in Korea: Korean income, double-tax relief and foreign asset reporting.',
    },
  },
  {
    path: '/fatca',
    name: 'Fatca',
    landingKey: 'fatca',
    title: {
      ko: 'FATCA 신고 가이드 (Form 8938) | 버클리유에스택스',
      en: 'FATCA Reporting Guide (Form 8938) | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '해외 금융자산이 기준을 넘으면 Form 8938 제출 의무. 한국 거주자 기준 금액, 대상 자산, 벌금, FBAR와의 차이를 정리.',
      en: 'Form 8938 is required when foreign financial assets exceed the threshold. Thresholds for Korea residents, covered assets, penalties, and how it differs from the FBAR.',
    },
  },
  {
    path: '/amended-return',
    name: 'AmendedReturn',
    landingKey: 'amended-return',
    title: {
      ko: '미국 세금 수정 신고 (Form 1040-X) | 버클리유에스택스',
      en: 'Amending a U.S. Tax Return (Form 1040-X) | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '제출한 미국 세금신고서의 누락·오류를 Form 1040-X로 정정. 환급 청구 기한 3년, 해외 소득 누락 시 주의점 정리.',
      en: 'Correct a filed U.S. return with Form 1040-X. The three-year refund deadline and what to watch when foreign income was left out.',
    },
  },
  {
    path: '/irs-notice',
    name: 'IrsNotice',
    landingKey: 'irs-notice',
    title: {
      ko: 'IRS 통지서·세무조사 대응 | 버클리유에스택스',
      en: 'IRS Notices and Examinations | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: 'CP2000 등 IRS 통지서의 의미와 대응 기한, 세무조사 종류, 벌금 감면 요청 방법. 캘리포니아 CPA가 대리 대응합니다.',
      en: 'What IRS notices such as the CP2000 mean, response deadlines, types of examination and penalty relief, with representation by a California CPA.',
    },
  },
  {
    path: '/nonresident',
    name: 'Nonresident',
    landingKey: 'nonresident',
    title: {
      ko: '비거주 외국인 미국 세금 신고 (1040-NR) | 버클리유에스택스',
      en: 'Nonresident Alien Tax Returns (Form 1040-NR) | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '미국 부동산 임대·매각 등 미국 원천소득이 있는 한국 거주자의 Form 1040-NR 신고. FIRPTA 15% 환급과 ITIN 안내.',
      en: 'Form 1040-NR for Korea residents with U.S.-source income such as U.S. rental property or a sale, including FIRPTA refunds and ITINs.',
    },
  },
  {
    path: '/privacy',
    name: 'PrivacyPolicy',
    updated: '2026-09-02', // 내용을 고칠 때마다 갱신 (sitemap lastmod)
    title: {
      ko: '개인정보처리방침 | 버클리유에스택스',
      en: 'Privacy Policy | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '주식회사 버클리유에스택스어드바이저의 개인정보 수집·이용·보관 및 위탁에 관한 안내.',
      en: 'How Berkeley U.S. Tax Advisors collects, uses, retains, and outsources the processing of personal information.',
    },
  },
  {
    path: '/streamlined',
    name: 'Streamlined',
    landingKey: 'streamlined',
    title: {
      ko: 'Streamlined 뜻과 신청 요건 (미신고 구제) | 버클리유에스택스',
      en: 'Streamlined Filing Compliance Procedures Guide | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: 'Streamlined는 해외 계좌·소득 미신고를 정리하는 IRS 공식 절차. 해외 거주자는 벌금 없이 3년치 신고서와 6년치 FBAR로 정리.',
      en: 'The official IRS route for non-willful non-filers. Taxpayers abroad (SFOP) catch up with 3 years of returns and 6 years of FBARs and no penalty. Eligibility, Form 14653, and the 5% penalty for U.S. residents.',
    },
  },
  {
    path: '/child-tax-credit',
    name: 'ChildTaxCredit',
    landingKey: 'child-tax-credit',
    title: {
      ko: '자녀 세액공제(CTC) 환급 가이드 | 버클리유에스택스',
      en: 'Child Tax Credit for Americans in Korea | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국 거주 미국인도 자녀 1명당 최대 $2,200 공제, $1,700까지 환급. FEIE를 쓰면 환급이 막히는 이유와 요건 정리.',
      en: 'Americans in Korea can claim up to $2,200 per child, with up to $1,700 refundable. Requirements, SSN rules, and why the FEIE blocks the refund.',
    },
  },
  {
    path: '/nonresident-spouse',
    name: 'NonresidentSpouse',
    landingKey: 'nonresident-spouse',
    title: {
      ko: '배우자가 외국인일 때 미국 세금 신고 | 버클리유에스택스',
      en: 'Filing with a Nonresident Alien Spouse | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '배우자 중 한 명만 미국인일 때 별도 신고, 세대주 신고, 공동 신고 선택의 장단점과 주의할 점을 정리했습니다.',
      en: 'Married to a nonresident alien? Compare married filing separately, head of household and the election to file jointly, with the trade-offs.',
    },
  },
  {
    path: '/korean-corporation',
    name: 'KoreanCorporation',
    landingKey: 'korean-corporation',
    title: {
      ko: '한국 법인 대표의 미국 세금(Form 5471) | 버클리유에스택스',
      en: 'Owning a Korean Company: Form 5471 Guide | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '한국 법인 지분 10% 이상 미국인은 Form 5471 보고 의무. 배당 전 과세(GILTI), 벌금, 누락분 정리 방법.',
      en: 'U.S. owners of 10% or more of a Korean company must file Form 5471. CFC rules, GILTI, penalties and how to fix missed years.',
    },
  },
  {
    path: '/tax-extension',
    name: 'TaxExtension',
    landingKey: 'tax-extension',
    title: {
      ko: '미국 세금 신고 연장 가이드(해외 거주자) | 버클리유에스택스',
      en: 'U.S. Tax Extensions for Americans Abroad | Berkeley U.S. Tax Advisors',
    },
    description: {
      ko: '해외 거주자는 6월 15일 자동 연장, Form 4868로 10월 15일까지. 이자·가산세와 12월 추가 연장 방법.',
      en: 'Americans abroad get an automatic extension to June 15 and can extend to October 15 with Form 4868. Interest, penalties and the December option.',
    },
  },
];

export const routeSeoByName = Object.fromEntries(routeSeo.map((r) => [r.name, r]));

// --- 다국어 URL 규칙 -------------------------------------------------
// ko(기본): 루트 그대로  (/, /fbar)
// en: /en 접두어        (/en, /en/fbar)
export const LOCALES = ['ko', 'en'];

// 로케일 접두어를 제거한 "기준 경로"(ko 기준)를 돌려준다. 예) /en/fbar → /fbar
export function stripLocalePrefix(path) {
  const p = (path || '/').replace(/\/+$/, '') || '/';
  if (p === '/en') return '/';
  if (p.startsWith('/en/')) return p.slice(3);
  return p;
}

// 경로가 어떤 로케일인지. /en, /en/... 이면 'en', 그 외 'ko'
export function localeOfPath(path) {
  const p = (path || '/').replace(/\/+$/, '') || '/';
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'ko';
}

// 기준 경로 + 로케일 → 실제 경로. 예) ('/fbar','en') → /en/fbar , ('/','en') → /en
export function localizedPath(basePath, locale) {
  const base = stripLocalePrefix(basePath);
  if (locale !== 'en') return base;
  return base === '/' ? '/en' : '/en' + base;
}

// GitHub Pages는 dist/<path>/index.html 을 서빙하면서 /fbar 요청을 /fbar/ 로
// 301 리다이렉트한다. canonical·sitemap을 실제 서빙되는 후행 슬래시 형태로 맞춘다.
export function canonicalFor(basePath, locale = DEFAULT_LOCALE) {
  const p = localizedPath(basePath, locale);
  if (p === '/') return SITE_URL + '/';
  return SITE_URL + p.replace(/\/?$/, '/');
}

// 한 페이지의 hreflang 대체 링크 목록 (ko / en / x-default)
export function alternatesFor(basePath) {
  const base = stripLocalePrefix(basePath);
  return [
    { hreflang: 'ko', href: canonicalFor(base, 'ko') },
    { hreflang: 'en', href: canonicalFor(base, 'en') },
    { hreflang: 'x-default', href: canonicalFor(base, 'ko') },
  ];
}
