// 한국 법인 대표·주주인 미국 시민권자·영주권자 (Form 5471 · CFC) 랜딩 콘텐츠.
//
// IRS 대조 (2026-11-30 재검수):
//   - Form 5471 제출자 유형(Category 2·3·4·5), 미국 주주(직접·간접·의제 보유 10% 이상, 섹션 958(a)·(b)),
//     CFC(미국 주주 합계 50% 초과), 벌금 $10,000/연도·회사 + 통지 후 90일 경과 시 30일마다 $10,000(최대 $50,000),
//     섹션 962 선택("to be taxed at corporate rates on section 951(a) amounts"), Schedule I-1 GILTI(섹션 951A)
//     — Form 5471 instructions
//   - Form 8992: GILTI 포함액 계산 서식 — About Form 8992
//   - Form 8938 중복 보고 예외(다른 서식 기재 시 서식만 표시) — Form 8938 instructions
//   - Form 926 현금 이전: 이전 직후 10% 이상 보유 또는 12개월간 $100,000 초과 — Form 926 instructions
// 원칙: IRS 문서에 명시된 내용만 쓴다. 확인되지 않은 내용(명칭 변경, 제척기간, PTEP 등)은 넣지 않는다.

export default {
  slug: 'korean-corporation',
  updated: '2026-11-30', // 내용을 고칠 때마다 갱신 (sitemap lastmod · Article dateModified)
  name: 'Form 5471',
  summary: {
    ko: '한국 법인 지분 10% 이상을 가진 미국 시민권자·영주권자는 Form 5471 보고 의무. 미신고 벌금은 연 1만 달러부터.',
    en: 'U.S. citizens and green card holders owning 10% or more of a Korean company must file Form 5471. Penalties start at $10,000 a year.',
  },

  ko: {
    h1: '한국 법인 대표·주주인 미국 시민권자의 미국 세금 (Form 5471)',
    lead:
      '한국에서 주식회사·유한회사를 운영하거나 지분을 가진 미국 시민권자·영주권자는 법인에 관한 정보를 매년 IRS에 보고해야 할 수 있습니다. 법인 이익이 배당되지 않아도 미국 세금이 생길 수 있어, 한국 법인세만 내면 끝난다고 생각하면 위험합니다.',
    reviewNote: '최종 업데이트: 2026년 11월',

    sections: [
      {
        h: '누가 Form 5471을 내야 하나',
        body: [
          'Form 5471은 외국 법인과 관련된 미국인이 그 법인의 재무·지분 정보를 보고하는 서식입니다. 대표적인 제출 대상은 다음과 같습니다.',
          { table: {
            headers: ['유형', '해당하는 경우 (요약)'],
            rows: [
              ['Category 2', '미국인이 10% 이상 지분을 취득한 외국 법인의 임원·이사인 미국 시민권자·거주자'],
              ['Category 3', '외국 법인 지분을 10% 이상 취득하는 등 지분 변동이 있는 미국인'],
              ['Category 4', '외국 법인을 지배(의결권 또는 가치 기준 50% 초과)하는 미국인'],
              ['Category 5', '지배외국법인(CFC)의 지분을 10% 이상 가진 미국 주주'],
            ],
          } },
          '지배외국법인(Controlled Foreign Corporation, CFC)은 10% 이상 지분을 가진 미국 주주들의 지분 합계가 의결권 또는 가치 기준으로 50%를 넘는 외국 법인입니다. 한국에서 혼자 또는 미국인 가족과 함께 세운 법인은 이에 해당하는지 먼저 확인해야 합니다.',
          { callout: { tone: 'info', text: '10%·50% 기준은 직접 보유 지분뿐 아니라 간접·의제 보유 지분(내국세법 섹션 958(a)·(b))까지 포함해 판단합니다.' } },
        ],
      },
      {
        h: '보고만 하면 되는 것이 아닙니다 — 배당 전 과세',
        body: [
          'CFC의 미국 주주는 법인이 이익을 배당하지 않아도 일부 금액을 본인 소득에 포함해 미국에 신고해야 할 수 있습니다.',
          { list: [
            '섹션 951(a)에 따른 포함액(Subpart F 소득 등)',
            'NCTI(Net CFC Tested Income, 옛 GILTI, 섹션 951A) — Form 8992로 계산합니다. 2026년에 시작하는 과세연도부터 NCTI로 바뀌었고, 그 전 연도는 GILTI입니다.',
          ] },
          { callout: { tone: 'info', text: '개인 등 법인이 아닌 미국 주주 중 일부는 섹션 962에 따라 섹션 951(a) 금액에 대해 법인세율로 과세받는 선택을 할 수 있습니다. 유리한지는 한국 법인세와 향후 배당 계획을 놓고 따로 계산해야 합니다.' } },
        ],
      },
      {
        h: '안 내면 어떻게 되나',
        body: [
          { list: [
            '제출하지 않거나 불완전하게 내면 법인 1곳·1년마다 USD 10,000의 벌금이 부과될 수 있습니다.',
            'IRS 통지 후 90일이 지나도 제출하지 않으면 30일마다 USD 10,000씩 추가되며, 추가분은 최대 USD 50,000입니다.',
            '외국납부세액공제가 줄어드는 불이익도 있습니다.',
          ] },
          '세금이 0이어도 벌금은 별도로 부과됩니다. 법인을 운영한 지 여러 해가 지났다면 연도별 누락 여부부터 점검해야 합니다.',
        ],
      },
      {
        h: '함께 챙겨야 할 신고',
        body: [
          { table: {
            headers: ['신고', '내용'],
            rows: [
              ['Form 8992', 'NCTI(옛 GILTI) 포함액 계산'],
              ['Form 8938 (FATCA)', '다른 서식(Form 5471 등)에 이미 보고한 자산은 Form 8938에 상세히 다시 적지 않고, 보고한 서식만 표시'],
              ['Form 926', '외국 법인에 현금을 이전한 직후 지분이 10% 이상이거나, 12개월간 이전한 현금이 USD 100,000을 넘는 경우 등'],
              ['Form 1116', '한국에서 낸 세금에 대한 외국납부세액공제'],
              ['FBAR (FinCEN 114)', '법인 계좌가 신고 대상인지 FBAR 가이드에서 함께 확인'],
            ],
          } },
        ],
      },
      {
        h: '대표가 받는 급여와 배당',
        body: [
          { list: [
            '법인에서 받는 급여는 근로소득이므로 외국납부세액공제(FTC)나 해외근로소득 공제(FEIE)를 검토합니다.',
            '배당은 근로소득이 아니어서 FEIE를 쓸 수 없고, 한국에서 낸 세금은 외국납부세액공제로 검토합니다.',
            '급여·배당 비율을 정할 때는 한국 세금과 미국 세금을 함께 놓고 계산해야 합니다.',
          ] },
        ],
      },
      {
        h: '지금까지 몰랐다면',
        body: [
          '소득세 신고는 했지만 Form 5471만 빠뜨렸다면, IRS의 지연 국제정보신고 제출 절차(Delinquent International Information Return Submission Procedures)로 합리적 사유를 소명해 제출하는 방법이 있습니다.',
          '소득 신고까지 누락되었다면 Streamlined 절차를 함께 검토합니다. 어느 경우든 IRS 연락이 오기 전에 정리하는 것이 중요합니다.',
          { callout: { tone: 'info', text: '한국 개인사업자(법인이 아닌 경우)는 Form 5471 대상이 아니며, 사업소득을 Schedule C로 신고합니다.' } },
        ],
      },
    ],

    faq: [
      {
        q: '한국 법인에서 이익을 배당하지 않았는데도 미국 세금이 나오나요?',
        a: '법인이 CFC에 해당하면 섹션 951(a) 포함액이나 NCTI(옛 GILTI)로 일부 이익이 미국 주주 소득에 포함될 수 있습니다. 실제 세금은 한국 법인세, 섹션 962 선택 여부 등에 따라 달라집니다.',
      },
      {
        q: '지분이 10% 미만이면 신고하지 않아도 되나요?',
        a: '직접 보유 지분이 10% 미만이어도 간접·의제 보유 지분을 합치면 10% 이상이 되거나, 임원·이사로서 대상이 될 수 있습니다. 해외 금융자산 보고(Form 8938) 대상인지도 함께 확인합니다.',
      },
      {
        q: '몇 년간 Form 5471을 안 냈습니다. 벌금을 피할 수 있나요?',
        a: '합리적 사유가 인정되면 벌금 없이 정리되는 경우가 있습니다. 소득 신고 누락 여부에 따라 지연 국제정보신고 제출 절차나 Streamlined 절차를 선택하므로 먼저 상담을 받으시길 권합니다.',
      },
    ],

    cta: {
      title: '한국 법인 운영 중이라면 먼저 점검해 보세요',
      text: 'Form 5471 대상 여부, 배당 전 과세 위험, 지난 연도 누락분 정리 방법을 함께 검토합니다.',
      button: '상담 신청하기',
    },

    disclaimer:
      '본 페이지는 일반적인 정보 제공을 위한 것이며 세무 자문이 아닙니다. 금액·기준·서식은 과세연도에 따라 달라지며, 개인의 구체적 상황에 대한 판단은 전문가 상담이 필요합니다.',

    sources: [
      { label: 'IRS — About Form 5471', url: 'https://www.irs.gov/forms-pubs/about-form-5471' },
      { label: 'IRS — Instructions for Form 5471', url: 'https://www.irs.gov/instructions/i5471' },
      { label: 'IRS — About Form 8992', url: 'https://www.irs.gov/forms-pubs/about-form-8992' },
      { label: 'IRS — Instructions for Form 8938', url: 'https://www.irs.gov/instructions/i8938' },
      { label: 'IRS — Instructions for Form 926', url: 'https://www.irs.gov/instructions/i926' },
      { label: 'IRS — Delinquent International Information Return Submission Procedures', url: 'https://www.irs.gov/individuals/international-taxpayers/delinquent-international-information-return-submission-procedures' },
    ],

    related: [
      { path: '/fbar', label: { ko: 'FBAR 신고 안내', en: 'FBAR Filing' } },
      { path: '/fatca', label: { ko: 'FATCA(Form 8938)', en: 'FATCA (Form 8938)' } },
      { path: '/streamlined', label: { ko: 'Streamlined 간소화 절차', en: 'Streamlined Procedures' } },
      { path: '/feie', label: { ko: '해외근로소득 공제(FEIE)', en: 'FEIE Guide' } },
    ],
  },

  en: {
    h1: 'U.S. Tax for Americans Who Own a Korean Company (Form 5471)',
    lead:
      'U.S. citizens and green card holders who run or own shares in a Korean corporation may have to report it to the IRS every year. U.S. tax can arise even when the company pays no dividend, so paying Korean corporate tax is not the end of it.',
    reviewNote: 'Last updated: November 2026',

    sections: [
      {
        h: 'Who files Form 5471',
        body: [
          'Form 5471 is how U.S. persons connected to a foreign corporation report its financials and ownership. Typical filers:',
          { table: {
            headers: ['Category', 'Who (summary)'],
            rows: [
              ['Category 2', 'A U.S. citizen or resident who is an officer or director of a foreign corporation in which a U.S. person acquired 10% or more'],
              ['Category 3', 'A U.S. person who acquires 10% or more of a foreign corporation, among other ownership changes'],
              ['Category 4', 'A U.S. person who controls the corporation (more than 50% of vote or value)'],
              ['Category 5', 'A U.S. shareholder (10% or more) of a controlled foreign corporation (CFC)'],
            ],
          } },
          'A controlled foreign corporation (CFC) is one in which U.S. shareholders owning 10% or more together hold more than 50% of the vote or value. If you set up a company in Korea alone or with American family members, check this first.',
          { callout: { tone: 'info', text: 'The 10% and 50% tests count shares owned directly, indirectly, or constructively within the meaning of section 958(a) and (b).' } },
        ],
      },
      {
        h: 'More than reporting: tax before dividends',
        body: [
          'U.S. shareholders of a CFC may have to include amounts in their own income even when nothing is distributed:',
          { list: [
            'Section 951(a) amounts (such as Subpart F income)',
            'NCTI (net CFC tested income, formerly GILTI, section 951A; renamed for tax years beginning after December 31, 2025), figured on Form 8992',
          ] },
          { callout: { tone: 'info', text: 'Certain noncorporate U.S. shareholders may elect under section 962 to be taxed at corporate rates on section 951(a) amounts. Whether it helps depends on Korean corporate tax and future dividend plans.' } },
        ],
      },
      {
        h: 'What happens if you do not file',
        body: [
          { list: [
            'A USD 10,000 penalty can apply for each corporation for each year not filed or filed incompletely.',
            'If you still have not filed 90 days after an IRS notice, another USD 10,000 applies per 30 days, up to USD 50,000 more.',
            'Your Foreign Tax Credit can also be reduced.',
          ] },
          'Penalties apply even when no tax is due. If the company has existed for years, start by checking each year.',
        ],
      },
      {
        h: 'Other filings to check',
        body: [
          { table: {
            headers: ['Filing', 'What it covers'],
            rows: [
              ['Form 8992', 'Computing the NCTI (formerly GILTI) inclusion'],
              ['Form 8938 (FATCA)', 'Assets already reported on another form (such as Form 5471) are not detailed again; you identify the form instead'],
              ['Form 926', 'Cash transferred to a foreign corporation if you hold 10% or more right after, or transfers exceed USD 100,000 in 12 months, among other cases'],
              ['Form 1116', 'Foreign Tax Credit for tax paid in Korea'],
              ['FBAR (FinCEN 114)', 'Check whether company accounts are reportable in our FBAR guide'],
            ],
          } },
        ],
      },
      {
        h: 'Salary versus dividends',
        body: [
          { list: [
            'Salary from your company is earned income, so the Foreign Tax Credit or FEIE can apply.',
            'Dividends are not earned income, so the FEIE does not apply; review Korean tax paid under the Foreign Tax Credit.',
            'Set the salary/dividend mix by modeling Korean and U.S. tax together.',
          ] },
        ],
      },
      {
        h: 'If you did not know until now',
        body: [
          'If you filed income tax returns but missed Form 5471, the IRS Delinquent International Information Return Submission Procedures let you file late with a reasonable-cause statement.',
          'If income was also unreported, consider the Streamlined procedures. Either way, act before the IRS contacts you.',
          { callout: { tone: 'info', text: 'A Korean sole proprietorship (not a corporation) is not a Form 5471 matter. Its income goes on Schedule C.' } },
        ],
      },
    ],

    faq: [
      {
        q: 'My Korean company paid no dividend. Can I still owe U.S. tax?',
        a: 'If it is a CFC, some profit can be included in your income as a section 951(a) amount or NCTI (formerly GILTI). The result depends on Korean corporate tax and whether you make a section 962 election.',
      },
      {
        q: 'Do I need to file if I own less than 10%?',
        a: 'Indirect or constructive ownership can bring you to 10%, and officers or directors can also be filers. Also check Form 8938.',
      },
      {
        q: 'I have not filed Form 5471 for several years. Can I avoid penalties?',
        a: 'With reasonable cause, cases are sometimes resolved without penalties. Depending on whether income was also unreported, the delinquent international information return procedures or the Streamlined procedures apply.',
      },
    ],

    cta: {
      title: 'Running a Korean company? Check it first',
      text: 'We review whether you must file Form 5471, the risk of tax before dividends, and how to fix past years.',
      button: 'Request a consultation',
    },

    disclaimer:
      'This page is general information, not tax advice. Amounts, thresholds, and forms change by tax year, and your specific situation requires professional review.',

    sources: [
      { label: 'IRS — About Form 5471', url: 'https://www.irs.gov/forms-pubs/about-form-5471' },
      { label: 'IRS — Instructions for Form 5471', url: 'https://www.irs.gov/instructions/i5471' },
      { label: 'IRS — About Form 8992', url: 'https://www.irs.gov/forms-pubs/about-form-8992' },
      { label: 'IRS — Instructions for Form 8938', url: 'https://www.irs.gov/instructions/i8938' },
      { label: 'IRS — Instructions for Form 926', url: 'https://www.irs.gov/instructions/i926' },
      { label: 'IRS — Delinquent International Information Return Submission Procedures', url: 'https://www.irs.gov/individuals/international-taxpayers/delinquent-international-information-return-submission-procedures' },
    ],

    related: [
      { path: '/fbar', label: { ko: 'FBAR 신고 안내', en: 'FBAR Filing' } },
      { path: '/fatca', label: { ko: 'FATCA(Form 8938)', en: 'FATCA (Form 8938)' } },
      { path: '/streamlined', label: { ko: 'Streamlined 간소화 절차', en: 'Streamlined Procedures' } },
      { path: '/feie', label: { ko: '해외근로소득 공제(FEIE)', en: 'FEIE Guide' } },
    ],
  },
};
