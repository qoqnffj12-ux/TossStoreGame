import type { GameEvent } from '../types/game'

export const gameEvents: GameEvent[] = [

  // ── 공통 이벤트 ──────────────────────────────────────────

  {
    id: 'anyang-market-day',
    title: '안양 5일장 개장',
    description: '범계역 근처에 5일장이 열렸습니다. 유동 인구가 평소의 두 배로 늘었어요!',
    emoji: '🏮',
    character: {
      id: 'regular',
      name: '단골손님',
      emotion: 'happy',
      dialogue: '사장님! 오늘 5일장이에요. 지금 나가면 손님 두 배는 잡을 수 있어요. 할인이라도 한번 해보시는 거 어때요?',
    },
    choices: [
      {
        id: 'promo',
        label: '할인 행사 진행',
        description: '손님을 끌어들여 매출 폭발.',
        effects: { cash: 500, reputation: 5, customers: 10 },
      },
      {
        id: 'normal',
        label: '평소대로 운영',
        description: '안정적이지만 기회를 흘립니다.',
        effects: { cash: 200, customers: 3 },
      },
    ],
  },

  {
    id: 'rainy-day',
    title: '갑자기 쏟아지는 비',
    description: '안양천 산책로를 따라 걷던 손님들이 발길을 끊었습니다.',
    emoji: '🌧️',
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'sad',
      dialogue: '하필 오늘 비가... 산책 나온 손님들이 다 집으로 돌아갔어. 배달이라도 밀어야 하나.',
    },
    choices: [
      {
        id: 'delivery',
        label: '배달 할인 이벤트',
        description: '비 맞는 손님 대신 배달로 채웁니다.',
        effects: { cash: 100, customers: 5, stress: 5 },
      },
      {
        id: 'wait',
        label: '빗속에서 기다리기',
        description: '손님이 거의 없는 하루.',
        effects: { cash: -100, customers: -5, stress: 8 },
      },
    ],
  },

  {
    id: 'sns-mention',
    title: 'SNS 맛집 언급',
    description: '인스타그램에 우리 가게 사진이 올라왔습니다! 팔로워 5천 명짜리 안양 맛집 계정이에요.',
    emoji: '📸',
    character: {
      id: 'influencer',
      name: '안양맛집_공식',
      emotion: 'happy',
      dialogue: '저 팔로워 5천 명이에요! 오늘 사장님 가게 올렸는데 댓글이 300개나 달렸어요. 쿠폰이라도 뿌리시면 대박 날 것 같아요!',
    },
    choices: [
      {
        id: 'respond',
        label: '감사 댓글 + 쿠폰 증정',
        description: '평판이 확 오릅니다.',
        effects: { cash: -100, reputation: 15, customers: 8, marketShare: 2 },
      },
      {
        id: 'ignore',
        label: '그냥 두기',
        description: '입소문 효과만 챙깁니다.',
        effects: { reputation: 5, customers: 3 },
      },
    ],
  },

  {
    id: 'competitor-open',
    title: '옆 건물에 경쟁점 오픈',
    description: '바로 옆 상가에 비슷한 업종이 새로 문을 열었습니다.',
    emoji: '🏗️',
    character: {
      id: 'rival',
      name: '옆집 사장',
      emotion: 'confident',
      dialogue: '안녕하세요~ 오늘 오픈했어요. 잘 부탁드립니다. 손님은... 뺏길 수도 있죠, 뭐. 하하.',
    },
    choices: [
      {
        id: 'loyalty',
        label: '단골 감사 이벤트',
        description: '기존 손님을 붙잡습니다.',
        effects: { cash: -200, reputation: 8, customers: -2 },
      },
      {
        id: 'price-war',
        label: '가격 인하 대응',
        description: '손님은 오지만 마진이 줄어요.',
        effects: { cash: 100, customers: 5, reputation: -3, stress: 10 },
      },
    ],
  },

  {
    id: 'staff-trouble',
    title: '알바생 무단 결근',
    description: '오늘 알바가 연락도 없이 안 나왔습니다. 혼자 다 해야 합니다.',
    emoji: '😤',
    character: {
      id: 'staff',
      name: '알바 민준',
      emotion: 'normal',
      dialogue: '(카톡 읽씹... 전화도 안 받음)',
    },
    choices: [
      {
        id: 'solo',
        label: '혼자 버티기',
        description: '스트레스는 쌓이지만 인건비 절약.',
        effects: { stress: 15, cash: 100 },
      },
      {
        id: 'call-friend',
        label: '지인 급하게 부르기',
        description: '일당을 줘야 하지만 몸은 편합니다.',
        effects: { cash: -200, stress: -5 },
      },
    ],
  },

  {
    id: 'equipment-break',
    title: '핵심 장비 고장',
    description: '가장 중요한 장비가 갑자기 멈췄습니다. 수리 없이는 영업이 어렵습니다.',
    emoji: '🔧',
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'surprised',
      dialogue: '갑자기 멈춰버렸어... 오늘 장사 어떡하지. 수리기사 부르면 돈이 또 나가는데.',
    },
    choices: [
      {
        id: 'repair',
        label: '즉시 수리',
        description: '비용이 크지만 빠른 복구.',
        effects: { cash: -500, stress: 5 },
      },
      {
        id: 'used',
        label: '중고로 급하게 교체',
        description: '저렴하지만 내구성 걱정.',
        effects: { cash: -200, reputation: -3, stress: 8 },
      },
    ],
  },

  {
    id: 'regular-customer',
    title: '단골손님의 부탁',
    description: '매일 오는 단골이 "가게 홍보 도와줄게요"라고 합니다.',
    emoji: '🤝',
    character: {
      id: 'regular',
      name: '단골손님',
      emotion: 'happy',
      dialogue: '사장님, 제가 동네 주민 단톡방에 가게 올려드릴게요! 저 여기 거의 매일 오잖아요. 도움이 되고 싶어요.',
    },
    choices: [
      {
        id: 'accept',
        label: '부탁 들어주기',
        description: '평판과 고객이 함께 늘어납니다.',
        effects: { reputation: 10, customers: 5, marketShare: 1 },
      },
      {
        id: 'decline',
        label: '정중히 거절',
        description: '현재 운영에만 집중.',
        effects: { stress: -5 },
      },
    ],
  },

  {
    id: 'health-inspection',
    title: '위생 점검 나왔습니다',
    description: '안양시 위생과에서 불시에 점검을 나왔습니다.',
    emoji: '🔍',
    character: {
      id: 'inspector',
      name: '위생 점검관',
      emotion: 'normal',
      dialogue: '안양시 위생과입니다. 불시 점검 나왔습니다. 주방 보여주시겠어요?',
    },
    choices: [
      {
        id: 'perfect',
        label: '대청소 후 통과',
        description: '시간과 돈이 들지만 평판이 오릅니다.',
        effects: { cash: -200, reputation: 10, stress: 8 },
      },
      {
        id: 'minimal',
        label: '대충 정리',
        description: '운에 맡기는 선택.',
        effects: { cash: -50, reputation: -10, stress: 12 },
      },
    ],
  },

  {
    id: 'weekend-festival',
    title: '평촌 중앙공원 축제',
    description: '평촌 중앙공원에서 지역 축제가 열려 유동 인구가 대폭 늘었습니다!',
    emoji: '🎪',
    minDay: 3,
    character: {
      id: 'regular',
      name: '단골손님',
      emotion: 'happy',
      dialogue: '사장님! 오늘 중앙공원 축제 열렸어요. 부스 자리 아직 남은 것 같던데, 나가서 팔면 대박 아닐까요?',
    },
    choices: [
      {
        id: 'booth',
        label: '축제 부스 참여',
        description: '준비 비용이 들지만 대박 매출.',
        effects: { cash: 1000, reputation: 8, customers: 15, marketShare: 2, stress: 10 },
      },
      {
        id: 'store-only',
        label: '가게만 운영',
        description: '안정적이지만 기회비용.',
        effects: { cash: 300, customers: 5 },
      },
    ],
  },

  {
    id: 'tax-notice',
    title: '세금 고지서 도착',
    description: '예상보다 높은 세금 고지서가 왔습니다. 한숨이 나오네요.',
    emoji: '📋',
    minDay: 5,
    character: {
      id: 'tax-officer',
      name: '세무서 직원',
      emotion: 'normal',
      dialogue: '안녕하세요, 안양세무서입니다. 이번 달 세금 고지서 나왔습니다. 기한 내 납부 부탁드립니다.',
    },
    choices: [
      {
        id: 'pay-full',
        label: '전액 납부',
        description: '깔끔하게 처리.',
        effects: { cash: -500, stress: 5 },
      },
      {
        id: 'installment',
        label: '분할 납부 신청',
        description: '이자가 붙지만 당장 부담은 줄어듭니다.',
        effects: { cash: -200, stress: 10 },
      },
    ],
  },

  {
    id: 'viral-post',
    title: '범계 맛집 커뮤니티 화제',
    description: '안양 맘카페와 지역 커뮤니티에 우리 가게가 올라왔어요!',
    emoji: '🔥',
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'surprised',
      dialogue: '어?! 안양 맘카페에 우리 가게 글이 올라왔어. 댓글이 200개야... 이거 어떻게 이어받지?',
    },
    choices: [
      {
        id: 'ride-wave',
        label: '이벤트로 화제 이어가기',
        description: '추가 홍보로 손님 폭발.',
        effects: { cash: 500, reputation: 12, customers: 12, marketShare: 3, stress: 8 },
      },
      {
        id: 'stay-calm',
        label: '평소대로 운영',
        description: '갑작스런 손님 폭발에 허둥지둥.',
        effects: { cash: 200, reputation: 4, customers: 5 },
      },
    ],
  },

  {
    id: 'morning-rush',
    title: '인덕원역 출근 러시',
    description: '아침 출근길 손님이 줄을 섰습니다. 준비가 부족해 대기줄이 길어졌어요.',
    emoji: '🌅',
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'surprised',
      dialogue: '인덕원역 출근길 손님들이 몰렸어! 대기줄이 문밖까지... 알바 하나 더 부를까, 혼자 버텨볼까.',
    },
    choices: [
      {
        id: 'extra-hand',
        label: '알바 추가 투입',
        description: '인건비는 들지만 평판 상승.',
        effects: { cash: -200, reputation: 8, customers: 10, stress: -5 },
      },
      {
        id: 'push-through',
        label: '혼자 버텨내기',
        description: '스트레스를 받지만 비용 절약.',
        effects: { cash: 200, reputation: -3, customers: 3, stress: 12 },
      },
    ],
  },

  {
    id: 'cold-snap',
    title: '갑작스러운 한파',
    description: '안양에 갑자기 강추위가 찾아왔습니다. 손님이 뚝 끊겼어요.',
    emoji: '🥶',
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'sad',
      dialogue: '오늘 최저 영하 12도라는데... 손님이 한 명도 안 와. 따뜻한 메뉴라도 특선으로 밀어볼까.',
    },
    choices: [
      {
        id: 'hot-special',
        label: '따뜻한 메뉴 특선',
        description: '날씨에 맞는 메뉴로 반전을 노립니다.',
        effects: { cash: 200, reputation: 5, customers: 3 },
      },
      {
        id: 'wait-warm',
        label: '따뜻해지길 기다림',
        description: '오늘은 어쩔 수 없어요.',
        effects: { cash: -100, customers: -5, stress: 5 },
      },
    ],
  },

  {
    id: 'influencer-visit',
    title: '지역 인플루언서 방문',
    description: '구독자 2만 명짜리 안양 유튜버가 우리 가게를 찾아왔습니다.',
    emoji: '🎬',
    character: {
      id: 'influencer',
      name: '안양맛집 유튜버',
      emotion: 'happy',
      dialogue: '안녕하세요! 저 구독자 2만 명 유튜버인데요, 오늘 가게 촬영해도 될까요? 잘 나오면 대박 날 수도 있어요!',
    },
    choices: [
      {
        id: 'vip',
        label: 'VIP 대우로 영상 제작 협조',
        description: '조회수가 올라가면 대박.',
        effects: { cash: -100, reputation: 18, customers: 10, marketShare: 3 },
      },
      {
        id: 'normal',
        label: '일반 손님처럼 대응',
        description: '자연스러운 리뷰.',
        effects: { reputation: 5, customers: 3 },
      },
    ],
  },

  {
    id: 'delivery-app-promo',
    title: '배달앱 입점 제안',
    description: '배달 플랫폼에서 입점 제안이 왔습니다. 수수료가 있지만 노출 효과가 큽니다.',
    emoji: '🛵',
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'normal',
      dialogue: '배달앱에서 연락이 왔어. 수수료가 좀 나가긴 하는데... 신규 손님이 들어올 수 있으니 고민되네.',
    },
    choices: [
      {
        id: 'join',
        label: '입점하기',
        description: '수수료가 나가지만 신규 고객 유입.',
        effects: { cash: -100, customers: 12, marketShare: 2 },
      },
      {
        id: 'pass',
        label: '직접 홍보만',
        description: '지금은 가게 앞 장사에 집중.',
        effects: { stress: -3 },
      },
    ],
  },

  // ── 업종별 이벤트 ──────────────────────────────────────────

  {
    id: 'coffee-bean-rise',
    title: '커피 원두값 폭등',
    description: '글로벌 원두 공급 부족으로 원가가 30% 올랐습니다.',
    emoji: '☕',
    storeTypes: ['cafe'],
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'sad',
      dialogue: '원두 납품업체 연락 왔는데... 원가가 30% 올랐다고. 아메리카노 가격 올릴지, 그냥 내가 손해를 볼지.',
    },
    choices: [
      {
        id: 'price-up',
        label: '아메리카노 100원 인상',
        description: '손님 이탈 위험이 있지만 원가 커버.',
        effects: { cash: 100, reputation: -5, customers: -3 },
      },
      {
        id: 'absorb',
        label: '원가 부담 흡수',
        description: '가격 유지로 손님 지킵니다.',
        effects: { cash: -200, reputation: 5, customers: 3 },
      },
    ],
  },

  {
    id: 'tteokbokki-trend',
    title: '국물 떡볶이 트렌드',
    description: '국물 떡볶이가 SNS에서 유행입니다. 분식집 전성시대!',
    emoji: '🍢',
    storeTypes: ['bunsik'],
    character: {
      id: 'regular',
      name: '단골손님',
      emotion: 'happy',
      dialogue: '사장님! 요즘 국물 떡볶이가 엄청 유행이에요. 여기서도 팔면 줄 설 것 같은데요?',
    },
    choices: [
      {
        id: 'new-menu',
        label: '국물 떡볶이 메뉴 추가',
        description: '재료비가 들지만 트렌드에 올라탑니다.',
        effects: { cash: -200, reputation: 12, customers: 10, marketShare: 2 },
      },
      {
        id: 'original',
        label: '기존 메뉴 고수',
        description: '단골 중심으로 유지.',
        effects: { cash: 100, customers: 2 },
      },
    ],
  },

  {
    id: 'chicken-war',
    title: '치킨 가격 전쟁',
    description: '대형 프랜차이즈가 1마리 9,900원 이벤트를 시작했습니다.',
    emoji: '🍗',
    storeTypes: ['chicken'],
    character: {
      id: 'rival',
      name: '프랜차이즈 본사',
      emotion: 'confident',
      dialogue: '오늘부터 저희 전국 매장 치킨 1마리 9,900원입니다. 소규모 가게분들은... 알아서 하시겠죠.',
    },
    choices: [
      {
        id: 'quality',
        label: '품질로 맞불',
        description: '우리만의 맛으로 단골을 지킵니다.',
        effects: { cash: -200, reputation: 10, customers: 3 },
      },
      {
        id: 'counter-promo',
        label: '세트 할인 맞대응',
        description: '마진은 줄지만 가격 경쟁에서 밀리지 않습니다.',
        effects: { cash: 100, customers: 8, reputation: -2, stress: 8 },
      },
    ],
  },

  {
    id: 'gogi-groupbuy',
    title: '회식 단체 예약',
    description: '20명짜리 회사 회식 예약이 들어왔습니다. 오늘의 대목!',
    emoji: '🥩',
    storeTypes: ['gogi'],
    character: {
      id: 'regular',
      name: '회사 총무',
      emotion: 'normal',
      dialogue: '저희 팀 20명인데요, 오늘 저녁 회식 자리 있을까요? 고기 많이 먹을 거예요!',
    },
    choices: [
      {
        id: 'accept',
        label: '전력으로 준비',
        description: '힘들지만 매출 대박.',
        effects: { cash: 1500, reputation: 10, customers: 20, stress: 15 },
      },
      {
        id: 'partial',
        label: '10명으로 제한',
        description: '무리하지 않고 안정적으로.',
        effects: { cash: 700, reputation: 3, customers: 10, stress: 5 },
      },
    ],
  },

  {
    id: 'bar-late-night',
    title: '새벽 2시 소란',
    description: '만취한 손님이 소란을 피우고 있습니다.',
    emoji: '🌙',
    storeTypes: ['bar'],
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'angry',
      dialogue: '새벽 2시에 만취한 손님이 소리를 지르고 있어. 다른 손님들 눈치가 보여. 어떻게 해야 하지.',
    },
    choices: [
      {
        id: 'kick-out',
        label: '퇴장 요청',
        description: '분위기가 정리되고 평판 유지.',
        effects: { reputation: 5, stress: 10, customers: -2 },
      },
      {
        id: 'endure',
        label: '그냥 놔두기',
        description: '술은 더 팔지만 다른 손님이 불편해합니다.',
        effects: { cash: 200, reputation: -8, stress: 5, customers: -5 },
      },
    ],
  },

  {
    id: 'bakery-morning',
    title: '아침 빵 품절 사태',
    description: '아침 일찍 빵이 다 팔렸습니다! 오후 손님이 허탕을 칩니다.',
    emoji: '🥐',
    storeTypes: ['bakery'],
    character: {
      id: 'player',
      name: '나 (사장)',
      emotion: 'surprised',
      dialogue: '아침에 빵이 다 팔렸어! 좋긴 한데... 오후에 오는 손님들한테 뭐라고 해. 추가로 굽자니 체력이 걱정되고.',
    },
    choices: [
      {
        id: 'bake-more',
        label: '추가 생산',
        description: '재료비가 더 들지만 손님을 만족시킵니다.',
        effects: { cash: 300, reputation: 8, customers: 8, stress: 10 },
      },
      {
        id: 'sell-out-sign',
        label: "'품절 완판' 안내",
        description: '인기 가게 이미지로 활용.',
        effects: { reputation: 10, customers: -3 },
      },
    ],
  },

  // ── 황회장 최종전 ─────────────────────────────────────────

  {
    id: 'hwang-final-battle',
    title: '황회장과의 최종 결전',
    description: '황회장이 직접 당신의 가게를 찾아왔습니다. 안양의 패권을 건 마지막 대결입니다.',
    emoji: '⚔️',
    isBossFinalBattle: true,
    character: {
      id: 'hwang',
      name: '황회장',
      emotion: 'confident',
      dialogue: '내 제안을 받아들이시오. 그러면 편하게 살 수 있소. 굳이 나한테 맞서겠다면... 각오는 됐겠지?',
    },
    choices: [
      {
        id: 'fight',
        label: '끝까지 맞서 싸운다',
        description: '안양의 진짜 대표는 바로 나다!',
        effects: { marketShare: 20, reputation: 15, stress: 15 },
      },
      {
        id: 'negotiate',
        label: '조건부 협력 제안',
        description: '싸우지 않고 공존의 길을 찾습니다.',
        effects: { cash: 2000, marketShare: 5, reputation: 5 },
      },
    ],
  },

  // ── 황회장 그룹 이벤트 ────────────────────────────────────

  {
    id: 'hwang-price-dump',
    title: '황회장 그룹 가격 덤핑',
    description: '안양 최대 외식 그룹인 황회장 그룹이 우리 동네에 진출하며 파격 할인을 시작했습니다!',
    emoji: '😈',
    isHwangGroup: true,
    minReputation: 65,
    character: {
      id: 'hwang',
      name: '황회장',
      emotion: 'angry',
      dialogue: '소문을 들었소. 우리 그룹이 이 동네 들어오면 어떻게 되는지 직접 보여드리겠소. 반값 이벤트 시작이오.',
    },
    choices: [
      {
        id: 'fight-back',
        label: '우리만의 특별 메뉴로 대응',
        description: '차별화로 단골을 지킵니다.',
        effects: { cash: -300, reputation: 5, customers: -3, marketShare: -2, stress: 10 },
      },
      {
        id: 'loyalty-card',
        label: '단골 포인트 제도 도입',
        description: '충성 고객을 묶어 둡니다.',
        effects: { cash: -200, reputation: 8, customers: -1, marketShare: -1, stress: 5 },
      },
      {
        id: 'ignore',
        label: '무시하고 버티기',
        description: '손님이 많이 빠집니다.',
        effects: { customers: -8, marketShare: -5, reputation: -5, stress: 15 },
      },
    ],
  },

  {
    id: 'hwang-ad-blitz',
    title: '황회장 그룹 광고 폭탄',
    description: '황회장 그룹이 안양 버스 정류장과 전광판에 대형 광고를 도배했습니다.',
    emoji: '📺',
    isHwangGroup: true,
    minReputation: 65,
    character: {
      id: 'hwang-staff',
      name: '황회장 그룹 직원',
      emotion: 'confident',
      dialogue: '안양 전 지역 버스 정류장과 전광판 광고 계약 완료했습니다. 이제 소규모 가게들은 보이지도 않을 거예요.',
    },
    choices: [
      {
        id: 'local-flyer',
        label: '골목 전단지 배포',
        description: '소규모지만 우리 동네엔 효과적.',
        effects: { cash: -100, customers: 5, marketShare: 1 },
      },
      {
        id: 'sns-counter',
        label: 'SNS 이벤트로 맞불',
        description: '온라인에서 화제를 만듭니다.',
        effects: { cash: -200, reputation: 10, customers: 8, marketShare: 2, stress: 8 },
      },
    ],
  },

  {
    id: 'hwang-scout',
    title: '황회장 그룹의 직원 스카우트',
    description: '황회장 그룹 인사팀이 우리 핵심 직원에게 스카우트 제안을 했습니다.',
    emoji: '🕴️',
    isHwangGroup: true,
    minReputation: 65,
    character: {
      id: 'hwang-staff',
      name: '황회장 그룹 인사팀',
      emotion: 'confident',
      dialogue: '저희 그룹에서 사장님 직원분께 스카우트 제안 드렸습니다. 연봉 두 배에 복지까지요. 막을 수 있으면 막아보시죠.',
    },
    choices: [
      {
        id: 'raise',
        label: '월급 인상으로 붙잡기',
        description: '비용이 늘지만 팀을 지킵니다.',
        effects: { cash: -400, reputation: 5, stress: 5 },
      },
      {
        id: 'let-go',
        label: '보내주기',
        description: '사기가 떨어지고 운영이 흔들립니다.',
        effects: { reputation: -8, customers: -5, stress: 18 },
      },
      {
        id: 'counter-offer',
        label: '복지 + 지분 제안',
        description: '파격 조건으로 충성심을 만들어냅니다.',
        effects: { cash: -300, reputation: 12, stress: -5, marketShare: 1 },
      },
    ],
  },
]
