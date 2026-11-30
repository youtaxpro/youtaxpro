// 배우자 중 한 명만 미국인인 경우 (비거주 외국인 배우자, Nonresident Alien Spouse) 랜딩 콘텐츠.
//
// IRS 대조 (2026-11-30):
//   - 비거주 배우자를 거주자로 취급하는 선택(공동 신고), 전 세계 소득 신고, 서명 진술서 첨부,
//     철회·사망·법적 별거·기록 미비 시 종료, 종료 후 재선택 불가, SSN 또는 ITIN 필요,
//     1040-X로 늦게 선택 가능 — irs.gov Nonresident spouse 페이지
//   - 표준공제 2026: 단독·별도 $16,100 / 공동 $32,200 / 세대주 $24,150 — IR-2025-103 (Rev. Proc. 2025-32)
//   - 표준공제 2027: $16,600 / $33,200 / $24,925, 비시민권자 배우자 증여 연간 비과세 2026 $194,000 · 2027 $201,000 — IR-2026-133
//   - "NRA" 기재(Form 1040 instructions), 별도 신고 제한(Pub 501), 선택한 배우자는 Form 8938 specified individual(i8938),
//     비거주 배우자는 세대주 판정 시 미혼 취급(Pub 501)
// 원칙: IRS 문서에 명시된 내용만 쓴다. 확인되지 않은 내용은 넣지 않는다.

