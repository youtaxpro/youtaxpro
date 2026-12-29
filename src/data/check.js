// 신고 대상 진단기(/check) 질문·문구·판정 규칙. Vue 의존성이 없어야 한다.
// 기준 근거: IRS Form 1040·8938·3520·5471·8621 instructions, IRS FBAR 안내, 2026년 인플레이션 조정(IR-2025-103).
// ⚠️ 금액은 2026년 소득(2027년 신고) 기준이며 매년 갱신할 것.

export const checkIntro = {
  title: '나도 미국에 신고해야 할까?',
  lead: '몇 가지 질문에 답하면 확인이 필요한 미국 신고를 알려 드립니다. 이름과 연락처는 묻지 않으며, 답변은 저장하지 않습니다.',
  start: '시작하기',
  filingsTitle: '이런 신고를 확인할 수 있어요',
};

export const questions = {
  status: {
    title: '현재 어디에 해당하나요?',
    help: '영주권 카드가 만료됐거나 한국에 오래 살았어도, 영주권을 정식으로 반납하지 않았다면 “미국 영주권자”를 선택하세요.',
    options: [
      ['citizen', '미국 시민권자', '한국 국적도 함께 있는 경우 포함'],
      ['greencard', '미국 영주권자'],
      ['former', '시민권을 포기했거나 영주권을 반납했음'],
      ['none', '모두 아님'],
      ['unsure', '잘 모르겠음'],
    ],
  },
  exitWhen: {
    title: '언제 포기하거나 반납했나요?',
    options: [
      ['before', '2025년 또는 그 이전'],
      ['recent', '2026년 이후'],
      ['unsure', '잘 모르겠음'],
    ],
  },
  exitFiled: {
    title: '포기하거나 반납한 해의 미국 신고와 Form 8854를 제출했나요?',
    options: [
      ['yes', '제출했음', '제출 대상이 아니라고 확인받은 경우 포함'],
      ['no', '제출하지 않았음'],
      ['unsure', '잘 모르겠음'],
    ],
  },
  usIncome: {
    title: '2026년에 미국에서 생긴 소득이 있나요?',
    options: [
      ['yes', '있음', '미국 부동산 임대·매각, 미국에서 일한 급여 등'],
      ['no', '없음'],
      ['unsure', '잘 모르겠음'],
    ],
  },
  marital: {
    title: '2026년 말 기준 결혼 상태는?',
    options: [
      ['single', '미혼'],
      ['usSpouse', '기혼, 배우자가 미국 시민권자·영주권자'],
      ['foreignSpouse', '기혼, 배우자가 미국 시민권자·영주권자가 아님'],
    ],
  },
  income: {
    title: '2026년 소득은 어디에 해당하나요?',
    help: '한국과 다른 나라 소득을 모두 합쳐 생각해 주세요.',
    options: [
      ['over', '합계가 16,100달러 이상'],
      ['under', '합계가 16,100달러 미만'],
      ['zero', '소득이 전혀 없음'],
      ['unsure', '잘 모르겠음'],
    ],
    extra: { key: 'selfEmployed', label: '사업·프리랜서 순소득이 400달러 이상' },
  },
  accounts: {
    title: '2026년 중 미국 밖 금융계좌의 합계가 가장 많았을 때는?',
    help: '은행, 증권 계좌 등을 모두 합쳐 주세요. 서명 권한만 있는 계좌도 포함합니다.',
    options: [
      ['low', '1만 달러 이하'],
      ['mid', '1만 달러 초과 ~ 20만 달러 이하'],
      ['high', '20만 달러 초과'],
      ['unsure', '잘 모르겠음'],
    ],
  },
  assets: {
    title: '해당하는 것을 모두 골라 주세요.',
    multiple: true,
    options: [
      ['fund', '한국 펀드나 ETF를 갖고 있음'],
      ['corp', '한국 법인 지분을 10% 이상 갖고 있음'],
      ['gift', '2026년에 미국인이 아닌 가족 등에게서 받은 증여·상속이 합계 10만 달러 초과'],
      ['none', '해당 없음'],
    ],
  },
  past: {
    title: '지난 몇 년간 미국 신고를 했나요?',
    options: [
      ['all', '필요한 신고를 모두 했음'],
      ['some', '빠뜨린 해나 신고가 있음'],
      ['never', '한 번도 하지 않음'],
      ['unsure', '잘 모르겠음'],
    ],
  },
};

// 2026년 전에 포기·반납을 마친 사람. 2026년 소득은 비거주 외국인 기준으로 안내한다.
const leftBefore = (a) => a.status === 'former' && a.exitWhen === 'before';

// 시민권자·영주권자가 아니면 미국 소득만 묻고 바로 결과로 간다.
export function stepsFor(answers) {
  if (leftBefore(answers)) return ['status', 'exitWhen', 'exitFiled', 'usIncome'];
  if (answers.status === 'former') return ['status', 'exitWhen', 'marital', 'income', 'accounts', 'assets', 'past'];
  if (answers.status === 'none') return ['status', 'usIncome'];
  return ['status', 'marital', 'income', 'accounts', 'assets', 'past'];
}

