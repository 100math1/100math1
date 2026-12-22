/* 앱 설정 한 곳 (12-23 본부) — 형 「나중에 돈 받고 팔 수 있게」
   새 앱 코드(app_ui.js · app_stu.js …)는 학원 이름·로고·색·글씨체·문구·DB 주소를 여기서만 읽음.
   다른 학원에 팔 땐 이 파일만 바꾸면 됨(기존 index.html 옛 코드는 별개). */
window.BZCFG = window.BZCFG || {
  brand: {
    name: '백수학',              // 학원 이름(화면에 나오는 이름)
    appName: '백수학',           // 홈 화면 아이콘 아래 이름
    logo: 'apple-touch-icon.png?v=2',
    color: '#1e3a5f',           // 기본 색(네이비)
    accent: '#f2b21b',          // 학원 노랑(데일리·출석 화면에서 쓰던 색) — 강조(지금 할 것·안 읽은 수·진행 막대)에만. 내 말풍선은 주색(네이비)
    blue: '#008fcb',            // 로고 파랑(로고 그림에서 뽑은 색)
    ok: '#1f9d55',
    font: '"Jua","Apple SD Gothic Neo",sans-serif'
  },
  /* 쓰는 사람이 「설정」에서 고르는 것 — 고른 값은 그 폰에만 저장(학원 규칙: 학생·학부모 폰 기본 = 주아) */
  fonts: [
    { k: 'jua',   n: '주아',     css: '"Jua","Apple SD Gothic Neo",sans-serif', url: 'https://fonts.googleapis.com/css2?family=Jua&display=swap' },
    { k: 'gowun', n: '고운돋움', css: '"Gowun Dodum","Apple SD Gothic Neo",sans-serif', url: 'https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap' },
    { k: 'sys',   n: '기본 글씨', css: '-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif' }
  ],
  themes: [
    { k: 'base',  n: '학원 기본', color: '#1e3a5f', accent: '#f2b21b', blue: '#008fcb' },
    { k: 'sky',   n: '하늘',     color: '#0a6fa8', accent: '#f2b21b', blue: '#38b6e8' },
    { k: 'mint',  n: '민트',     color: '#16725a', accent: '#f2b21b', blue: '#2bb68c' },
    { k: 'berry', n: '베리',     color: '#7a2f6b', accent: '#f2b21b', blue: '#c05aa8' }
  ],
  sizes: [ { k: 1, n: '보통' }, { k: 1.1, n: '크게' }, { k: 1.22, n: '아주 크게' } ],
  db: {
    url: 'https://abjhmwvnnrnhlobxabat.supabase.co',
    key: 'sb_publishable_w0dHCw-JObpIn6U_Sjbjlg_OQcMdUAr'   // 공개용(publishable) 키 — 비밀 키 아님
  },
  text: {
    attendNote: '학원에 들어와서 버튼을 누르는 시간을 기준으로 하기 때문에 실제 시간과 차이가 있을 수 있습니다.',
    teacher: '쌤',
    chatEmpty: '궁금한 것·전할 말을 남겨 주세요 😊\n쌤이 확인하고 답해 드려요',
    groupSoon: '반 단톡방은 곧 열려요 — 쌤·같은 반 친구들과 한방에서 이야기해요'
  },
  /* 지점별 — 학생·학부모 코드로 들어오면 그 학생 지점(students.branch_id → rpc app_branch) 값이 brand 위에 덮어씀.
     다른 학원·지점은 한 줄 추가: '지점 id': { name, short, phone, address } */
  branches: {
    '5569feea-83db-4436-81c9-a3c51cf6fc42': { name: '백수학학원 산남점', short: '산남점', phone: '043-292-4617', address: '충북 청주시 서원구 산남로81 3층' },
    'fd4bf40d-989c-4291-9af4-67324405cfac': { name: '가경백수학', short: '가경점', phone: '043-233-7897', address: '충북 청주시 흥덕구 서현북로48 3층' }
  },
  features: {
    studentTabs: false,         // 12-23 형 「기존 거가 훨씬 나아 · 동선만 하나 더」 → 학생 새 첫 화면·탭은 꺼 둠(코드는 남김). 앱에선 기존 화면 + 💬·🔔 만(형 04:04 「학생 글씨체·색 설정 필요 없어 · 주아 고정」)
    groupChat: false,           // 반 단톡방(준비 중 — 자리만 있음)
    lateChips: [0, 5, 10, 15, 20]
  }
};
