// 미국 세금 신고 연장 (해외 거주자 자동 연장 · Form 4868 · 추가 연장) 랜딩 콘텐츠.
//
// IRS 대조 (2026-11-30):
//   - 해외 거주자 자동 2개월 연장(6월 15일), 자격 요건, 사유 진술서 첨부, 4월 15일부터 이자,
//     부부 별도 신고 시 해당 배우자만 적용 — irs.gov "U.S. citizens and resident aliens abroad –
//     automatic 2-month extension" 페이지
//   - Form 4868(10월 15일), 해외 거주자 재량 추가 연장(12월 15일, 10월 15일까지 서면 요청), Form 2350,
//     FBAR 4월 15일 → 10월 15일 자동 연장 — Publication 54
//   - 미신고 가산세 월 5%(최대 25%), 60일 초과 시 최소 $525(2025-12-31 이후 기한분) 또는 세액 100% 중 적은 금액,
//     미납 가산세 월 0.5%(분납 승인 시 0.25%) — irs.gov failure-to-file / failure-to-pay penalty 페이지
//   - 환급 청구 기한(3년/2년 중 늦은 날) — irs.gov "Time you can claim a credit or refund"
// 원칙: IRS 문서에 명시된 내용만 쓴다. 확인되지 않은 내용은 넣지 않는다.