export function isAnswered(key, answers) {
  const value = answers[key];
  return questions[key].multiple ? Array.isArray(value) && value.length > 0 : Boolean(value);
}

export const cards = {
  identity: { title: '신분 확인', text: '미국에서 태어났거나 부모가 미국 시민권자라면, 본인도 시민권자인지 먼저 확인해 보세요.', to: '/contactus', link: '문의하기' },
  return: { title: '소득세 신고 (Form 1040)', text: '소득세 신고 대상인지 확인이 필요합니다. 미국에 낼 세금이 없어도 신고 의무는 따로 판단합니다.', to: '/tax-return' },
  fbar: { title: 'FBAR (해외 금융계좌 보고)', text: '해외 금융계좌 합계가 한 번이라도 1만 달러를 넘었다면 FBAR 대상입니다. 소득세 신고와는 별도로 제출합니다.', to: '/fbar' },
  fatca: { title: 'FATCA (Form 8938)', text: '해외 금융자산이 기준 금액을 넘는지 확인이 필요합니다. 기준은 거주지와 부부 공동신고 여부에 따라 다릅니다.', to: '/fatca' },
  pfic: { title: '해외 펀드 (Form 8621)', text: '한국 펀드와 ETF는 대부분 PFIC에 해당합니다. 보유 금액, 분배금, 매도 여부에 따라 보고가 필요한지 확인해야 합니다.', to: '/pfic' },
  corp: { title: '한국 법인 (Form 5471)', text: '한국 법인 지분이 10% 이상이면 별도 보고 대상인지 확인이 필요합니다.', to: '/korean-corporation' },
  gift: { title: '증여·상속 (Form 3520)', text: '세금이 없더라도 받은 사실을 보고해야 할 수 있습니다.', to: '/gift-inheritance' },
  exit: { title: '국적포기·영주권 반납 (Form 8854)', text: '포기하거나 반납한 해의 신고와 Form 8854를 제출했는지 확인이 필요합니다.', to: '/exit-tax' },
  nonresident: { title: '비거주 외국인 신고 (Form 1040-NR)', text: '미국에서 생긴 소득은 미국 시민권자나 영주권자가 아니어도 신고 대상일 수 있습니다.', to: '/nonresident' },
  past: { title: '지난 미신고 정리', text: '고의가 아니었다면 Streamlined 간소화 절차를 이용할 수 있는지 확인해 보세요.', to: '/streamlined' },
};

// 답변 → { identity: 신분 확인 카드를 보여 줄지, filings: 카드 키 목록 }
export function evaluate(a) {
  if (a.status === 'none') {
    return { identity: false, filings: a.usIncome === 'no' ? [] : ['nonresident'] };
  }
  if (leftBefore(a)) {
    const left = [];
    if (a.exitFiled !== 'yes') left.push('exit');
    if (a.usIncome !== 'no') left.push('nonresident');
    return { identity: false, filings: left };
  }
  const assets = a.assets || [];
  const filings = [];
  if (a.status === 'former') filings.push('exit');

  // 배우자가 미국인이 아니면 부부 별도신고 기준(5달러)이 적용될 수 있어 소득이 있으면 모두 안내한다.
  const needsReturn =
    a.income === 'over' ||
    a.income === 'unsure' ||
    Boolean(a.selfEmployed) ||
    (a.marital === 'foreignSpouse' && a.income === 'under');
  if (needsReturn) filings.push('return');
  if (a.accounts !== 'low') filings.push('fbar');
  // 소득세 신고 의무가 없으면 Form 8938도 내지 않는다.
  if (needsReturn && (a.accounts === 'high' || a.accounts === 'unsure')) filings.push('fatca');
  if (assets.includes('fund')) filings.push('pfic');
  if (assets.includes('corp')) filings.push('corp');
  if (assets.includes('gift')) filings.push('gift');
  if (filings.length && a.past !== 'all') filings.push('past');

  return { identity: a.status === 'unsure', filings };
}

// 진단 결과에서 연결하는 가이드 — 시작 화면의 신고 목록과, 가이드 글의 진단기 배너에 쓴다.
export const filingLinks = Object.entries(cards)
  .filter(([key]) => key !== 'identity')
  .map(([, { title, to }]) => ({ title, to }));
export const guidesWithCheck = filingLinks.map((f) => f.to);
export const guideBanner = {
  title: '나도 신고 대상일까?',
  text: '몇 가지 질문에 답하면 확인이 필요한 신고를 알려 드립니다.',
  button: '1분 만에 확인하기',
};

export const resultCopy = {
  some: '이 결과는 선택하신 답변을 바탕으로 한 안내입니다. 실제 신고 여부는 상담에서 자세히 확인해 드립니다.',
  none: '나이, 신고 방식, 원천징수 여부에 따라 달라질 수 있습니다. 확실하지 않다면 문의해 주세요.',
};

export function resultTitle({ identity, filings }) {
  if (filings.length) return `확인이 필요한 신고 ${filings.length}가지`;
  if (identity) return '먼저 신분을 확인해 보세요';
  return '선택하신 답변에서는 확인이 필요한 신고가 나오지 않았습니다';
}
