// /faq 페이지 콘텐츠 (카테고리별 Q&A).
// FAQ.vue 화면과 scripts/generate-static-routes.mjs(정적 HTML·FAQPage 스키마)가 함께 사용한다.
// Vue 의존성이 없어야 한다.
// [확인] 표시는 CPA 내부 검수용(연도별 금액·기준 등)이며 화면·구조화 데이터에는 노출되지 않는다.
// link: 관련 가이드 경로(로케일 접두사 없이). 화면에서 "자세히 보기" 링크로 표시된다.

const ko = [
  {
    id: 'basics',
    title: '미국 세금 신고 기본',
    items: [
      {
        q: '한국에 살고 있는데 왜 미국에 세금 신고를 해야 하나요?',
        a: `미국은 국적(시민권) 기준으로 과세하는 나라입니다. 미국 시민권자와 영주권자는 어디에 살든 전 세계 소득을 미국에 신고해야 합니다.
신고를 한다고 해서 꼭 세금을 내는 것은 아닙니다. 해외근로소득공제(FEIE)나 외국납부세액공제(FTC)를 적용하면 한국에서 이미 세금을 낸 소득에 대해 미국 세금이 0이 되는 경우가 많습니다. 다만 이런 혜택도 신고서를 제출해야만 받을 수 있습니다.`,
        link: '/tax-return',
      },
      {
        q: '세금 목적상 "미국인(U.S. person)"은 누구를 말하나요?',
        a: `다음에 해당하면 세법상 미국인으로 봅니다.
•	미국 시민권자 (미국에서 태어나 한국에서만 자란 이중국적자 포함)
•	영주권(그린카드) 소지자 — 한국에 살고 있어도 영주권을 공식적으로 포기하기 전까지 해당
•	실질체류테스트를 충족한 외국인 — 올해 미국에 31일 이상 있었고, 올해 일수 + 작년 일수의 1/3 + 재작년 일수의 1/6 이 183일 이상인 경우
미국인은 전 세계 소득에, 비거주 외국인은 미국 원천소득에만 과세됩니다.`,
      },
      {
        q: '소득이 얼마 이상이면 신고해야 하나요?',
        a: `기본적으로 총소득이 표준공제액 이상이면 신고 의무가 있습니다. 2025년 소득 기준 단독 신고 USD 15,750, 부부 공동 신고 USD 31,500이며, 2026년 소득은 각각 USD 16,100, USD 32,200입니다.
다음 경우에는 금액이 훨씬 낮습니다.
•	개인사업·프리랜서 순소득이 USD 400 이상인 경우
•	배우자가 비거주 외국인이라 부부 별도 신고(MFS)를 하는 경우 — USD 5 이상
소득 기준은 한국에서 번 소득을 원화가 아닌 달러로 환산해 판단하며, FEIE로 제외될 소득도 포함해 계산합니다.`,
      },
      {
        q: '미국 세금 신고 마감일은 언제인가요?',
        a: `•	4월 15일: 원래 마감일이자 세금 납부 기한
•	6월 15일: 해외 거주자에게 자동으로 주어지는 2개월 연장 (별도 신청 불필요, 사유 진술서 첨부)
•	10월 15일: Form 4868로 연장 신청 시
•	12월 15일: 해외 거주자가 IRS에 서면으로 요청해 추가 연장을 받는 경우
연장은 "신고" 기한 연장일 뿐 "납부" 기한은 4월 15일입니다. 낼 세금이 있다면 4월 15일부터 이자가 붙습니다.`,
        link: '/tax-extension',
      },
      {
        q: '신고를 맡기려면 어떤 서류를 준비해야 하나요?',
        a: `일반적으로 다음 서류가 필요합니다.
•	한국 근로소득 원천징수영수증 (연말정산 결과)
•	종합소득세 신고서 (사업·임대·금융소득이 있는 경우)
•	미국 W-2, 1099 양식 (미국 소득이 있는 경우)
•	한국·미국 은행·증권·보험 계좌의 연중 최고 잔액
•	부동산 보유·임대·매매 자료
•	전년도 미국 세금 신고서
•	부양가족의 SSN 또는 ITIN 정보
상황에 따라 필요한 서류가 다르므로 상담 시 체크리스트를 드립니다.`,
      },
      {
        q: '주(State) 세금도 신고해야 하나요?',
        a: `떠나기 전 살던 주에 따라 다릅니다. 대부분의 주는 해외로 완전히 이주하면 더 이상 거주자로 보지 않지만, 캘리포니아·버지니아·뉴멕시코·사우스캐롤라이나 등은 주소지·운전면허·유권자 등록·부동산 같은 연결고리가 남아 있으면 계속 주 거주자로 볼 수 있습니다.
한국으로 이주하면서 주 거주자 지위를 정리했는지, 그 주에서 발생한 소득(임대소득 등)이 있는지에 따라 주 세금 신고 여부가 결정됩니다.`,
      },
      {
        q: '미국에서 태어났지만 한국에서만 자랐습니다. 저도 신고 대상인가요?',
        a: `네. 미국에서 태어나면 미국 시민권자가 되고, 미국에 산 적이 없어도 신고 의무가 있습니다. 이런 분들을 흔히 "우연한 미국인(Accidental American)"이라고 부릅니다.
그동안 몰라서 신고하지 않으셨다면 간소화 신고 절차(Streamlined)로 벌금 없이 정리할 수 있는 경우가 많습니다. 시민권을 포기하려는 경우에도 먼저 최근 5년간의 신고를 정리해야 합니다.`,
        link: '/streamlined',
      },
      {
        q: '한국이 아닌 다른 나라(일본, 중국, 캐나다, 아랍에미리트 등)에 살아도 맡길 수 있나요?',
        a: '네. 전 세계 어디에 거주하시든 미국 시민권자·영주권자의 미국 세금 신고를 도와드립니다. 한국 밖에 계신 분들은 상담부터 서류 전달, 서명까지 모두 온라인으로 진행합니다.',
      },
    ],
  },
  {
    id: 'us-residents',
    title: '미국 거주자 · 한국 자산',
    items: [
      {
        q: '미국에 살고 있는데 한국 계좌·부동산이 있습니다. 미국에 신고해야 하나요?',
        a: `네. 미국 거주 시민권자·영주권자뿐 아니라 실질체류테스트를 충족한 미국 세법상 거주자도 전 세계 소득을 신고합니다. 한국 예금 이자, 주식 배당, 부동산 임대소득·매매차익 모두 미국 신고 대상입니다.
또한 한국 계좌 잔액에 따라 FBAR와 Form 8938(FATCA) 보고 의무가 생깁니다. 한국에서 이미 세금을 냈다면 외국납부세액공제(Form 1116)로 이중과세를 줄일 수 있습니다.`,
        link: '/fbar',
      },
      {
        q: '미국 거주자의 FATCA(Form 8938) 보고 기준은 해외 거주자와 다른가요?',
        a: `네. 미국에 사는 경우 기준 금액이 훨씬 낮습니다.
•	미국 거주 단독 신고: 연말 USD 50,000 또는 연중 USD 75,000 초과
•	미국 거주 부부 공동 신고: 연말 USD 100,000 또는 연중 USD 150,000 초과
•	해외 거주 단독 신고: 연말 USD 200,000 또는 연중 USD 300,000 초과
•	해외 거주 부부 공동 신고: 연말 USD 400,000 또는 연중 USD 600,000 초과
FBAR(USD 10,000 기준)는 거주지와 관계없이 기준이 같습니다.`,
        link: '/fatca',
      },
      {
        q: '한국 부모님께 증여나 상속을 받았습니다. 미국에서 세금을 내나요?',
        a: `받는 사람(수증자·상속인)이 미국에서 증여세·상속세를 내지는 않습니다. 다만 비거주 외국인 개인으로부터 1년간 받은 증여·상속이 USD 100,000을 넘으면 Form 3520으로 IRS에 보고해야 합니다.
보고를 누락하면 받은 금액의 5%씩(월 단위, 최대 25%) 벌금이 부과될 수 있으므로 주의가 필요합니다. 한국 증여세·상속세는 한국 세법에 따라 별도로 판단합니다.`,
        link: '/gift-inheritance',
      },
      {
        q: '미국에 살면서 한국 부동산을 팔면 미국에도 신고해야 하나요?',
        a: `네. 매매차익은 달러로 환산해 미국에 신고합니다. 취득가액은 취득 당시 환율, 양도가액은 양도 당시 환율로 각각 환산하기 때문에 원화 기준 차익과 달러 기준 차익이 다를 수 있습니다.
한국에서 낸 양도소득세는 외국납부세액공제로 미국 세금에서 차감할 수 있고, 최근 5년 중 2년 이상 실제 거주한 주택이라면 USD 250,000(부부 USD 500,000)까지 비과세 혜택도 적용될 수 있습니다.`,
        link: '/korea-real-estate',
      },
      {
        q: 'F-1 유학생, J-1 연구원, H-1B로 미국에 왔습니다. 어떤 신고를 하나요?',
        a: `비자 종류와 체류 기간에 따라 거주자/비거주자 판정이 달라집니다.
•	F-1·J-1 학생: 보통 처음 5개 연도는 실질체류 일수 계산에서 제외되어 비거주자(Form 1040-NR)로 신고
•	J-1 연구원·교수: 보통 처음 2개 연도 제외
•	H-1B 등 취업비자: 실질체류테스트 충족 시 거주자로 전 세계 소득 신고
•	입국 첫 해·출국 마지막 해: 거주자와 비거주자 기간이 섞인 이중지위(Dual-status) 신고가 될 수 있음
한·미 조세조약상 학생·연구원 면세 조항도 확인해야 합니다.`,
        link: '/nonresident',
      },
      {
        q: '한국에 살면서 미국 부동산을 가진 비거주자도 미국 세금 신고를 하나요?',
        a: `네. 미국 시민권자·영주권자가 아닌 분이 미국 부동산 임대소득이나 매매차익이 있다면 Form 1040-NR로 신고합니다. 임대소득은 신고를 통해 비용·감가상각을 공제받는 것이 일반적으로 유리하며, 매매 시에는 FIRPTA 원천징수(보통 매매가의 15%)가 적용될 수 있어 신고로 정산·환급받아야 합니다.
주(State) 세금 신고도 함께 필요할 수 있습니다.`,
        link: '/nonresident',
      },
      {
        q: '주재원으로 한국에서 미국으로 파견되었습니다(또는 그 반대). 어떻게 신고하나요?',
        a: `파견 기간, 비자, 가족 동반 여부에 따라 미국 거주자 여부가 달라지고, 한국 거주자 지위도 함께 검토해야 합니다. 양국 모두 거주자에 해당하면 한·미 조세조약의 거주자 판정 규정과 외국납부세액공제로 이중과세를 조정합니다.
급여를 어느 나라 회사가 지급하는지, 국민연금·사회보장세를 어디에 내는지도 사회보장협정에 따라 정해집니다. 파견 전후 연도에 상담을 받아 두시는 것이 좋습니다.`,
      },
    ],
  },
  {
    id: 'double-tax',
    title: '이중과세 · 공제 혜택',
    items: [
      {
        q: '한국에서 이미 세금을 냈는데 미국에서 또 내야 하나요?',
        a: `대부분 그렇지 않습니다. 미국은 이중과세를 막기 위해 다음 제도를 두고 있습니다.
•	해외근로소득공제(FEIE, Form 2555): 해외 근로소득을 일정 한도까지 과세 대상에서 제외
•	외국납부세액공제(FTC, Form 1116): 한국에 낸 소득세를 미국 세금에서 달러 대 달러로 차감
•	한·미 조세조약
한국의 소득세율이 미국보다 높은 경우가 많아, 외국납부세액공제만으로 미국 세금이 0이 되는 경우가 흔합니다.`,
        link: '/feie',
      },
      {
        q: '해외근로소득공제(FEIE) 한도는 얼마이고 자격 요건은 무엇인가요?',
        a: `한도는 2025년 USD 130,000, 2026년 USD 132,900입니다(1인당, 부부가 모두 해외 근로 시 각각 적용).
자격 요건은 해외에 세무상 거점(tax home)이 있고 다음 중 하나를 충족하는 것입니다.
•	물리적 체류 테스트: 연속된 12개월 중 해외에 330일(온전한 날) 이상 체류
•	진정 거주자 테스트: 한 과세연도 전체 동안 외국에 진정한 거주자로 생활
근로소득(급여·사업소득)에만 적용되며 이자·배당·임대·연금소득에는 적용되지 않습니다.`,
        link: '/feie',
      },
      {
        q: 'FEIE와 외국납부세액공제(FTC) 중 무엇이 더 유리한가요?',
        a: `개인 상황마다 다르지만 한국 거주자는 FTC가 유리한 경우가 많습니다.
•	한국 세율이 미국보다 높으면 FTC로 미국 세금이 0이 되고, 남는 세액공제는 다음 10년간 이월 가능
•	FEIE를 쓰면 자녀세액공제의 환급분(ACTC)을 받을 수 없음
•	FEIE를 한 번 철회하면 IRS 승인 없이 5년간 다시 선택할 수 없음
같은 소득에 두 제도를 중복 적용할 수는 없으며, 소득이 한도를 넘는 부분은 FTC를 함께 쓸 수 있습니다. 매년 두 방식을 비교해 유리한 쪽을 선택합니다.`,
      },
      {
        q: '한국 지방소득세도 외국납부세액공제를 받을 수 있나요?',
        a: '네. 소득세의 10%로 부과되는 지방소득세도 소득에 대한 세금이므로 외국납부세액공제 대상입니다. 반면 국민연금·건강보험료 같은 사회보험료나 부가가치세·재산세는 소득세가 아니므로 세액공제 대상이 아닙니다.',
      },
      {
        q: '한국에서 개인사업(프리랜서)을 하면 미국 자영업세(Self-employment tax)를 내야 하나요?',
        a: `원칙적으로 순소득 USD 400 이상이면 자영업세(약 15.3%)가 부과되며, FEIE로도 면제되지 않습니다.
다만 한·미 사회보장협정에 따라 한국에 거주하는 자영업자는 한국 국민연금에만 가입하면 되므로, 한국 국민연금공단에서 가입증명서(Certificate of Coverage)를 발급받아 첨부하면 미국 자영업세를 면제받을 수 있습니다.`,
      },
      {
        q: '해외에 살아도 자녀세액공제(Child Tax Credit)를 받을 수 있나요?',
        a: `네. 2025·2026 과세연도 기준 자녀 1인당 최대 USD 2,200 공제되고, 이 중 USD 1,700까지는 낼 세금이 없어도 환급받을 수 있습니다(ACTC).
조건은 다음과 같습니다.
•	자녀가 취업 가능한 SSN을 보유 (ITIN은 불가)
•	근로소득이 USD 2,500 이상
•	FEIE(Form 2555)를 사용하지 않을 것
한국 직장인은 외국납부세액공제를 선택해 매년 환급을 받는 경우가 많습니다.`,
        link: '/child-tax-credit',
      },
      {
        q: '해외 주거비도 공제받을 수 있나요?',
        a: `FEIE를 적용하는 경우 기준 금액을 초과하는 해외 주거비(월세, 관리비, 보험 등)를 해외주거비 공제(Foreign Housing Exclusion)로 추가 제외할 수 있습니다.
•	2026년 기준 금액: USD 21,264 (이 금액을 넘는 주거비만 공제)
•	일반 지역 주거비 인정 한도: USD 39,870
•	주거비가 많이 드는 도시는 IRS가 매년 도시별로 더 높은 한도를 따로 정함
거주 도시의 한도는 매년 IRS 공지로 확인하며, 2025년 신고에도 2026년 한도를 선택해 적용할 수 있습니다. 주택 구입 대금, 대출 원금 상환, 가구 구입비는 포함되지 않습니다.`,
      },
    ],
  },
  {
    id: 'accounts',
    title: '해외 금융계좌 · 자산 보고',
    items: [
      {
        q: 'FBAR는 누가, 언제 신고하나요?',
        a: `미국인이 보유하거나 서명 권한이 있는 해외 금융계좌 잔액의 합계가 연중 한 번이라도 USD 10,000을 넘으면 FinCEN Form 114(FBAR)를 신고합니다.
•	마감: 4월 15일 (10월 15일까지 자동 연장)
•	제출: 세금 신고서와 별도로 FinCEN에 전자 제출
•	대상: 예금, 적금, 증권계좌, 해지환급금이 있는 보험, 연금계좌, 회사 계좌에 대한 서명 권한 등
잔액은 각 계좌의 연중 최고 잔액을 연말 환율로 달러 환산해 합산합니다.`,
        link: '/fbar',
      },
      {
        q: 'FBAR와 FATCA(Form 8938)는 무엇이 다른가요?',
        a: `둘 다 해외 자산을 보고하지만 별개의 의무입니다.
•	FBAR: 재무부 산하 FinCEN에 제출, 기준 USD 10,000, 세금 신고서와 별도
•	Form 8938: 세금 신고서에 첨부해 IRS에 제출, 기준이 더 높고 거주지에 따라 다름 (해외 거주 단독 연말 USD 200,000 / 연중 USD 300,000)
두 기준을 모두 넘으면 둘 다 신고해야 하며, 한쪽을 했다고 다른 쪽이 면제되지 않습니다.`,
        link: '/fatca',
      },
      {
        q: '한국 펀드·ETF에 투자하고 있습니다. 문제가 되나요?',
        a: `한국 펀드, 국내 상장 ETF, 일부 ISA 내 투자상품은 미국 세법상 PFIC(수동적 해외투자회사)에 해당합니다. PFIC는 매년 Form 8621을 제출해야 하고, 별도 선택을 하지 않으면 매도 시 높은 세율과 이자가 붙는 불리한 방식으로 과세됩니다.
반면 삼성전자 같은 한국 개별 주식은 일반적으로 PFIC가 아닙니다. 투자 전 상담을 받으시면 불필요한 세금과 보고 부담을 줄일 수 있습니다.`,
        link: '/pfic',
      },
      {
        q: '소득과 계좌 외에 IRS에 보고해야 할 자산은 무엇인가요?',
        a: `다음과 같은 자산도 보고 대상이 될 수 있습니다.
•	한국 법인 지분 (10% 이상 보유 시 Form 5471)
•	해외 펀드·ETF (Form 8621)
•	해외 연금·신탁 (Form 3520/3520-A 검토)
•	해외 부동산 (보유 자체는 보고 대상 아니지만 임대·매매 소득은 신고)
•	암호화폐 거래 (신고서 1면의 디지털 자산 질문에 답변)
•	외국인으로부터 받은 USD 100,000 초과 증여·상속 (Form 3520)`,
      },
      {
        q: '한국 은행도 제 계좌 정보를 IRS에 알리나요?',
        a: '네. 한국과 미국은 FATCA 정부 간 협정(IGA)을 맺고 있어, 한국 금융기관은 미국인 고객의 계좌 정보를 한국 국세청을 통해 IRS에 전달합니다. 은행에서 계좌를 개설할 때 미국 시민권·영주권 여부를 묻는 확인서를 작성하는 이유입니다. 따라서 계좌를 신고하지 않으면 IRS가 이미 정보를 알고 있을 가능성이 높습니다.',
      },
      {
        q: '한국 국세청의 해외금융계좌 신고와 미국 FBAR는 같은 건가요?',
        a: '아닙니다. 한국 거주자는 해외(미국 포함) 금융계좌 잔액이 매월 말일 중 하루라도 합계 5억 원을 넘으면 다음 해 6월에 한국 국세청에 해외금융계좌 신고를 해야 합니다. 미국 FBAR와는 기준·대상·기한이 모두 다르므로, 한국에 사는 미국인은 미국 계좌는 한국에, 한국 계좌는 미국에 각각 보고해야 하는 상황이 생길 수 있습니다.',
      },
      {
        q: '암호화폐도 신고해야 하나요?',
        a: '네. 암호화폐 매매·교환·채굴·스테이킹으로 생긴 소득은 미국에 신고해야 하며, 신고서 첫 페이지의 디지털 자산 질문에도 답해야 합니다. FBAR의 경우, FinCEN 공지(Notice 2020-2)에 따라 현재는 암호화폐만 들어 있는 해외 거래소 계좌는 보고 대상이 아닙니다. 다만 업비트·빗썸 계좌에 원화 예치금처럼 암호화폐가 아닌 자산이 함께 있으면 보고 대상이 될 수 있고, FinCEN이 암호화폐 계좌도 보고 대상에 넣는 규정 개정을 예고한 상태이므로 매년 확인이 필요합니다.',
      },
    ],
  },
  {
    id: 'family',
    title: '배우자 · 자녀 · 가족',
    items: [
      {
        q: '배우자가 한국 국적자(비거주 외국인)입니다. 어떻게 신고하나요?',
        a: `세 가지 방법 중 선택할 수 있습니다.
•	부부 별도 신고(MFS): 기본 방식. 배우자 소득은 미국에 신고하지 않음
•	부부 공동 신고(MFJ): 배우자를 미국 거주자로 취급하는 선택(6013(g)). 배우자의 전 세계 소득도 신고해야 하지만 표준공제가 커짐
•	세대주(HOH): 자격을 갖춘 자녀 등 부양가족이 있으면 MFS보다 유리한 세율 적용 가능
배우자 소득 규모와 한국 세금에 따라 유불리가 달라지므로 비교 후 결정합니다.`,
        link: '/nonresident-spouse',
      },
      {
        q: 'ITIN은 무엇이고 언제 필요한가요?',
        a: 'ITIN은 SSN을 받을 수 없는 외국인에게 IRS가 발급하는 납세자 번호입니다. 한국 국적 배우자와 공동 신고를 하거나 부양가족으로 올리는 경우 등에 필요하며, Form W-7을 세금 신고서와 함께 제출해 신청합니다. 여권 원본 또는 발급기관 인증 사본이 필요하고, 3년 연속 사용하지 않으면 만료됩니다.',
        link: '/itin',
      },
      {
        q: '한국에서 태어난 자녀도 SSN을 받을 수 있나요?',
        a: '부모 중 미국 시민권자가 요건을 충족하면 자녀는 출생과 동시에 미국 시민권을 취득할 수 있습니다. 주한미국대사관에 해외출생신고(CRBA)와 여권을 신청하면서 SSN도 함께 신청할 수 있습니다. 자녀세액공제를 받으려면 신고서 제출 기한까지 자녀의 SSN이 있어야 합니다.',
        link: '/child-tax-credit',
      },
      {
        q: '미국인이 한국 국적 배우자에게 재산을 증여하면 증여세가 있나요?',
        a: '미국 시민권자 배우자 간 증여는 무제한 비과세이지만, 비시민권자 배우자에게 하는 증여는 연간 비과세 한도(2026년 USD 194,000)까지만 비과세입니다. 한도를 넘으면 Form 709 증여세 신고가 필요하며, 대부분 평생 면제액(2026년 USD 15,000,000) 안에서 정리되어 실제 세금은 발생하지 않습니다. 한국 증여세는 별도로 검토해야 합니다.',
        link: '/gift-inheritance',
      },
      {
        q: '자녀나 부모님께 돈을 보내면 신고해야 하나요?',
        a: '미국인이 증여하는 경우 1인당 연간 USD 19,000(2026년)까지는 신고 없이 증여할 수 있습니다. 이를 넘으면 Form 709를 제출하지만 평생 면제액 안이라면 실제 세금은 대부분 없습니다. 부모님 생활비나 자녀 학비를 교육기관·의료기관에 직접 지급하는 경우는 한도와 별개로 비과세입니다.',
        link: '/gift-inheritance',
      },
    ],
  },
  {
    id: 'korea-income',
    title: '한국 부동산 · 사업 · 연금',
    items: [
      {
        q: '한국 부동산 임대소득도 미국에 신고하나요?',
        a: '네. 월세·전세 관련 소득은 Schedule E에 신고하고 재산세·관리비·수리비·대출이자·감가상각(주거용 30년)을 비용으로 공제합니다. 한국에서 낸 임대소득세는 외국납부세액공제를 받을 수 있습니다. 전세보증금 자체는 소득이 아니지만 운용 방식에 따라 검토가 필요합니다.',
        link: '/korea-real-estate',
      },
      {
        q: '한국 집을 팔았습니다. 미국 세금은 어떻게 되나요?',
        a: `한국 주택 매매차익도 미국 신고 대상입니다.
•	최근 5년 중 2년 이상 소유·거주한 주택이면 USD 250,000(부부 공동 USD 500,000)까지 비과세
•	한국 양도소득세는 외국납부세액공제로 차감
•	원화 주택담보대출을 상환할 때 환율 변동으로 환차익이 생기면 별도로 과세될 수 있음
한국에서 1세대 1주택 비과세를 받았더라도 미국에서는 과세될 수 있으므로 매도 전 상담을 권합니다.`,
        link: '/korea-real-estate',
      },
      {
        q: '한국에 법인을 운영하거나 지분을 갖고 있습니다.',
        a: '미국인이 한국 법인 지분을 10% 이상 보유하거나 임원인 경우 Form 5471 제출 의무가 생길 수 있고, 미제출 시 연 USD 10,000부터 시작하는 벌금이 있습니다. 법인이 CFC(미국 주주가 지배하는 외국법인)에 해당하면 이익을 배당하지 않아도 NCTI(Net CFC Tested Income, 옛 GILTI)·Subpart F 규정으로 미국에서 과세될 수 있습니다. GILTI는 2026년에 시작하는 과세연도부터 NCTI로 이름과 계산 방식이 바뀌었고, 그 전 연도에는 기존 GILTI 규정이 적용됩니다. 급여·배당 구조와 함께 설계하는 것이 중요합니다.',
        link: '/korean-corporation',
      },
      {
        q: '한국 국민연금·퇴직금·연금저축은 미국에서 어떻게 과세되나요?',
        a: `연금 종류에 따라 다릅니다.
•	국민연금: 한·미 사회보장협정과 조세조약에 따라 과세 방법을 판단
•	퇴직금: 받은 해의 근로소득으로 신고 (외국납부세액공제 가능)
•	연금저축·IRP·퇴직연금(DC형) 계좌: 한국에서는 세제 혜택이 있지만, 미국 세법이 이를 미국의 IRA·401(k)처럼 자동으로 인정하지는 않습니다. 납입액 공제 여부, 계좌 안 운용수익의 과세 시점, 인출 시 과세 방식을 계좌 구조와 조세조약에 따라 개별적으로 검토해야 하며, 계좌 안에 펀드·ETF가 있으면 PFIC 문제도 함께 확인합니다.
또한 이런 계좌는 FBAR·Form 8938 보고 대상에도 포함됩니다.`,
      },
      {
        q: '한국 직장에서 국민연금을 내면 미국 사회보장세(Social Security)도 내야 하나요?',
        a: '아닙니다. 한·미 사회보장협정에 따라 한국 회사에서 일하는 근로자는 한국 국민연금만 내면 됩니다. 반대로 미국 회사가 한국에 5년 이내로 파견한 직원은 미국 사회보장세만 내고 한국 국민연금은 면제받을 수 있습니다. 양국 가입 기간은 연금 수급 자격을 판단할 때 합산할 수 있습니다.',
      },
    ],
  },
  {
    id: 'late',
    title: '미신고 · 늦은 신고 · 벌금',
    items: [
      {
        q: '몇 년 동안 신고를 안 했습니다. 어떻게 해야 하나요?',
        a: `고의가 아니었다면 IRS의 간소화 신고 절차(Streamlined Foreign Offshore Procedures)를 이용할 수 있습니다.
•	최근 3년치 세금 신고서 + 최근 6년치 FBAR 제출
•	고의가 아니었다는 진술서(Form 14653) 첨부
•	세금과 이자는 납부하되, 미신고·미납·FBAR 관련 벌금은 면제
•	최근 3년 중 1년 이상 해외에 330일 이상 체류하고 미국에 거주지가 없었어야 함
IRS가 먼저 조사를 시작하면 이 절차를 쓸 수 없으므로 빨리 정리하는 것이 중요합니다.`,
        link: '/streamlined',
      },
      {
        q: '낼 세금이 없으면 늦게 신고해도 벌금이 없나요?',
        a: '세금이 0이라면 늦은 신고 벌금(세액의 5%)도 0입니다. 하지만 FBAR, Form 5471, Form 8938, Form 3520 같은 정보 신고서는 세금과 관계없이 별도 벌금(건당 USD 10,000 이상)이 부과될 수 있습니다. 또한 신고서를 제출하지 않으면 IRS 부과제척기간(보통 3년)이 시작되지 않아 해당 연도가 계속 열려 있게 됩니다.',
      },
      {
        q: '늦게 신고하거나 늦게 납부하면 벌금은 얼마인가요?',
        a: `•	늦은 신고: 미납 세액의 월 5%, 최대 25%
•	늦은 납부: 미납 세액의 월 0.5%, 최대 25%
•	이자: 4월 15일부터 매일 복리로 계산
•	60일 넘게 늦은 신고: 최소 벌금 USD 525(2026년 마감 신고서 기준)와 미납 세액 중 적은 금액
정당한 사유가 있거나 처음 받은 벌금이라면 감면(First-Time Abatement)을 신청할 수 있습니다.`,
      },
      {
        q: 'FBAR를 신고하지 않으면 벌금이 얼마인가요?',
        a: `•	비고의적 위반: 위반 1건(연도별 보고서)당 최대 USD 16,536
•	고의적 위반: 최대 USD 165,353 또는 위반 당시 계좌 잔액의 50% 중 큰 금액, 계좌별로 부과
위 금액은 2025년 1월 17일 이후 부과되는 벌금 기준이며(31 CFR 1010.821), 물가에 따라 조정됩니다.
2023년 미국 대법원(Bittner 판결) 이후 IRS는 비고의적 위반 벌금을 계좌 수가 아닌 보고서 단위로 부과합니다. 몰라서 신고하지 않은 경우라면 상황에 따라 간소화 절차나 지연 사유를 적은 FBAR 제출을 검토합니다. 벌금 면제가 자동으로 보장되는 것은 아닙니다.`,
        link: '/fbar',
      },
      {
        q: '"고의"와 "비고의"는 어떻게 구분하나요?',
        a: '비고의는 신고 의무를 몰랐거나, 실수·오해·부주의로 신고하지 못한 경우입니다. 고의는 의무를 알면서도 일부러 하지 않은 경우로, 의도적으로 모른 척한 경우도 포함될 수 있습니다. 이 판단에 따라 간소화 절차 이용 가능 여부와 벌금 규모가 크게 달라지므로, 진술서 작성은 전문가와 함께 하는 것이 좋습니다.',
        link: '/streamlined',
      },
      {
        q: '늦게 신고해도 환급을 받을 수 있나요?',
        a: '네. 원래 신고 기한으로부터 3년 이내에 신고하면 환급을 받을 수 있습니다. 3년이 지나면 환급 청구권이 소멸합니다. 해외 거주 자녀가 있는 분은 신고하지 않은 연도의 자녀세액공제 환급(ACTC)을 놓치고 있을 수 있으니 확인해 보시기 바랍니다.',
      },
      {
        q: '세금 체납이 있으면 미국 여권이 취소되나요?',
        a: '심각한 체납(2026년 기준 USD 66,000 초과, 매년 물가연동)으로 IRS가 국무부에 통보하면 여권 발급·갱신이 거부되거나 기존 여권이 제한될 수 있습니다. 분할납부 약정을 맺거나 체납을 해소하면 통보가 철회됩니다.',
      },
    ],
  },
  {
    id: 'irs',
    title: 'IRS 납부 · 환급 · 통지서',
    items: [
      {
        q: 'IRS가 제 신고서를 처리했는지 어떻게 확인하나요?',
        a: `•	IRS 웹사이트의 "Where's My Refund?" 도구 (환급이 있는 경우)
•	IRS 온라인 계정(Individual Online Account)에서 처리 내역·납부 내역 확인
•	IRS 국제 상담 전화 +1-267-941-1000 (수신자 부담 아님, 대기 시간 길 수 있음)
당사를 통해 신고하신 경우 전자신고 접수 여부와 처리 상황을 함께 확인해 드립니다.`,
      },
      {
        q: '한국에서 IRS에 세금을 어떻게 납부하나요?',
        a: `•	IRS Direct Pay 또는 IRS 온라인 계정: 미국 은행 계좌(Routing number·Account number)가 있는 경우 (개인의 EFTPS 신규 가입은 2025년 10월 17일 종료)
•	신용카드·직불카드: IRS 지정 결제대행사를 통해 납부 (수수료 있음)
•	해외 송금: 한국 은행에서 미국 재무부 계좌로 국제 송금
•	분할 납부: 한 번에 내기 어려우면 Installment Agreement 신청
납부 시 반드시 SSN, 과세연도, 서식 번호가 정확히 기재되어야 합니다.`,
      },
      {
        q: '환급금은 한국 계좌로 받을 수 있나요?',
        a: 'IRS 직접 입금(Direct Deposit)은 본인 또는 배우자 명의의 미국 은행 계좌로만 가능합니다. IRS는 2025년 9월 30일 이후 개인 환급용 종이 수표 발행을 원칙적으로 중단했습니다. 계좌 정보 없이 신고하면 신고서는 처리되지만, IRS가 계좌 정보를 요청하는 통지서(CP53E)를 보내고, 답변이 없으면 약 6주 뒤 종이 수표로 지급될 수 있어 환급이 늦어집니다. IRS는 해외 거주 납세자에게 당분간 기존 방식을 이용하도록 안내하고 있습니다. 미국 계좌가 없다면 신고 전에 상담해 주세요.',
      },
      {
        q: 'IRS에서 편지(Notice)를 받았습니다. 어떻게 해야 하나요?',
        a: '당황하지 마시고 편지 오른쪽 상단의 번호(CP2000, CP14, LTR 등)와 답변 기한을 확인하세요. 해외로 오는 우편은 늦게 도착해 기한이 촉박한 경우가 많습니다. 내용이 맞지 않으면 기한 내 근거 서류와 함께 답변해야 하며, 무시하면 IRS 제안대로 세금이 확정됩니다. 편지를 사진으로 보내 주시면 내용을 검토해 드립니다.',
        link: '/irs-notice',
      },
      {
        q: '이미 제출한 신고서에 실수가 있으면 어떻게 하나요?',
        a: 'Form 1040-X로 수정 신고를 합니다. 누락된 소득, 잘못 적용한 공제, 놓친 자녀세액공제·외국납부세액공제 등을 바로잡을 수 있으며, 환급을 받으려면 원래 신고일로부터 3년 또는 세금 납부일로부터 2년 중 늦은 날까지 제출해야 합니다. 현재는 수정 신고도 전자로 제출할 수 있습니다.',
        link: '/amended-return',
      },
      {
        q: '세금 관련 서류는 얼마나 보관해야 하나요?',
        a: '일반적으로 신고일로부터 3년, 소득을 25% 이상 누락한 경우 6년, FBAR 관련 계좌 기록은 5년 보관해야 합니다. 부동산·주식처럼 나중에 팔 자산은 취득가를 입증할 수 있도록 매도 후 몇 년까지 자료를 보관하시는 것이 좋습니다.',
      },
    ],
  },
  {
    id: 'renounce',
    title: '시민권·영주권 포기',
    items: [
      {
        q: '미국 시민권을 포기하면 세금 신고 의무가 사라지나요?',
        a: '포기한 날 이후의 소득에 대해서는 더 이상 미국에 신고하지 않습니다. 다만 포기한 해에는 마지막 세금 신고서(이중지위 신고)와 Form 8854를 제출해야 하고, 최근 5년간 세금 신고를 성실히 했음을 증명해야 합니다. 이를 증명하지 못하면 재산 규모와 관계없이 출국세 대상자(Covered Expatriate)가 됩니다.',
        link: '/exit-tax',
      },
      {
        q: '시민권 포기 절차는 어떻게 되나요?',
        a: `•	다른 나라 국적 보유 확인 (무국적이 되지 않아야 함)
•	최근 5년 세금 신고·6년 FBAR 정리
•	주한미국대사관에 포기 면접 예약 및 서류(DS-4079 등) 준비
•	영사 앞에서 포기 선서 및 국무부 행정 수수료 USD 450 납부 (2026년 4월 13일부터 기존 USD 2,350에서 인하)
•	국적상실증명서(CLN) 수령
•	포기 연도 마지막 신고서와 Form 8854 제출
대사관 예약 대기 기간이 길 수 있으니 미리 준비하시는 것이 좋습니다.`,
        link: '/exit-tax',
      },
      {
        q: '출국세(Exit Tax)는 누가 내나요?',
        a: `다음 중 하나에 해당하면 출국세 대상자(Covered Expatriate)가 됩니다.
•	순자산 USD 2,000,000 이상
•	최근 5년 평균 연간 소득세액이 기준 금액 초과 (2026년 USD 211,000)
•	최근 5년 납세 의무 이행을 증명하지 못한 경우
대상자는 포기 전날 모든 재산을 시가로 판 것으로 보고 차익에 과세되며(2026년 USD 910,000까지 공제), 이후 미국인에게 하는 증여·상속에도 특별 과세가 적용됩니다.`,
        link: '/exit-tax',
      },
      {
        q: '영주권을 반납해도 출국세가 적용되나요?',
        a: '최근 15년 중 8년 이상 영주권을 보유한 "장기 영주권자"가 영주권을 반납하면 시민권 포기와 같은 출국세 규정이 적용됩니다. 한국으로 돌아와 영주권을 사용하지 않더라도 Form I-407로 공식 반납하기 전까지는 미국 세법상 거주자로 남아 있을 수 있으니 주의해야 합니다. 영주권 반납(Form I-407) 수수료는 없습니다.',
        link: '/exit-tax',
      },
      {
        q: '시민권을 포기한 후에도 미국에 방문하거나 연금을 받을 수 있나요?',
        a: '네. 포기 후에는 외국인으로서 무비자(ESTA) 또는 비자로 미국을 방문할 수 있습니다. 미국 사회보장연금(Social Security)도 납부 기록(일반적으로 40분기)이 있으면 계속 받을 수 있으며, 비거주 외국인으로서 원천징수 여부는 조세조약에 따라 달라집니다. 단, 시민권 포기는 되돌릴 수 없습니다.',
      },
    ],
  },
  {
    id: 'service',
    title: '서비스 이용 안내',
    items: [
      {
        q: '상담부터 신고까지 어떻게 진행되나요?',
        a: `•	상담 신청: 문의 양식·전화·카카오톡으로 상황 공유
•	검토 및 안내: 담당 CPA가 필요한 신고 범위와 서류 안내
•	자료 전달: 이메일 등 온라인으로 서류 전달
•	신고서 검토: 작성된 신고서를 함께 확인
•	전자 서명 및 제출: IRS에 전자신고 후 접수 결과 안내
모든 과정은 온라인으로 진행할 수 있어 해외 어디에서든 이용 가능합니다.`,
      },
      {
        q: '미국에 사는데도 의뢰할 수 있나요?',
        a: '네. 미국에 거주하시면서 한국에 계좌·부동산·가족이 있는 분, 한국에서 미국으로 이주한 첫해 신고가 필요한 분, 유학생·연구원·주재원 등 미국 거주자분들도 많이 의뢰하십니다. 한국 자료를 한국어로 이해하는 CPA가 직접 검토하므로 한국 소득·자산이 얽힌 신고에 강점이 있습니다.',
      },
      {
        q: '굳이 전문가에게 맡겨야 하나요?',
        a: '미국 소득만 있는 간단한 신고는 직접 하실 수도 있습니다. 하지만 한국 소득의 달러 환산, 외국납부세액공제 계산, FBAR·FATCA·PFIC·Form 5471 같은 해외 관련 서식은 실수 시 벌금이 크고 일반 세금 소프트웨어가 제대로 지원하지 않는 경우가 많습니다. 한·미 양국 세법을 함께 고려해야 하는 상황이라면 전문가 검토를 권합니다.',
      },
      {
        q: '상담 후 답변은 얼마나 걸리나요?',
        a: '문의를 남겨 주시면 담당 CPA가 1 영업일 이내에 답변드립니다. 신고서 작성 기간은 자료가 모두 준비된 시점과 신고 범위에 따라 달라지며, 마감이 임박한 경우 연장 신청을 먼저 진행해 벌금 위험을 막아 드립니다.',
        link: '/contactus',
      },
    ],
  },
];