export default {
  slug: 'tax-extension',
  updated: '2026-11-30', // 내용을 고칠 때마다 갱신 (sitemap lastmod · Article dateModified)
  name: { ko: '신고 연장', en: 'Extension' },
  summary: {
    ko: '해외 거주자는 6월 15일 자동 연장, Form 4868로 10월 15일까지. 연장은 신고 기한만 늦출 뿐 이자는 4월 15일부터 붙습니다.',
    en: 'Taxpayers abroad get an automatic extension to June 15 and can extend to October 15 with Form 4868. Interest still runs from April 15.',
  },

  ko: {
    h1: '미국 세금 신고 연장 가이드 (해외 거주자 6월·10월·12월)',
    lead:
      '한국에 사는 미국 시민권자·영주권자는 신고 기한이 자동으로 2개월 연장되고, 필요하면 10월, 상황에 따라 12월까지 늦출 수 있습니다. 다만 연장은 "신고" 기한일 뿐, 낼 세금이 있으면 4월 15일부터 이자가 붙습니다.',
    reviewNote: '최종 업데이트: 2026년 11월',

    sections: [
      {
        h: '2026 과세연도(2027년 신고) 기한 한눈에 보기',
        body: [
          { table: {
            headers: ['기한', '내용', '방법'],
            rows: [
              ['2027년 4월 15일 (목)', '원래 신고·납부 기한', '세금이 있다면 이날까지 내야 이자가 붙지 않음'],
              ['2027년 6월 15일 (화)', '해외 거주자 자동 연장 기한', '별도 신청 없음. 신고서에 해외 거주 사유 진술서 첨부'],
              ['2027년 10월 15일 (금)', 'Form 4868 연장 기한', 'Form 4868을 기한(해외 거주자는 6월 15일) 안에 제출'],
              ['2027년 12월 15일 (수)', '해외 거주자 추가 재량 연장', '10월 15일까지 IRS에 서면 요청, 거절될 때만 통지'],
            ],
          } },
          { callout: { tone: 'warn', text: '어떤 연장도 세금 납부 기한을 늦춰 주지는 않습니다. 낼 세금이 있다면 4월 15일 기준으로 이자가 계산되므로, 금액을 추정해 먼저 내 두는 것이 안전합니다.' } },
        ],
      },
      {
        h: '6월 15일 자동 연장 — 누가 받나',
        body: [
          '원래 신고 기한(4월 15일)에 아래 중 하나에 해당하는 미국 시민권자·거주 외국인은 신청 없이 6월 15일까지 신고 기한이 연장됩니다.',
          { list: [
            '미국과 푸에르토리코 밖에 살면서, 주된 사업장이나 근무지도 미국·푸에르토리코 밖에 있는 경우',
            '미국·푸에르토리코 밖에서 군 복무 중인 경우',
          ] },
          { list: [
            '신고서에 두 경우 중 어디에 해당하는지 적은 진술서를 첨부해야 합니다.',
            '부부 공동 신고라면 둘 중 한 명만 해당돼도 됩니다. 별도 신고라면 해당하는 배우자에게만 적용됩니다.',
            '기한이 주말·공휴일이면 다음 영업일로 넘어갑니다.',
          ] },
        ],
      },
      {
        h: '10월 15일까지 — Form 4868',
        body: [
          '6월 15일까지도 준비가 어렵다면 Form 4868을 제출해 10월 15일까지 신고 기한을 늘릴 수 있습니다.',
          { list: [
            '해외 거주자는 Form 4868의 8번 칸(해외 거주 미국 시민권자·거주자)에 표시합니다.',
            '6월 15일 자동 연장을 받은 경우, 추가 4개월 연장은 자동 연장 기한(6월 15일)까지 요청하면 됩니다.',
          ] },
        ],
      },
      {
        h: '12월 15일까지 — 추가 재량 연장',
        body: [
          '해외에 있는 납세자는 10월 15일 기한 이후로 2개월을 더 요청할 수 있습니다. 자동이 아닌 IRS 재량이므로 아래 방식으로 요청합니다.',
          { list: [
            '10월 15일까지 IRS에 서면(편지)으로 요청하고, 추가 시간이 필요한 사유를 설명합니다.',
            'IRS는 거절할 때만 통지합니다.',
            '6개월 연장(10월 15일)에 더해 받는 연장입니다.',
            'Form 2350으로 연장을 승인받은 경우에는 이용할 수 없습니다.',
          ] },
        ],
      },
      {
        h: 'FEIE 요건을 기다리는 경우 — Form 2350',
        body: [
          '한국으로 이주한 첫 해에는 아직 실제 거주 판정이나 330일 물리적 체류 판정을 충족하지 못해 FEIE를 쓸 수 없는 경우가 있습니다. 이때는 Form 2350으로 요건을 충족할 때까지 신고 기한을 늘릴 수 있습니다.',
          { list: [
            '원래 신고 기한(해외 거주자는 자동 연장 기한) 안에 제출합니다.',
            '일반적으로 요건 충족 예상일부터 30일 뒤까지 연장됩니다.',
          ] },
        ],
      },
      {
        h: 'FBAR는 따로 자동 연장',
        body: [
          'FBAR(FinCEN 114)의 기한은 4월 15일이지만, 별도 신청 없이 10월 15일까지 자동 연장됩니다. 소득세 신고를 12월로 미뤄도 FBAR는 10월 15일까지 내야 합니다.',
        ],
      },
      {
        h: '기한을 놓치면 — 가산세와 이자',
        body: [
          { table: {
            headers: ['항목', '내용'],
            rows: [
              ['미신고 가산세 (Failure to file)', '미납 세액의 월 5%, 최대 25%'],
              ['60일 넘게 늦은 경우 최소 가산세', 'USD 525와 미납 세액의 100% 중 적은 금액 (2025년 12월 31일 이후 기한인 신고서)'],
              ['미납 가산세 (Failure to pay)', '미납 세액의 월 0.5%, 최대 25%. 기한 내 신고 후 분납 승인 시 월 0.25%'],
              ['이자', '원래 기한(4월 15일)부터 실제 납부일까지'],
            ],
          } },
          { callout: { tone: 'info', text: '환급 청구는 신고서를 제출한 날부터 3년 또는 세금을 낸 날부터 2년 중 늦은 날까지 해야 합니다. 기한 전에 제출한 신고서는 기한일에 제출한 것으로 봅니다.' } },
        ],
      },
    ],

    faq: [
      {
        q: '한국에 살면 6월 15일까지 아무것도 안 해도 되나요?',
        a: '신고는 6월 15일까지 해도 되지만, 신고서에 해외 거주 사유 진술서를 첨부해야 합니다. 낼 세금이 있다면 4월 15일부터 이자가 붙으므로 미리 납부하는 것이 좋습니다.',
      },
      {
        q: 'Form 4868을 내면 세금도 10월에 내면 되나요?',
        a: '아닙니다. Form 4868은 신고 기한만 늘려 줍니다. 세금은 4월 15일까지 내지 않으면 이자와 미납 가산세가 붙을 수 있습니다.',
      },
      {
        q: '여러 해 동안 신고를 안 했는데 지금 연장할 수 있나요?',
        a: '이미 지난 연도는 연장할 수 없습니다. 미신고 연도가 있다면 Streamlined 절차 등으로 정리하는 방법을 검토합니다.',
      },
    ],

    cta: {
      title: '기한이 다가온다면 지금 상담하세요',
      text: '연장 신청과 예상 세액 계산, 6월·10월 기한에 맞춘 신고 일정을 함께 정리해 드립니다.',
      button: '상담 신청하기',
    },

    disclaimer:
      '본 페이지는 일반적인 정보 제공을 위한 것이며 세무 자문이 아닙니다. 금액·기준·서식은 과세연도에 따라 달라지며, 개인의 구체적 상황에 대한 판단은 전문가 상담이 필요합니다.',

    sources: [
      { label: 'IRS — U.S. citizens and resident aliens abroad: automatic 2-month extension', url: 'https://www.irs.gov/individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad-automatic-2-month-extension-of-time-to-file' },
      { label: 'IRS Publication 54 (해외 거주 미국 시민·영주권자 세금 안내)', url: 'https://www.irs.gov/forms-pubs/about-publication-54' },
      { label: 'IRS — About Form 4868', url: 'https://www.irs.gov/forms-pubs/about-form-4868' },
      { label: 'IRS — Failure to file penalty', url: 'https://www.irs.gov/payments/failure-to-file-penalty' },
      { label: 'IRS — Failure to pay penalty', url: 'https://www.irs.gov/payments/failure-to-pay-penalty' },
    ],

    related: [
      { path: '/tax-calendar', label: { ko: '2027년 세금신고 일정', en: '2027 Tax Calendar' } },
      { path: '/feie', label: { ko: '해외근로소득 공제(FEIE)', en: 'FEIE Guide' } },
      { path: '/fbar', label: { ko: 'FBAR 신고 안내', en: 'FBAR Filing' } },
      { path: '/streamlined', label: { ko: 'Streamlined 간소화 절차', en: 'Streamlined Procedures' } },
    ],
  },

  en: {
    h1: 'U.S. Tax Filing Extensions for Americans Abroad (June, October, December)',
    lead:
      'U.S. citizens and green card holders in Korea get an automatic two-month extension, can extend to October, and in some cases to December. An extension only moves the filing date; interest on unpaid tax runs from April 15.',
    reviewNote: 'Last updated: November 2026',

    sections: [
      {
        h: 'Deadlines for tax year 2026 (filed in 2027)',
        body: [
          { table: {
            headers: ['Date', 'What', 'How'],
            rows: [
              ['April 15, 2027 (Thu)', 'Regular filing and payment deadline', 'Pay any tax by this date to avoid interest'],
              ['June 15, 2027 (Tue)', 'Automatic extension for taxpayers abroad', 'No request needed; attach a statement explaining why you qualify'],
              ['October 15, 2027 (Fri)', 'Form 4868 extension', 'File Form 4868 by the due date (June 15 if abroad)'],
              ['December 15, 2027 (Wed)', 'Additional discretionary extension for taxpayers abroad', 'Request by letter by October 15; the IRS notifies you only if denied'],
            ],
          } },
          { callout: { tone: 'warn', text: 'No extension moves the payment deadline. If you owe tax, interest is figured from April 15, so estimate and pay early.' } },
        ],
      },
      {
        h: 'The automatic June 15 extension',
        body: [
          'U.S. citizens and resident aliens get until June 15 without asking if, on April 15, they are:',
          { list: [
            'Living outside the U.S. and Puerto Rico with their main place of business or post of duty outside the U.S. and Puerto Rico, or',
            'In military service on duty outside the U.S. and Puerto Rico',
          ] },
          { list: [
            'Attach a statement to your return saying which situation qualifies you.',
            'On a joint return, only one spouse needs to qualify. On separate returns, it applies only to the spouse who qualifies.',
            'Weekend and holiday due dates move to the next business day.',
          ] },
        ],
      },
      {
        h: 'To October 15: Form 4868',
        body: [
          'If June 15 is still too soon, file Form 4868 to extend the filing deadline to October 15.',
          { list: [
            'Taxpayers abroad check the line 8 box on Form 4868 (out of the country and a U.S. citizen or resident).',
            'If you have the automatic two-month extension, request the additional four months by June 15, the automatic extended due date.',
          ] },
        ],
      },
      {
        h: 'To December 15: the discretionary extension',
        body: [
          'Taxpayers out of the country can ask for two more months beyond October 15. It is at the IRS’s discretion:',
          { list: [
            'Send a letter to the IRS by October 15 explaining why you need more time.',
            'The IRS notifies you only if the request is denied.',
            'It comes in addition to the six-month extension to October 15.',
            'It is not available if you have an approved extension on Form 2350.',
          ] },
        ],
      },
      {
        h: 'Waiting to qualify for the FEIE: Form 2350',
        body: [
          'In your first year in Korea you may not yet meet the bona fide residence or 330-day physical presence test. Form 2350 extends the filing deadline until you can qualify.',
          { list: [
            'File it by the regular due date (or the automatic extended date if abroad).',
            'The extension generally runs to 30 days after the date you expect to qualify.',
          ] },
        ],
      },
      {
        h: 'FBAR has its own automatic extension',
        body: [
          'The FBAR (FinCEN 114) is due April 15 but is automatically extended to October 15. Even if your income tax return goes to December, the FBAR is still due October 15.',
        ],
      },
      {
        h: 'Missing the deadline: penalties and interest',
        body: [
          { table: {
            headers: ['Item', 'Amount'],
            rows: [
              ['Failure to file', '5% of unpaid tax per month, up to 25%'],
              ['Minimum if more than 60 days late', 'The lesser of USD 525 or 100% of the unpaid tax (returns due after December 31, 2025)'],
              ['Failure to pay', '0.5% of unpaid tax per month, up to 25%; 0.25% during an approved payment plan if filed on time'],
              ['Interest', 'From the regular due date (April 15) until paid'],
            ],
          } },
          { callout: { tone: 'info', text: 'A refund claim must be filed within 3 years from the date you filed the return or 2 years from the date you paid the tax, whichever is later. A return filed before its due date is treated as filed on the due date.' } },
        ],
      },
    ],

    faq: [
      {
        q: 'If I live in Korea, can I do nothing until June 15?',
        a: 'You can file by June 15, but attach the statement explaining why you qualify. If you owe tax, interest runs from April 15, so pay early.',
      },
      {
        q: 'If I file Form 4868, can I pay in October?',
        a: 'No. Form 4868 extends only the filing date. Tax not paid by April 15 can incur interest and the failure-to-pay penalty.',
      },
      {
        q: 'I have not filed for several years. Can I extend now?',
        a: 'Past due years cannot be extended. If you have unfiled years, consider the Streamlined procedures.',
      },
    ],

    cta: {
      title: 'Deadline coming up? Talk to us now',
      text: 'We handle the extension, estimate what you owe, and plan your filing around the June and October deadlines.',
      button: 'Request a consultation',
    },

    disclaimer:
      'This page is general information, not tax advice. Amounts, thresholds, and forms change by tax year, and your specific situation requires professional review.',

    sources: [
      { label: 'IRS — U.S. citizens and resident aliens abroad: automatic 2-month extension', url: 'https://www.irs.gov/individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad-automatic-2-month-extension-of-time-to-file' },
      { label: 'IRS Publication 54 (Tax Guide for U.S. Citizens and Residents Abroad)', url: 'https://www.irs.gov/forms-pubs/about-publication-54' },
      { label: 'IRS — About Form 4868', url: 'https://www.irs.gov/forms-pubs/about-form-4868' },
      { label: 'IRS — Failure to file penalty', url: 'https://www.irs.gov/payments/failure-to-file-penalty' },
      { label: 'IRS — Failure to pay penalty', url: 'https://www.irs.gov/payments/failure-to-pay-penalty' },
    ],

    related: [
      { path: '/tax-calendar', label: { ko: '2027년 세금신고 일정', en: '2027 Tax Calendar' } },
      { path: '/feie', label: { ko: '해외근로소득 공제(FEIE)', en: 'FEIE Guide' } },
      { path: '/fbar', label: { ko: 'FBAR 신고 안내', en: 'FBAR Filing' } },
      { path: '/streamlined', label: { ko: 'Streamlined 간소화 절차', en: 'Streamlined Procedures' } },
    ],
  },
};
