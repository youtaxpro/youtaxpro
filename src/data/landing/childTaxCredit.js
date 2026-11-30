// 자녀 세액공제 (Child Tax Credit · Additional Child Tax Credit) 랜딩 콘텐츠.
//
// IRS 대조 (2026-11-30):
//   - 2026 과세연도 CTC $2,200 · 환급형(ACTC) $1,700, 소득 기준 $200,000/$400,000(공동),
//     자녀·납세자 SSN 요건, 자녀 17세 미만·반년 이상 동거 — irs.gov Child Tax Credit 페이지
//   - 2027 과세연도 CTC $2,300 · ACTC $1,800 — IR-2026-133 (Rev. Proc. 2026-35)
//   - "If you file Form 2555, you cannot claim the additional child tax credit." — Schedule 8812 instructions
//   - 2026-11-30 재검수: IRS 문서에 명시되지 않은 문장(감액 계산식, FEIE 소득 가산 등)은 삭제함
// 원칙: IRS 문서에 명시된 내용만 쓴다. 확인되지 않은 내용은 넣지 않는다.

export default {
  slug: 'child-tax-credit',
  updated: '2026-11-30', // 내용을 고칠 때마다 갱신 (sitemap lastmod · Article dateModified)
  name: { ko: '자녀 세액공제', en: 'Child Tax Credit' },
  summary: {
    ko: '한국에 살아도 미국 시민권자 자녀가 있으면 자녀 1명당 최대 $2,200 공제, 이 중 $1,700까지 현금 환급이 가능합니다.',
    en: 'Living in Korea, you can still claim up to $2,200 per U.S.-citizen child, with up to $1,700 per child paid out as a refund.',
  },

  ko: {
    h1: '자녀 세액공제(Child Tax Credit) 환급 가이드',
    lead:
      '한국에 거주하는 미국 시민권자·영주권자도 자녀 세액공제를 받을 수 있습니다. 미국에 낼 세금이 없어도 일부는 현금으로 환급되지만, FEIE를 선택하면 환급분을 받을 수 없어 신고 방법이 결과를 좌우합니다.',
    reviewNote: '최종 업데이트: 2026년 11월 · 2027년 인플레이션 조정(Rev. Proc. 2026-35) 반영',

    sections: [
      {
        h: '자녀 세액공제란',
        body: [
          '자녀 세액공제(Child Tax Credit, CTC)는 17세 미만 자녀 1명당 일정 금액을 미국 소득세에서 직접 빼 주는 제도입니다. 소득공제가 아니라 세액에서 바로 차감되므로 효과가 큽니다.',
          '낼 세금보다 공제액이 크면, 남는 금액 중 일부를 추가 자녀 세액공제(Additional Child Tax Credit, ACTC)로 현금 환급받을 수 있습니다. 한국 거주자는 외국납부세액공제로 미국 세금이 0이 되는 경우가 많아, 이 환급분이 실제로 받는 돈이 됩니다.',
          { table: {
            headers: ['과세연도', '자녀 1명당 최대 공제', '그중 환급 가능(ACTC) 최대'],
            rows: [
              ['2026 (2027년에 신고)', 'USD 2,200', 'USD 1,700'],
              ['2027 (2028년에 신고)', 'USD 2,300', 'USD 1,800'],
            ],
          } },
          { callout: { tone: 'info', text: '2027년 금액은 IRS가 2026년 11월에 발표한 인플레이션 조정(Rev. Proc. 2026-35) 기준입니다.' } },
        ],
      },
      {
        h: '받을 수 있는 조건',
        body: [
          'IRS가 안내하는 주요 요건은 다음과 같습니다.',
          { list: [
            '자녀가 과세연도 말 기준 17세 미만일 것',
            '자녀가 미국 시민권자, 미국 국민(U.S. national) 또는 미국 거주 외국인일 것',
            '자녀가 과세연도의 절반 넘게 납세자와 함께 살았을 것',
            '자녀가 신고 기한(연장 포함) 전에 발급된, 취업 가능한 SSN을 가지고 있을 것',
            '납세자 본인(공동 신고라면 배우자 중 한 명)도 취업 가능한 SSN을 가지고 있을 것',
            '자녀가 납세자의 부양가족이며, 스스로 생활비의 절반 이상을 부담하지 않았을 것',
          ] },
          { callout: { tone: 'warn', text: '자녀에게 SSN이 없으면 공제를 받을 수 없습니다. 한국에서 태어난 자녀는 주한미국대사관에서 해외출생신고(CRBA)를 한 뒤 SSN을 신청해야 하며, SSN은 신고 기한(연장 포함) 전에 발급되어야 합니다.' } },
        ],
      },
      {
        h: '환급(ACTC)은 얼마나 받을 수 있나',
        body: [
          '환급 가능한 금액은 근로소득에 따라 정해집니다.',
          { list: [
            '근로소득(급여·자영업 소득)이 최소 USD 2,500 이상이어야 합니다.',
            '환급액은 대체로 "근로소득 중 USD 2,500을 넘는 금액의 15%"와 "자녀 수 × 1명당 환급 한도" 중 적은 금액입니다.',
            '자녀가 3명 이상이면 Schedule 8812 Part II-B의 계산을 적용할 수 있어, 근로소득이 USD 2,500 미만이어도 환급을 받을 수 있는 경우가 있습니다.',
          ] },
          { table: {
            headers: ['예시 (2026년, 자녀 2명)', '근로소득', '환급(ACTC) 한도 계산', '예상 환급'],
            rows: [
              ['A', 'USD 15,000', '(15,000 − 2,500) × 15% = 1,875', 'USD 1,875'],
              ['B', 'USD 40,000', '(40,000 − 2,500) × 15% = 5,625 → 한도 1,700 × 2', 'USD 3,400'],
            ],
          } },
          '위 예시는 미국에 낼 세금이 0인 경우를 가정한 단순 계산입니다. 실제 금액은 다른 공제·소득에 따라 달라집니다.',
        ],
      },
      {
        h: 'FEIE를 선택하면 환급을 받을 수 없습니다',
        body: [
          'IRS Schedule 8812 작성 안내에는 "Form 2555(FEIE)를 제출하면 추가 자녀 세액공제(ACTC)를 받을 수 없다"고 명시되어 있습니다. 즉 FEIE로 근로소득을 제외하면, 낼 세금을 줄이는 부분만 남고 현금 환급분은 사라집니다.',
          '한국 급여는 한국에서 이미 세금을 냈기 때문에, FEIE 대신 외국납부세액공제(Foreign Tax Credit, Form 1116)로 미국 세금을 0으로 만들고 ACTC 환급을 받는 편이 유리한 경우가 많습니다.',
          { table: {
            headers: ['방식', '미국 소득세', '자녀 세액공제 환급(ACTC)'],
            rows: [
              ['FEIE (Form 2555)', '근로소득 제외로 대부분 0', '받을 수 없음'],
              ['외국납부세액공제 (Form 1116)', '한국 납부세액으로 상쇄해 대부분 0', '요건 충족 시 받을 수 있음'],
            ],
          } },
          { callout: { tone: 'warn', text: 'FEIE를 한 번 철회하면 IRS 승인 없이 5년간 다시 선택할 수 없습니다. 바꾸기 전에 앞으로 몇 년의 소득·자녀 계획까지 함께 계산해야 합니다.' } },
        ],
      },
      {
        h: '소득이 높으면 줄어듭니다',
        body: [
          '연소득이 USD 200,000(부부 공동 신고는 USD 400,000) 이하면 전액을 받을 수 있고, 이보다 높으면 일부만 받을 수 있습니다. 기준이 되는 소득은 Schedule 8812에서 계산하는 수정조정총소득(MAGI)입니다.',
        ],
      },
      {
        h: '자녀가 조건에 맞지 않을 때',
        body: [
          { list: [
            '17세 이상 자녀, 또는 SSN 대신 ITIN이 있는 부양가족은 기타 부양가족 공제(Credit for Other Dependents, 1명당 최대 USD 500)를 검토합니다. 이 공제는 환급되지 않으며, 부양가족이 미국 시민권자·미국 국민·미국 거주 외국인이어야 합니다.',
            '자녀가 미국 시민권자·미국 국민·미국 거주 외국인이 아니면 자녀 세액공제를 받을 수 없습니다. 한국에서 태어난 자녀라면 미국 시민권 취득 여부(CRBA)를 먼저 확인합니다.',
            '부모가 이혼·별거한 경우 누가 자녀를 신고할지에 대한 별도 규칙이 있습니다.',
          ] },
        ],
      },
      {
        h: '지난 연도에 놓쳤다면',
        body: [
          '이미 제출한 신고서에서 자녀 세액공제를 빠뜨렸다면 수정 신고(Form 1040-X)로 청구할 수 있습니다. 환급 청구는 원래 신고서를 제출한 날부터 3년(또는 세금을 낸 날부터 2년) 안에 해야 합니다.',
          '신고 자체를 하지 않았다면, 해외 거주자를 위한 Streamlined 절차로 3년치 신고서를 제출하면서 자녀 세액공제도 함께 반영하는 방법을 검토합니다.',
          { callout: { tone: 'info', text: '납세자 본인 SSN 요건 등은 2025년 7월 개정법 이후 바뀐 내용입니다. 과거 연도는 그 해의 규정이 적용되므로 연도별로 따로 확인해야 합니다.' } },
        ],
      },
    ],

    faq: [
      {
        q: '한국에 살고 미국에 낼 세금이 없는데도 자녀 세액공제를 받을 수 있나요?',
        a: '네. 공제액 중 환급 가능한 부분(ACTC)은 낼 세금이 없어도 현금으로 받을 수 있습니다. 다만 근로소득이 USD 2,500 이상이어야 하고, FEIE(Form 2555)를 선택하면 환급분을 받을 수 없습니다.',
      },
      {
        q: '자녀가 한국에서 태어나 SSN이 없습니다. 어떻게 하나요?',
        a: '주한미국대사관에서 해외출생신고(CRBA)와 여권을 발급받은 뒤 SSN을 신청합니다. SSN이 신고 기한(연장 포함) 전에 발급되어야 해당 연도에 공제를 받을 수 있으므로, 출생 후 가능한 빨리 진행하는 것이 좋습니다.',
      },
      {
        q: '배우자가 미국인이 아니고 ITIN도 없어요. 공제를 받을 수 있나요?',
        a: '본인이 취업 가능한 SSN을 가지고 있고 자녀가 요건을 충족하면, 부부 별도 신고나 세대주(Head of Household) 신고로도 받을 수 있습니다. 공동 신고를 하려면 배우자에게 SSN이나 ITIN이 필요합니다.',
      },
      {
        q: '지금까지 FEIE로 신고해 왔는데 바꿀 수 있나요?',
        a: '가능하지만 FEIE를 철회하면 5년간 다시 선택하기 어렵습니다. 자녀 수, 소득, 앞으로의 거주 계획을 놓고 두 방식을 모두 계산해 비교한 뒤 결정해야 합니다.',
      },
    ],

    cta: {
      title: '자녀 세액공제, 받을 수 있는지 확인해 드립니다',
      text: 'FEIE와 외국납부세액공제 중 어떤 방식이 환급에 유리한지, 지난 연도에 놓친 공제가 있는지 함께 검토합니다.',
      button: '상담 신청하기',
    },

    disclaimer:
      '본 페이지는 일반적인 정보 제공을 위한 것이며 세무 자문이 아닙니다. 금액·기준·서식은 과세연도에 따라 달라지며, 개인의 구체적 상황에 대한 판단은 전문가 상담이 필요합니다.',

    sources: [
      { label: 'IRS — Child Tax Credit', url: 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit' },
      { label: 'IRS — Instructions for Schedule 8812 (Form 1040)', url: 'https://www.irs.gov/instructions/i1040s8' },
      { label: 'IRS — 2027년 인플레이션 조정 발표 (Rev. Proc. 2026-35)', url: 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts' },
      { label: 'IRS Publication 54 (해외 거주 미국 시민·영주권자 세금 안내)', url: 'https://www.irs.gov/forms-pubs/about-publication-54' },
    ],

    related: [
      { path: '/feie', label: { ko: '해외근로소득 공제(FEIE)', en: 'FEIE Guide' } },
      { path: '/nonresident-spouse', label: { ko: '배우자가 미국인이 아닐 때', en: 'Nonresident Alien Spouse' } },
      { path: '/streamlined', label: { ko: 'Streamlined 간소화 절차', en: 'Streamlined Procedures' } },
      { path: '/amended-return', label: { ko: '수정 신고(1040-X)', en: 'Amended Return' } },
    ],
  },

  en: {
    h1: 'Child Tax Credit for Americans in Korea',
    lead:
      'U.S. citizens and green card holders living in Korea can claim the Child Tax Credit. Part of it is paid out even when you owe no U.S. tax, but choosing the FEIE removes that refundable part, so how you file decides the result.',
    reviewNote: 'Last updated: November 2026 · reflects the 2027 inflation adjustments (Rev. Proc. 2026-35)',

    sections: [
      {
        h: 'What the Child Tax Credit is',
        body: [
          'The Child Tax Credit (CTC) reduces your U.S. income tax by a set amount for each qualifying child under 17. It comes off your tax directly, not off your income.',
          'When the credit is larger than your tax, part of the remainder can be refunded as the Additional Child Tax Credit (ACTC). Korea residents often owe no U.S. tax after the Foreign Tax Credit, so the ACTC is money you actually receive.',
          { table: {
            headers: ['Tax year', 'Maximum credit per child', 'Refundable (ACTC) maximum'],
            rows: [
              ['2026 (filed in 2027)', 'USD 2,200', 'USD 1,700'],
              ['2027 (filed in 2028)', 'USD 2,300', 'USD 1,800'],
            ],
          } },
          { callout: { tone: 'info', text: 'The 2027 amounts come from the inflation adjustments the IRS announced in November 2026 (Rev. Proc. 2026-35).' } },
        ],
      },
      {
        h: 'Who qualifies',
        body: [
          'The main IRS requirements are:',
          { list: [
            'The child is under 17 at the end of the tax year',
            'The child is a U.S. citizen, U.S. national, or U.S. resident alien',
            'The child lived with you for more than half the year',
            'The child has a Social Security number valid for employment, issued before the return due date (including extensions)',
            'You (or your spouse, on a joint return) also have an SSN valid for employment',
            'The child is your dependent and did not provide more than half of their own support',
          ] },
          { callout: { tone: 'warn', text: 'No SSN, no credit. A child born in Korea needs a Consular Report of Birth Abroad (CRBA) from the U.S. Embassy before applying for an SSN, and the SSN must be issued before the return due date (including extensions).' } },
        ],
      },
      {
        h: 'How much is refundable',
        body: [
          'The refundable amount depends on earned income.',
          { list: [
            'You need at least USD 2,500 of earned income (wages or self-employment income).',
            'The refund is generally the smaller of 15% of earned income above USD 2,500 and the number of children times the per-child refundable cap.',
            'With three or more qualifying children, Part II-B of Schedule 8812 applies, and you may qualify for the ACTC even with earned income under USD 2,500.',
          ] },
          { table: {
            headers: ['Example (2026, two children)', 'Earned income', 'ACTC limit', 'Estimated refund'],
            rows: [
              ['A', 'USD 15,000', '(15,000 − 2,500) × 15% = 1,875', 'USD 1,875'],
              ['B', 'USD 40,000', '(40,000 − 2,500) × 15% = 5,625 → capped at 1,700 × 2', 'USD 3,400'],
            ],
          } },
          'These are simplified examples that assume zero U.S. tax. Actual amounts depend on your other income and credits.',
        ],
      },
      {
        h: 'Choosing the FEIE removes the refund',
        body: [
          'The Schedule 8812 instructions state that if you file Form 2555 (FEIE), you cannot claim the Additional Child Tax Credit. Excluding your wages with the FEIE leaves only the non-refundable part of the credit.',
          'Korean wages have already been taxed in Korea, so using the Foreign Tax Credit (Form 1116) instead of the FEIE often brings U.S. tax to zero and keeps the ACTC refund.',
          { table: {
            headers: ['Method', 'U.S. income tax', 'Refundable credit (ACTC)'],
            rows: [
              ['FEIE (Form 2555)', 'Mostly zero by excluding wages', 'Not available'],
              ['Foreign Tax Credit (Form 1116)', 'Mostly zero by offsetting Korean tax', 'Available if you qualify'],
            ],
          } },
          { callout: { tone: 'warn', text: 'If you revoke the FEIE, you generally cannot elect it again for five years without IRS approval. Model several years of income and family plans before switching.' } },
        ],
      },
      {
        h: 'Higher incomes get less',
        body: [
          'You can claim the full credit if your income is not more than USD 200,000 (USD 400,000 on a joint return); above that, you may get a partial credit. The income figure is the modified AGI computed on Schedule 8812.',
        ],
      },
      {
        h: 'If your child does not qualify',
        body: [
          { list: [
            'Children 17 or older, or dependents with an ITIN instead of an SSN, may qualify for the Credit for Other Dependents (up to USD 500 each). It is non-refundable, and the dependent must be a U.S. citizen, U.S. national or U.S. resident alien.',
            'A child who is not a U.S. citizen, U.S. national or U.S. resident alien does not qualify. For a child born in Korea, check U.S. citizenship (CRBA) first.',
            'Separate rules decide which divorced or separated parent claims the child.',
          ] },
        ],
      },
      {
        h: 'If you missed it in past years',
        body: [
          'If you left the credit off a filed return, claim it with an amended return (Form 1040-X). A refund claim must be made within three years of filing the original return, or two years of paying the tax.',
          'If you never filed, the Streamlined procedures for taxpayers abroad let you file three years of returns and include the credit.',
          { callout: { tone: 'info', text: 'The taxpayer SSN requirement and other rules changed under the July 2025 law. Earlier years follow the rules in force for that year.' } },
        ],
      },
    ],

    faq: [
      {
        q: 'I live in Korea and owe no U.S. tax. Can I still get the Child Tax Credit?',
        a: 'Yes. The refundable part (ACTC) is paid even when you owe nothing, as long as you have at least USD 2,500 of earned income and do not file Form 2555 (FEIE).',
      },
      {
        q: 'My child was born in Korea and has no SSN. What should I do?',
        a: 'Apply for a Consular Report of Birth Abroad (CRBA) and passport at the U.S. Embassy, then apply for an SSN. It must be issued before the return due date (including extensions) to claim the credit for that year.',
      },
      {
        q: 'My spouse is not American and has no ITIN. Can I still claim it?',
        a: 'If you have an SSN valid for employment and the child qualifies, you can claim it on a married-filing-separately or head-of-household return. A joint return needs an SSN or ITIN for your spouse.',
      },
      {
        q: 'I have always used the FEIE. Can I switch?',
        a: 'Yes, but revoking the FEIE generally blocks re-electing it for five years. Compare both methods over your expected income, children and residence plans before deciding.',
      },
    ],

    cta: {
      title: 'Find out whether you can claim the credit',
      text: 'We compare the FEIE and the Foreign Tax Credit for your refund and check for credits missed in past years.',
      button: 'Request a consultation',
    },

    disclaimer:
      'This page is general information, not tax advice. Amounts, thresholds, and forms change by tax year, and your specific situation requires professional review.',

    sources: [
      { label: 'IRS — Child Tax Credit', url: 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit' },
      { label: 'IRS — Instructions for Schedule 8812 (Form 1040)', url: 'https://www.irs.gov/instructions/i1040s8' },
      { label: 'IRS — Tax year 2027 inflation adjustments (Rev. Proc. 2026-35)', url: 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts' },
      { label: 'IRS Publication 54 (Tax Guide for U.S. Citizens and Residents Abroad)', url: 'https://www.irs.gov/forms-pubs/about-publication-54' },
    ],

    related: [
      { path: '/feie', label: { ko: '해외근로소득 공제(FEIE)', en: 'FEIE Guide' } },
      { path: '/nonresident-spouse', label: { ko: '배우자가 미국인이 아닐 때', en: 'Nonresident Alien Spouse' } },
      { path: '/streamlined', label: { ko: 'Streamlined 간소화 절차', en: 'Streamlined Procedures' } },
      { path: '/amended-return', label: { ko: '수정 신고(1040-X)', en: 'Amended Return' } },
    ],
  },
};