const en = [
  {
    id: 'basics',
    title: 'U.S. filing basics',
    items: [
      {
        q: 'I live in Korea. Why do I still have to file a U.S. tax return?',
        a: `The U.S. taxes based on citizenship. U.S. citizens and green card holders must report worldwide income no matter where they live.
Filing does not always mean paying. With the Foreign Earned Income Exclusion (FEIE) or the Foreign Tax Credit (FTC), many people in Korea owe no U.S. tax on income already taxed in Korea. But these benefits are only available if you file.`,
        link: '/tax-return',
      },
      {
        q: 'Who is a "U.S. person" for tax purposes?',
        a: `You are a U.S. person for tax purposes if you are:
•	A U.S. citizen (including dual citizens born in the U.S. who grew up in Korea)
•	A green card holder, even while living in Korea, until the green card is formally abandoned
•	A foreign national who meets the Substantial Presence Test: at least 31 days in the U.S. this year, and this year's days + 1/3 of last year's + 1/6 of the year before totaling 183 days or more
U.S. persons are taxed on worldwide income; nonresident aliens only on U.S.-source income.`,
      },
      {
        q: 'How much income triggers a filing requirement?',
        a: `Generally you must file if gross income is at least the standard deduction: for 2025 income, USD 15,750 single or USD 31,500 married filing jointly; for 2026, USD 16,100 and USD 32,200.
The threshold is much lower if:
•	You have USD 400 or more of net self-employment income
•	You file married filing separately with a nonresident alien spouse (USD 5)
Korean income is converted to dollars, and income you plan to exclude under the FEIE still counts toward the threshold.`,
      },
      {
        q: 'When are the U.S. tax deadlines?',
        a: `•	April 15: regular deadline and payment due date
•	June 15: automatic 2-month extension for taxpayers living abroad (attach a statement)
•	October 15: with Form 4868
•	December 15: discretionary extension for those abroad, by written request to the IRS
Extensions extend the time to file, not to pay. Interest runs from April 15 on any tax owed.`,
        link: '/tax-extension',
      },
      {
        q: 'What documents should I prepare?',
        a: `Typically:
•	Korean year-end withholding statement (근로소득 원천징수영수증)
•	Korean comprehensive income tax return, if you have business, rental or investment income
•	U.S. W-2 and 1099 forms, if any
•	Highest annual balances of Korean and U.S. bank, brokerage and insurance accounts
•	Real estate ownership, rental and sale records
•	Last year's U.S. return
•	SSNs or ITINs for dependents
We send a checklist tailored to your situation after the consultation.`,
      },
      {
        q: 'Do I need to file a state return?',
        a: `It depends on the state you lived in before leaving. Most states stop treating you as a resident after a permanent move abroad, but states such as California, Virginia, New Mexico and South Carolina may keep you as a resident if ties remain (address, driver's license, voter registration, property).
Whether you closed your state residency and whether you still have income from that state (such as rent) determine whether a state return is due.`,
      },
      {
        q: 'I was born in the U.S. but grew up in Korea. Do I have to file?',
        a: `Yes. Being born in the U.S. makes you a U.S. citizen, with a filing obligation even if you never lived there. People in this position are often called "accidental Americans."
If you did not file because you did not know, the Streamlined procedures usually let you catch up without penalties. If you plan to renounce, the last five years of filings must be in order first.`,
        link: '/streamlined',
      },
      {
        q: 'I live outside Korea (for example in Japan, China, Canada or the UAE). Can you still prepare my U.S. return?',
        a: 'Yes. We help U.S. citizens and green card holders wherever they live. For clients outside Korea, everything from the consultation to document exchange and signing is done online.',
      },
    ],
  },
  {
    id: 'us-residents',
    title: 'U.S. residents with Korean assets',
    items: [
      {
        q: 'I live in the U.S. and have Korean bank accounts or property. Do I report them?',
        a: `Yes. U.S. residents, including citizens, green card holders and those who meet the Substantial Presence Test, report worldwide income. Korean interest, dividends, rental income and property gains are all reportable.
Depending on balances, FBAR and Form 8938 (FATCA) also apply. Korean tax already paid can reduce U.S. tax through the Foreign Tax Credit (Form 1116).`,
        link: '/fbar',
      },
      {
        q: 'Are the Form 8938 (FATCA) thresholds different for U.S. residents?',
        a: `Yes, they are much lower if you live in the U.S.:
•	U.S. resident, single: over USD 50,000 at year-end or USD 75,000 at any time
•	U.S. resident, joint: over USD 100,000 at year-end or USD 150,000 at any time
•	Living abroad, single: over USD 200,000 at year-end or USD 300,000 at any time
•	Living abroad, joint: over USD 400,000 at year-end or USD 600,000 at any time
The FBAR threshold (USD 10,000) is the same wherever you live.`,
        link: '/fatca',
      },
      {
        q: 'I received a gift or inheritance from my parents in Korea. Is it taxable in the U.S.?',
        a: `The recipient does not pay U.S. gift or estate tax. But gifts or bequests from a nonresident alien individual totaling more than USD 100,000 in a year must be reported on Form 3520.
Missing the form can cost 5% of the amount per month, up to 25%. Korean gift or inheritance tax is determined separately under Korean law.`,
        link: '/gift-inheritance',
      },
      {
        q: 'I live in the U.S. and sold property in Korea. Do I report it?',
        a: `Yes. The gain is reported in dollars, with cost converted at the purchase-date exchange rate and the sale price at the sale-date rate, so the dollar gain can differ from the won gain.
Korean capital gains tax can be credited against U.S. tax, and if it was your main home for 2 of the last 5 years, up to USD 250,000 (USD 500,000 joint) of gain may be excluded.`,
        link: '/korea-real-estate',
      },
      {
        q: "I'm in the U.S. on an F-1, J-1 or H-1B visa. What do I file?",
        a: `Residency status depends on your visa and time in the U.S.:
•	F-1/J-1 students: usually exempt from counting days for the first 5 calendar years, filing Form 1040-NR as nonresidents
•	J-1 researchers/teachers: usually exempt for the first 2 years
•	H-1B and other work visas: resident once the Substantial Presence Test is met, reporting worldwide income
•	Arrival and departure years may be dual-status
Treaty exemptions for students and researchers under the U.S.-Korea treaty should also be checked.`,
        link: '/nonresident',
      },
      {
        q: 'I live in Korea and own U.S. property, but I am not a U.S. citizen. Do I file?',
        a: `Yes. Non-U.S. persons with U.S. rental income or property gains file Form 1040-NR. Filing lets you deduct expenses and depreciation against rent, which is usually better than flat withholding. On a sale, FIRPTA withholding (usually 15% of the price) may apply and is settled or refunded through the return.
A state return may also be required.`,
        link: '/nonresident',
      },
      {
        q: "I'm being transferred between Korea and the U.S. by my employer. How do I file?",
        a: `Your U.S. residency depends on the length of the assignment, your visa and whether family comes with you, and Korean residency must be reviewed too. If both countries treat you as a resident, the U.S.-Korea treaty tie-breaker rules and the Foreign Tax Credit resolve double taxation.
Which country's social security you pay into is set by the totalization agreement. It is best to get advice in the year before and after the move.`,
      },
    ],
  },
  {
    id: 'double-tax',
    title: 'Double taxation & credits',
    items: [
      {
        q: 'I already paid tax in Korea. Do I pay again in the U.S.?',
        a: `Usually not. The U.S. prevents double taxation through:
•	Foreign Earned Income Exclusion (FEIE, Form 2555): excludes foreign earned income up to a limit
•	Foreign Tax Credit (FTC, Form 1116): reduces U.S. tax dollar for dollar by Korean income tax paid
•	The U.S.-Korea tax treaty
Korean rates are often higher than U.S. rates, so the FTC alone frequently brings U.S. tax to zero.`,
        link: '/feie',
      },
      {
        q: 'What is the FEIE limit and who qualifies?',
        a: `The limit is USD 130,000 for 2025 and USD 132,900 for 2026, per person (each working spouse abroad gets their own).
You need a foreign tax home and either:
•	Physical Presence Test: 330 full days abroad in any 12 consecutive months
•	Bona Fide Residence Test: bona fide residence abroad for an entire tax year
It applies only to earned income (wages, self-employment), not to interest, dividends, rent or pensions.`,
        link: '/feie',
      },
      {
        q: 'Which is better: the FEIE or the Foreign Tax Credit?',
        a: `It depends, but for people in Korea the FTC is often better:
•	If Korean tax exceeds U.S. tax, the FTC zeroes out U.S. tax and unused credits carry forward 10 years
•	Claiming the FEIE blocks the refundable Additional Child Tax Credit
•	Revoking the FEIE bars you from choosing it again for 5 years without IRS consent
You cannot use both on the same income, but income above the FEIE limit can use the FTC. We compare both each year.`,
      },
      {
        q: 'Does Korean local income tax count for the Foreign Tax Credit?',
        a: 'Yes. Korean local income tax (10% of national income tax) is a tax on income and qualifies. National Pension and health insurance contributions, VAT and property tax are not income taxes and do not qualify.',
      },
      {
        q: 'I am self-employed in Korea. Do I owe U.S. self-employment tax?',
        a: `In principle, net earnings of USD 400 or more are subject to self-employment tax (about 15.3%), and the FEIE does not remove it.
Under the U.S.-Korea totalization agreement, self-employed people living in Korea are covered only by the Korean National Pension. Attaching a Certificate of Coverage from the National Pension Service exempts you from U.S. self-employment tax.`,
      },
      {
        q: 'Can I claim the Child Tax Credit while living abroad?',
        a: `Yes. For tax years 2025 and 2026 the credit is up to USD 2,200 per child, and up to USD 1,700 of that is refundable even if you owe no tax (ACTC).
Requirements:
•	The child has an SSN valid for employment (an ITIN is not enough)
•	Earned income of at least USD 2,500
•	You do not claim the FEIE (Form 2555)
Many employees in Korea use the FTC instead and receive a refund every year.`,
        link: '/child-tax-credit',
      },
      {
        q: 'Can I deduct housing costs abroad?',
        a: `If you claim the FEIE, foreign housing costs above a base amount (rent, maintenance fees, insurance) can be excluded through the Foreign Housing Exclusion.
•	2026 base amount: USD 21,264 (only costs above this count)
•	General housing expense limit: USD 39,870
•	The IRS sets higher limits each year for specific high-cost cities
Your city's limit is checked against the annual IRS notice, and the 2026 limits may also be applied to 2025 returns. Home purchase costs, mortgage principal and furniture are not included.`,
      },
    ],
  },
  {
    id: 'accounts',
    title: 'Foreign accounts & asset reporting',
    items: [
      {
        q: 'Who files an FBAR, and when?',
        a: `A U.S. person files FinCEN Form 114 (FBAR) if the combined maximum balances of foreign accounts they own or have signature authority over exceed USD 10,000 at any point in the year.
•	Deadline: April 15, automatically extended to October 15
•	Filed electronically with FinCEN, separately from the tax return
•	Covers deposits, savings, brokerage accounts, insurance with cash value, pension accounts, and signature authority over company accounts
Each account's highest balance is converted at the year-end rate and added up.`,
        link: '/fbar',
      },
      {
        q: 'How are FBAR and FATCA (Form 8938) different?',
        a: `Both report foreign assets, but they are separate obligations:
•	FBAR: filed with FinCEN, USD 10,000 threshold, separate from the return
•	Form 8938: attached to the tax return, higher thresholds that depend on where you live (abroad, single: USD 200,000 at year-end / USD 300,000 at any time)
If you exceed both thresholds you file both; one does not replace the other.`,
        link: '/fatca',
      },
      {
        q: 'I invest in Korean funds and ETFs. Is that a problem?',
        a: `Korean mutual funds, Korean-listed ETFs and some ISA holdings are PFICs (passive foreign investment companies) under U.S. law. PFICs require Form 8621 each year and, without an election, are taxed on sale at the highest rate plus an interest charge.
Individual Korean stocks such as Samsung Electronics are generally not PFICs. Talking to us before you invest can avoid unnecessary tax and paperwork.`,
        link: '/pfic',
      },
      {
        q: 'Besides income and accounts, what else must I report?',
        a: `Possibly:
•	Shares in a Korean company (Form 5471 at 10% or more)
•	Foreign funds and ETFs (Form 8621)
•	Foreign pensions and trusts (review for Forms 3520/3520-A)
•	Foreign real estate (owning it is not reported, but rent and gains are)
•	Cryptocurrency (answer the digital asset question on page 1)
•	Gifts or inheritances over USD 100,000 from foreign individuals (Form 3520)`,
      },
      {
        q: 'Do Korean banks share my account information with the IRS?',
        a: 'Yes. Korea and the U.S. have a FATCA intergovernmental agreement, so Korean financial institutions report U.S. customers\' accounts to the IRS through Korea\'s National Tax Service. That is why banks ask whether you are a U.S. citizen or green card holder when you open an account. The IRS likely already knows about unreported accounts.',
      },
      {
        q: "Is Korea's overseas account report the same as the FBAR?",
        a: 'No. Korean tax residents must report foreign (including U.S.) accounts to the Korean National Tax Service each June if combined balances exceed KRW 500 million on the last day of any month. Thresholds, scope and deadlines differ from the FBAR, so an American living in Korea may need to report U.S. accounts to Korea and Korean accounts to the U.S.',
      },
      {
        q: 'Do I need to report cryptocurrency?',
        a: 'Yes. Income from selling, exchanging, mining or staking crypto is reportable, and you must answer the digital asset question on the first page of the return. For the FBAR, under FinCEN Notice 2020-2 a foreign exchange account holding only virtual currency is currently not reportable. But an Upbit or Bithumb account that also holds other assets, such as a KRW cash balance, can be reportable, and FinCEN has announced plans to add virtual currency to reportable accounts, so this should be checked every year.',
      },
    ],
  },
  {
    id: 'family',
    title: 'Spouse, children & family',
    items: [
      {
        q: 'My spouse is a Korean national (nonresident alien). How do we file?',
        a: `There are three options:
•	Married filing separately: the default; your spouse's income is not reported
•	Married filing jointly: by electing to treat your spouse as a U.S. resident (Section 6013(g)); their worldwide income is reported but the standard deduction is larger
•	Head of household: may be available with a qualifying child, with better rates than filing separately
The best choice depends on your spouse's income and Korean tax, so we compare them.`,
        link: '/nonresident-spouse',
      },
      {
        q: 'What is an ITIN and when do I need one?',
        a: 'An ITIN is a taxpayer number the IRS issues to people who cannot get an SSN. It is needed, for example, to file jointly with a Korean spouse or claim them as a dependent. You apply with Form W-7 attached to the return, with an original passport or a certified copy from the issuing agency. An ITIN expires if unused for three consecutive years.',
        link: '/itin',
      },
      {
        q: 'Can my child born in Korea get an SSN?',
        a: 'If the U.S. citizen parent meets the requirements, the child is a U.S. citizen at birth. You can apply for a Consular Report of Birth Abroad (CRBA), a passport and an SSN together at the U.S. Embassy in Seoul. The child needs an SSN by the return due date to qualify for the Child Tax Credit.',
        link: '/child-tax-credit',
      },
      {
        q: 'Is there gift tax if I give assets to my non-citizen spouse?',
        a: 'Gifts between U.S. citizen spouses are unlimited, but gifts to a non-citizen spouse are tax-free only up to an annual limit (USD 194,000 for 2026). Above that, Form 709 is required, but tax is usually absorbed by the lifetime exemption (USD 15,000,000 for 2026). Korean gift tax must be reviewed separately.',
        link: '/gift-inheritance',
      },
      {
        q: 'Do I need to report money I send to my children or parents?',
        a: 'A U.S. person can give up to USD 19,000 per recipient per year (2026) without filing. Above that you file Form 709, but in most cases no tax is due because of the lifetime exemption. Tuition or medical bills paid directly to the school or provider are tax-free regardless of the limit.',
        link: '/gift-inheritance',
      },
    ],
  },
  {
    id: 'korea-income',
    title: 'Korean property, business & pensions',
    items: [
      {
        q: 'Do I report rental income from Korean property?',
        a: 'Yes. Rent is reported on Schedule E, with property tax, maintenance, repairs, mortgage interest and depreciation (30 years for residential property) deducted. Korean tax on the rent can be credited. A jeonse deposit itself is not income, but how it is used may need review.',
        link: '/korea-real-estate',
      },
      {
        q: 'I sold my home in Korea. What is the U.S. tax?',
        a: `The gain is reportable in the U.S.:
•	If you owned and lived in it 2 of the last 5 years, up to USD 250,000 (USD 500,000 joint) is excluded
•	Korean capital gains tax is credited against U.S. tax
•	Paying off a won mortgage can create a separately taxable currency gain
Even if the sale was tax-free in Korea as a one-home household, it may be taxable in the U.S., so get advice before selling.`,
        link: '/korea-real-estate',
      },
      {
        q: 'I run or own shares in a Korean company.',
        a: 'A U.S. person owning 10% or more of a Korean company, or serving as an officer, may need to file Form 5471, with penalties starting at USD 10,000 per year if missed. If the company is a controlled foreign corporation (CFC), its profits can be taxed in the U.S. under NCTI (net CFC tested income, formerly GILTI) or Subpart F even without a dividend. GILTI was renamed NCTI, with changes to how it is calculated, for tax years beginning after December 31, 2025; earlier years still follow the GILTI rules. Salary and dividend structure should be planned together.',
        link: '/korean-corporation',
      },
      {
        q: 'How are Korean National Pension, severance and pension savings taxed in the U.S.?',
        a: `It depends on the type:
•	National Pension: treatment depends on the totalization agreement and tax treaty
•	Severance pay: reported as wages in the year received (FTC available)
•	Pension savings, IRP and DC retirement accounts: tax-favored in Korea, but U.S. law does not automatically treat them like an IRA or 401(k). Whether contributions are deductible, when growth inside the account is taxed and how withdrawals are taxed must be reviewed case by case under the account's structure and the treaty, along with PFIC issues if the account holds funds or ETFs.
These accounts are also included in FBAR and Form 8938 reporting.`,
      },
      {
        q: 'If I pay into the Korean National Pension, do I also pay U.S. Social Security?',
        a: 'No. Under the U.S.-Korea totalization agreement, employees of Korean companies pay only into the Korean National Pension. Employees sent to Korea by a U.S. employer for five years or less stay in U.S. Social Security and are exempt from the Korean pension. Coverage periods in both countries can be combined to qualify for benefits.',
      },
    ],
  },
  {
    id: 'late',
    title: 'Unfiled years, late filing & penalties',
    items: [
      {
        q: "I haven't filed for several years. What should I do?",
        a: `If it was not willful, you can use the IRS Streamlined Foreign Offshore Procedures:
•	File the last 3 years of tax returns and 6 years of FBARs
•	Attach a non-willful certification (Form 14653)
•	Pay the tax and interest; failure-to-file, failure-to-pay and FBAR penalties are waived
•	You must have been outside the U.S. at least 330 full days, with no U.S. abode, in at least one of the last 3 years
The program is not available once the IRS has opened an examination, so act early.`,
        link: '/streamlined',
      },
      {
        q: "If I owe no tax, is there a penalty for filing late?",
        a: 'If tax is zero, the failure-to-file penalty (5% of tax) is zero. But information forms such as the FBAR, Form 5471, Form 8938 and Form 3520 carry their own penalties (USD 10,000 or more each) regardless of tax. And without a filed return, the IRS assessment period (usually 3 years) never starts.',
      },
      {
        q: 'What are the penalties for filing or paying late?',
        a: `•	Failure to file: 5% of unpaid tax per month, up to 25%
•	Failure to pay: 0.5% of unpaid tax per month, up to 25%
•	Interest: compounded daily from April 15
•	More than 60 days late: a minimum penalty of USD 525 (returns due in 2026) or the unpaid tax, whichever is less
Reasonable cause or First-Time Abatement can remove penalties.`,
      },
      {
        q: 'What is the penalty for not filing an FBAR?',
        a: `•	Non-willful: up to USD 16,536 per violation (annual report)
•	Willful: up to the greater of USD 165,353 or 50% of the account balance, applied per account
These amounts apply to penalties assessed on or after January 17, 2025 (31 CFR 1010.821) and are adjusted for inflation.
Since the 2023 Supreme Court decision in Bittner, the IRS applies non-willful penalties per report, not per account. If you did not know, consider the Streamlined procedures or late FBARs filed with an explanation, depending on your facts. Penalty relief is not automatic.`,
        link: '/fbar',
      },
      {
        q: 'What is the difference between willful and non-willful?',
        a: 'Non-willful means you did not know of the requirement, or failed to file through mistake, misunderstanding or negligence. Willful means you knew and chose not to comply, which can include deliberately avoiding learning about it. This determines Streamlined eligibility and penalty size, so the certification is best written with a professional.',
        link: '/streamlined',
      },
      {
        q: 'Can I still get a refund if I file late?',
        a: 'Yes, if you file within 3 years of the original due date. After that the refund is forfeited. Families with children abroad may be missing Additional Child Tax Credit refunds for unfiled years.',
      },
      {
        q: 'Can unpaid taxes affect my U.S. passport?',
        a: 'If you have seriously delinquent tax debt (over USD 66,000 for 2026, adjusted yearly) and the IRS certifies it to the State Department, your passport can be denied, not renewed or limited. Entering an installment agreement or paying the debt reverses the certification.',
      },
    ],
  },
  {
    id: 'irs',
    title: 'IRS payments, refunds & notices',
    items: [
      {
        q: 'How can I check that the IRS processed my return?',
        a: `•	The IRS "Where's My Refund?" tool, if you have a refund
•	Your IRS Individual Online Account, for processing and payment history
•	The IRS international line, +1-267-941-1000 (not toll-free; waits can be long)
If we filed for you, we confirm e-file acceptance and follow processing with you.`,
      },
      {
        q: 'How do I pay the IRS from Korea?',
        a: `•	IRS Direct Pay or your IRS Online Account, if you have a U.S. bank account (new individual EFTPS enrollment closed October 17, 2025)
•	Credit or debit card through an IRS-approved processor (fees apply)
•	International wire from a Korean bank to the U.S. Treasury
•	An installment agreement if you cannot pay in full
Make sure your SSN, tax year and form number are correct on every payment.`,
      },
      {
        q: 'Can my refund go to a Korean bank account?',
        a: 'IRS direct deposit only goes to a U.S. bank account held by you or your spouse. The IRS generally stopped issuing paper refund checks to individuals after September 30, 2025. A return without bank details is still processed, but the IRS sends a notice (CP53E) asking for them, and if you do not respond the refund may be released as a paper check after about six weeks, so it takes longer. The IRS says international taxpayers should keep using existing options for now. If you have no U.S. account, please ask us before filing.',
      },
      {
        q: 'I received a letter (notice) from the IRS. What should I do?',
        a: 'Check the notice number in the top right corner (CP2000, CP14, LTR, etc.) and the response deadline. Mail abroad often arrives late, leaving little time. If the notice is wrong, respond with documentation by the deadline; ignoring it lets the IRS finalize its proposed tax. Send us a photo of the letter and we will review it.',
        link: '/irs-notice',
      },
      {
        q: 'I made a mistake on a return I already filed.',
        a: 'File an amended return on Form 1040-X to fix missed income, incorrect deductions, or a missed Child Tax Credit or Foreign Tax Credit. To get a refund it must be filed within 3 years of the original filing or 2 years of paying the tax, whichever is later. Amended returns can now be e-filed.',
        link: '/amended-return',
      },
      {
        q: 'How long should I keep tax records?',
        a: 'Generally 3 years from filing, 6 years if income was underreported by more than 25%, and 5 years for FBAR account records. For assets you will sell later, such as property or stock, keep proof of cost until several years after the sale.',
      },
    ],
  },
  {
    id: 'renounce',
    title: 'Renouncing citizenship or a green card',
    items: [
      {
        q: 'Does renouncing U.S. citizenship end my filing obligation?',
        a: 'You no longer report income earned after the renunciation date. But for the year you renounce you file a final (dual-status) return and Form 8854, certifying 5 years of tax compliance. If you cannot certify, you become a covered expatriate regardless of wealth.',
        link: '/exit-tax',
      },
      {
        q: 'What is the renunciation process?',
        a: `•	Confirm you hold another nationality (you cannot become stateless)
•	Bring the last 5 years of returns and 6 years of FBARs into compliance
•	Book an appointment at the U.S. Embassy in Seoul and prepare forms (DS-4079, etc.)
•	Take the oath before a consular officer and pay the State Department administrative fee of USD 450 (reduced from USD 2,350 as of April 13, 2026)
•	Receive the Certificate of Loss of Nationality (CLN)
•	File the final return and Form 8854
Embassy appointment waits can be long, so start early.`,
        link: '/exit-tax',
      },
      {
        q: 'Who pays the exit tax?',
        a: `You are a covered expatriate if any of these apply:
•	Net worth of USD 2,000,000 or more
•	Average annual net income tax over the last 5 years above USD 211,000 (2026)
•	You cannot certify 5 years of tax compliance
Covered expatriates are taxed as if they sold all assets the day before expatriation (with USD 910,000 excluded for 2026), and later gifts or bequests to U.S. persons face a special tax.`,
        link: '/exit-tax',
      },
      {
        q: 'Does the exit tax apply when giving up a green card?',
        a: 'Yes, for long-term residents who held a green card in at least 8 of the last 15 years. Even if you moved back to Korea and stopped using it, you may remain a U.S. tax resident until you formally abandon it with Form I-407. There is no fee to file Form I-407.',
        link: '/exit-tax',
      },
      {
        q: 'Can I still visit the U.S. or receive Social Security after renouncing?',
        a: 'Yes. You can visit as a foreign national with ESTA or a visa. Social Security benefits continue if you have enough credits (generally 40 quarters), with withholding depending on the tax treaty. Renunciation cannot be undone.',
      },
    ],
  },
  {
    id: 'service',
    title: 'Working with us',
    items: [
      {
        q: 'How does the process work from consultation to filing?',
        a: `•	Get in touch: share your situation via the contact form, phone or KakaoTalk
•	Review: your CPA explains what needs to be filed and which documents are needed
•	Send documents: online, by email
•	Review the draft return together
•	E-sign and file: we e-file with the IRS and confirm acceptance
Everything can be done online, from anywhere in the world.`,
      },
      {
        q: 'I live in the U.S. Can I still work with you?',
        a: 'Yes. Many U.S. residents work with us: people with Korean accounts, property or family, people filing their first year after moving from Korea, and students, researchers and expat employees. Your CPA reads Korean documents directly, which helps when Korean income and assets are involved.',
      },
      {
        q: 'Do I really need a professional?',
        a: 'A simple return with only U.S. income can be done yourself. But converting Korean income, calculating the Foreign Tax Credit, and forms like the FBAR, Form 8938, Form 8621 and Form 5471 carry large penalties for errors and are often poorly supported by consumer software. When both U.S. and Korean tax law matter, professional review is recommended.',
      },
      {
        q: 'How quickly will I hear back?',
        a: 'Your CPA replies within one business day. Preparation time depends on when all documents are ready and on the scope; if a deadline is close, we file an extension first to protect you from penalties.',
        link: '/contactus',
      },
    ],
  },
];

const REVIEW_MARK = /\s*\[(?:확인|verify)\]/g;
const clean = (s) => String(s).replace(REVIEW_MARK, '').trim();

const cache = {};
export function faqCategories(locale = 'ko') {
  const lang = locale === 'en' ? 'en' : 'ko';
  if (!cache[lang]) {
    cache[lang] = (lang === 'en' ? en : ko).map((cat) => ({
      ...cat,
      items: cat.items.map((it) => ({ ...it, q: clean(it.q), a: clean(it.a) })),
    }));
  }
  return cache[lang];
}

export function faqItems(locale = 'ko') {
  return faqCategories(locale).flatMap((c) => c.items);
}