export default {
  slug: 'nonresident-spouse',
  updated: '2026-11-30', // 내용을 고칠 때마다 갱신 (sitemap lastmod · Article dateModified)
  name: { ko: '외국인 배우자', en: 'Nonresident Spouse' },
  summary: {
    ko: '배우자 중 한 명만 미국 시민권자·영주권자일 때 별도 신고, 공동 신고 선택, 세대주 신고 중 무엇이 유리한지 정리했습니다.',
    en: 'When only one spouse is a U.S. citizen or green card holder: separate return, the joint-filing election, or head of household.',
  },

  ko: {
    h1: '배우자 중 한 명만 미국인일 때 미국 세금 신고',
    lead:
      '본인은 미국 시민권자·영주권자이고 배우자는 한국인(미국 비거주 외국인)이라면, 신고 유형을 어떻게 고르느냐에 따라 세금과 신고 부담이 크게 달라집니다. 선택지 세 가지와 각각의 장단점을 정리했습니다.',
    reviewNote: '최종 업데이트: 2026년 11월 · 2027년 인플레이션 조정(Rev. Proc. 2026-35) 반영',

    sections: [
      {
        h: '세 가지 신고 방법',
        body: [
          '미국 세법에서 배우자가 미국 시민권자·영주권자가 아니고 미국에 살지도 않으면 "비거주 외국인 배우자(nonresident alien spouse)"로 봅니다. 이때 미국인 배우자는 아래 중 하나로 신고합니다.',
          { table: {
            headers: ['방법', '배우자 소득 신고', '주요 조건'],
            rows: [
              ['부부 별도 신고 (Married Filing Separately)', '하지 않음', '가장 기본적인 방법. 배우자가 SSN·ITIN이 없고 발급 대상도 아니면 배우자 번호 칸에 "NRA" 기재'],
              ['세대주 신고 (Head of Household)', '하지 않음', '배우자가 아닌 부양가족(예: 미국 시민권자 자녀)이 있고 생활비의 절반 넘게 부담'],
              ['공동 신고 선택 (배우자를 거주자로 취급)', '배우자의 전 세계 소득까지 신고', '부부가 함께 서명한 선택 진술서 첨부, 배우자 SSN 또는 ITIN 필요'],
            ],
          } },
        ],
      },
      {
        h: '1. 부부 별도 신고',
        body: [
          '가장 많이 쓰는 방법입니다. 미국인 배우자 본인의 소득만 신고하고, 한국인 배우자의 소득·계좌는 미국 신고 대상이 되지 않습니다.',
          { list: [
            '표준공제가 공동 신고의 절반(2026년 USD 16,100)이고 세율 구간도 공동 신고보다 불리합니다.',
            '다만 한국 거주자는 외국납부세액공제나 FEIE로 미국 세금이 0이 되는 경우가 많아, 세율 차이가 실제 세금에 영향을 주지 않을 때도 많습니다.',
            '별도 신고자는 교육 세액공제를 받을 수 없고, 근로장려세액공제(EIC)는 자격을 갖춘 자녀가 있는 등 일정 요건을 충족할 때만 받을 수 있으며, 입양비 공제도 대부분 받을 수 없습니다.',
          ] },
        ],
      },
      {
        h: '2. 세대주(Head of Household) 신고',
        body: [
          '공동 신고를 선택하지 않았다면 세대주 신고가 가능한지 먼저 확인합니다. 배우자가 비거주 외국인이면 세대주 요건을 볼 때 미혼으로 취급되기 때문입니다.',
          { list: [
            '배우자가 아닌 부양가족(예: 미국 시민권자 자녀)과 함께 살아야 합니다. 비거주 배우자 자체는 세대주 신고의 근거가 될 수 없습니다.',
            '가계 유지비용의 절반을 넘게 부담해야 합니다.',
            '표준공제와 세율 구간이 별도 신고보다 유리합니다.',
          ] },
          { table: {
            headers: ['표준공제', '2026 과세연도', '2027 과세연도'],
            rows: [
              ['부부 별도 신고', 'USD 16,100', 'USD 16,600'],
              ['세대주', 'USD 24,150', 'USD 24,925'],
              ['부부 공동 신고', 'USD 32,200', 'USD 33,200'],
            ],
          } },
        ],
      },
      {
        h: '3. 배우자를 거주자로 취급해 공동 신고',
        body: [
          'IRS는 비거주 배우자를 미국 거주자로 취급해 공동 신고하는 선택을 허용합니다(내국세법 6013(g)). 표준공제·세율 구간이 가장 유리하지만, 대가가 큽니다.',
          { list: [
            '선택한 해와 이후 모든 연도에 부부 모두 전 세계 소득을 미국에 신고해야 합니다.',
            '배우자도 해외 금융자산 보고(Form 8938, FATCA)의 신고 대상자(specified individual)가 됩니다.',
            '선택이 유지되는 동안 조세조약상 외국 거주자로서의 혜택은 일반적으로 받을 수 없습니다.',
            '부부가 함께 서명한 선택 진술서(이름·주소·식별번호 기재)를 첫 해 공동 신고서에 첨부합니다.',
            '배우자에게 SSN이 없으면 ITIN을 신청해야 합니다(Form W-7을 신고서와 함께 제출).',
          ] },
          { callout: { tone: 'warn', text: '선택은 철회·사망·법적 별거·기록 미비로 끝나며, 한 번 끝나면 그 부부는 이후 어느 연도에도 다시 선택할 수 없습니다. 배우자 소득이 낮은 지금만 보고 결정하면 나중에 불리해질 수 있습니다.' } },
          '나중에 선택하는 것도 가능합니다. 원래 신고일로부터 3년 또는 세금 납부일로부터 2년 중 늦은 날까지 공동 수정 신고서(Form 1040-X)로 선택할 수 있습니다.',
        ],
      },
      {
        h: '어떤 방법이 유리한가',
        body: [
          { table: {
            headers: ['상황', '검토 순서'],
            rows: [
              ['배우자 소득·금융자산이 많음', '별도 신고 또는 세대주 신고가 대체로 안전'],
              ['배우자 소득이 거의 없고, 미국인 배우자 소득이 높음', '공동 신고 선택 시 세율 이득을 계산해 비교'],
              ['미국 시민권자 자녀가 있음', '세대주 신고 가능 여부 먼저 확인'],
              ['미국으로 이주 예정', '이주 연도의 거주자 판정과 함께 검토'],
            ],
          } },
          '실제로는 외국납부세액공제·FEIE·자녀 세액공제까지 넣어 세 가지 방법을 모두 계산해 봐야 정확합니다.',
        ],
      },
      {
        h: '함께 챙길 점',
        body: [
          { list: [
            '부부 공동 명의 계좌나 배우자 계좌가 FBAR 신고 대상인지는 FBAR 가이드에서 함께 확인하세요.',
            '미국 시민권자가 아닌 배우자에게 주는 증여에는 별도의 연간 비과세 한도가 적용됩니다(2026년 USD 194,000, 2027년 USD 201,000). 공동 명의 부동산 취득·자금 이체 때 확인이 필요합니다.',
            '공동 명의 한국 부동산을 팔면 미국인 배우자 지분에 대한 양도차익을 미국에 신고해야 합니다.',
            '자녀 세액공제는 별도 신고·세대주 신고에서도 받을 수 있습니다. 미국인 배우자가 취업 가능한 SSN을 가지고 있어야 합니다.',
          ] },
        ],
      },
    ],

    faq: [
      {
        q: '한국인 배우자도 미국 세금 신고를 해야 하나요?',
        a: '미국 원천소득이 없고 공동 신고를 선택하지 않았다면 일반적으로 신고 의무가 없습니다. 공동 신고를 선택하면 배우자의 전 세계 소득도 미국 신고서에 포함됩니다.',
      },
      {
        q: '별도 신고를 하려면 배우자 ITIN이 꼭 필요한가요?',
        a: '아닙니다. Form 1040 작성 안내에 따르면 배우자가 SSN·ITIN이 없고 발급받을 필요도 없으면 배우자 번호 칸에 "NRA"라고 적습니다. 공동 신고를 선택할 때는 SSN 또는 ITIN이 필요합니다.',
      },
      {
        q: '한 번 공동 신고를 선택하면 계속 그렇게 해야 하나요?',
        a: '네. 철회하거나 다른 종료 사유가 생기기 전까지 이후 연도에도 계속 적용됩니다. 철회하면 그 부부는 다시 선택할 수 없으므로 처음에 신중히 결정해야 합니다.',
      },
      {
        q: '몇 년간 별도로 신고했는데 지금 공동 신고로 바꿀 수 있나요?',
        a: '기한 안이라면 공동 수정 신고서(Form 1040-X)로 과거 연도에 선택할 수 있습니다. 기한은 원래 신고일로부터 3년 또는 세금 납부일로부터 2년 중 늦은 날입니다.',
      },
    ],

    cta: {
      title: '세 가지 신고 방법을 모두 계산해 드립니다',
      text: '부부의 소득·자산·자녀 상황을 바탕으로 별도, 세대주, 공동 신고 중 가장 유리한 방법을 찾아 드립니다.',
      button: '상담 신청하기',
    },

    disclaimer:
      '본 페이지는 일반적인 정보 제공을 위한 것이며 세무 자문이 아닙니다. 금액·기준·서식은 과세연도에 따라 달라지며, 개인의 구체적 상황에 대한 판단은 전문가 상담이 필요합니다.',

    sources: [
      { label: 'IRS — Nonresident spouse', url: 'https://www.irs.gov/individuals/international-taxpayers/nonresident-spouse' },
      { label: 'IRS Publication 54 (해외 거주 미국 시민·영주권자 세금 안내)', url: 'https://www.irs.gov/forms-pubs/about-publication-54' },
      { label: 'IRS Publication 519 (외국인 세금 안내)', url: 'https://www.irs.gov/forms-pubs/about-publication-519' },
      { label: 'IRS — 2027년 인플레이션 조정 발표 (Rev. Proc. 2026-35)', url: 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts' },
    ],

    related: [
      { path: '/child-tax-credit', label: { ko: '자녀 세액공제 환급', en: 'Child Tax Credit' } },
      { path: '/itin', label: { ko: 'ITIN 신청', en: 'ITIN Application' } },
      { path: '/fbar', label: { ko: 'FBAR 신고 안내', en: 'FBAR Filing' } },
      { path: '/gift-inheritance', label: { ko: '증여·상속 신고(Form 3520)', en: 'Gifts & Inheritances' } },
    ],
  },

  en: {
    h1: 'U.S. Tax Filing When Only One Spouse Is American',
    lead:
      'If you are a U.S. citizen or green card holder married to a Korean spouse who is a nonresident alien, your filing status changes both the tax and the reporting burden. Here are the three options and their trade-offs.',
    reviewNote: 'Last updated: November 2026 · reflects the 2027 inflation adjustments (Rev. Proc. 2026-35)',

    sections: [
      {
        h: 'Three ways to file',
        body: [
          'A spouse who is neither a U.S. citizen nor a green card holder and does not live in the U.S. is a nonresident alien spouse. The U.S. spouse files in one of these ways:',
          { table: {
            headers: ['Option', 'Spouse’s income reported?', 'Key conditions'],
            rows: [
              ['Married filing separately', 'No', 'The default; if your spouse has no SSN or ITIN and is not required to have one, enter "NRA" in the spouse number space'],
              ['Head of household', 'No', 'You maintain a home for a dependent other than your spouse (e.g., a U.S.-citizen child)'],
              ['Election to treat spouse as resident (joint return)', 'Yes, worldwide income', 'Signed statement from both spouses; spouse needs an SSN or ITIN'],
            ],
          } },
        ],
      },
      {
        h: '1. Married filing separately',
        body: [
          'The most common choice. You report only your own income; your spouse’s income and accounts stay outside the U.S. return.',
          { list: [
            'The standard deduction is half of a joint return’s (USD 16,100 for 2026), and the brackets are less favorable than joint filing.',
            'For Korea residents, the Foreign Tax Credit or FEIE often brings U.S. tax to zero anyway, so the rate difference may not matter.',
            'Separate filers cannot take the education credits, can take the earned income credit only with a qualifying child and other requirements, and in most cases cannot take the adoption exclusion or credit.',
          ] },
        ],
      },
      {
        h: '2. Head of household',
        body: [
          'If you do not make the joint election, check head of household first. A nonresident alien spouse lets you be treated as unmarried for this status.',
          { list: [
            'You must live with a qualifying person other than your spouse, such as a U.S.-citizen child. Your nonresident spouse cannot be that person.',
            'You must pay more than half the cost of keeping up the home.',
            'The standard deduction and brackets are better than married filing separately.',
          ] },
          { table: {
            headers: ['Standard deduction', 'Tax year 2026', 'Tax year 2027'],
            rows: [
              ['Married filing separately', 'USD 16,100', 'USD 16,600'],
              ['Head of household', 'USD 24,150', 'USD 24,925'],
              ['Married filing jointly', 'USD 32,200', 'USD 33,200'],
            ],
          } },
        ],
      },
      {
        h: '3. Treating your spouse as a resident and filing jointly',
        body: [
          'The IRS lets you elect to treat a nonresident spouse as a U.S. resident and file jointly (IRC section 6013(g)). It gives the best deduction and brackets, at a cost.',
          { list: [
            'Both spouses report worldwide income for the election year and every later year.',
            'Your spouse becomes a specified individual for foreign financial asset reporting (Form 8938, FATCA).',
            'While the election is in effect, treaty benefits as a foreign resident are generally unavailable.',
            'Attach a statement signed by both spouses, with each name, address and ID number, to the first joint return.',
            'A spouse without an SSN must apply for an ITIN (Form W-7, filed with the return).',
          ] },
          { callout: { tone: 'warn', text: 'The election ends on revocation, death, legal separation or inadequate records, and once it ends neither spouse can make it again in any later year. Deciding on this year’s numbers alone can backfire.' } },
          'You can also elect late: file a joint amended return (Form 1040-X) within three years of the original return or two years of paying the tax, whichever is later.',
        ],
      },
      {
        h: 'Which option is better',
        body: [
          { table: {
            headers: ['Situation', 'Where to start'],
            rows: [
              ['Spouse has significant income or financial assets', 'Separate or head of household is usually safer'],
              ['Spouse has little income; U.S. spouse earns a lot', 'Compute the bracket benefit of the joint election'],
              ['You have a U.S.-citizen child', 'Check head of household first'],
              ['Planning to move to the U.S.', 'Review together with residency rules for the move year'],
            ],
          } },
          'The only reliable answer comes from computing all three, including the Foreign Tax Credit, FEIE and Child Tax Credit.',
        ],
      },
      {
        h: 'Related points to check',
        body: [
          { list: [
            'Check whether joint accounts or your spouse’s accounts are FBAR-reportable in our FBAR guide.',
            'Gifts to a spouse who is not a U.S. citizen have a separate annual exclusion (USD 194,000 for 2026, USD 201,000 for 2027).',
            'When jointly owned Korean property is sold, the U.S. spouse reports gain on their share.',
            'The Child Tax Credit is available on separate and head-of-household returns if the U.S. spouse has an SSN valid for employment.',
          ] },
        ],
      },
    ],

    faq: [
      {
        q: 'Does my Korean spouse have to file a U.S. return?',
        a: 'Generally not, if they have no U.S.-source income and you do not make the joint election. With the election, their worldwide income goes on the joint return.',
      },
      {
        q: 'Does my spouse need an ITIN for me to file separately?',
        a: 'No. Under the Form 1040 instructions, if your spouse does not have and is not required to have an SSN or ITIN, enter “NRA” in the spouse number space. The joint-filing election does require an SSN or ITIN.',
      },
      {
        q: 'Once we elect to file jointly, must we keep doing it?',
        a: 'Yes. It continues for later years until revoked or another ending event occurs, and once ended you cannot elect again.',
      },
      {
        q: 'We filed separately for years. Can we switch to joint for those years?',
        a: 'Within the deadline, yes, by filing a joint amended return (Form 1040-X): three years from the original return or two years from paying the tax, whichever is later.',
      },
    ],

    cta: {
      title: 'We compute all three filing options',
      text: 'Using both spouses’ income, assets and children, we find the best of separate, head of household and joint filing.',
      button: 'Request a consultation',
    },

    disclaimer:
      'This page is general information, not tax advice. Amounts, thresholds, and forms change by tax year, and your specific situation requires professional review.',

    sources: [
      { label: 'IRS — Nonresident spouse', url: 'https://www.irs.gov/individuals/international-taxpayers/nonresident-spouse' },
      { label: 'IRS Publication 54 (Tax Guide for U.S. Citizens and Residents Abroad)', url: 'https://www.irs.gov/forms-pubs/about-publication-54' },
      { label: 'IRS Publication 519 (U.S. Tax Guide for Aliens)', url: 'https://www.irs.gov/forms-pubs/about-publication-519' },
      { label: 'IRS — Tax year 2027 inflation adjustments (Rev. Proc. 2026-35)', url: 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts' },
    ],

    related: [
      { path: '/child-tax-credit', label: { ko: '자녀 세액공제 환급', en: 'Child Tax Credit' } },
      { path: '/itin', label: { ko: 'ITIN 신청', en: 'ITIN Application' } },
      { path: '/fbar', label: { ko: 'FBAR 신고 안내', en: 'FBAR Filing' } },
      { path: '/gift-inheritance', label: { ko: '증여·상속 신고(Form 3520)', en: 'Gifts & Inheritances' } },
    ],
  },
};
