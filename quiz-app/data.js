const quizData = [
    {
        id: 1,
        category: '한국사',
        question: '고려를 건국한 왕은 누구인가?',
        options: ['왕건', '이성계', '궁예', '견훤'],
        answer: 0,
        explanation: '왕건은 918년에 고려를 건국했습니다.'
    },
    {
        id: 2,
        category: '한국사',
        question: '임진왜란은 언제 일어났는가?',
        options: ['1592년', '1636년', '1446년', '1010년'],
        answer: 0,
        explanation: '임진왜란은 1592년부터 1598년까지 일본의 조선 침공으로 일어났습니다.'
    },
    {
        id: 3,
        category: '한국사',
        question: '조선 왕조의 시작은 언제인가?',
        options: ['1392년', '918년', '935년', '1259년'],
        answer: 0,
        explanation: '이성계가 1392년에 조선을 건국해 조선 왕조가 시작되었습니다.'
    },
    {
        id: 4,
        category: '한국사',
        question: '한글을 창제한 왕은 누구인가?',
        options: ['세종대왕', '영조', '태조', '정조'],
        answer: 0,
        explanation: '세종은 1443년에 훈민정음을 창제했고, 1446년에 반포했습니다.'
    },
    {
        id: 5,
        category: '한국사',
        question: '한반도에서 철기 문화가 시작된 시기는 언제인가?',
        options: ['기원전 4세기경', '기원전 1세기경', '기원후 1세기경', '기원후 4세기경'],
        answer: 0,
        explanation: '한국사 교과서에서는 보통 한반도의 철기 문화 시작을 기원전 4세기경으로 봅니다.'
    },
    {
        id: 6,
        category: '한국사',
        question: '백제의 마지막 수도는 어디였는가?',
        options: ['부여', '한성', '금성', '마한'],
        answer: 0,
        explanation: '백제는 최종적으로 부여에 수도를 두었으며, 660년에 멸망하였습니다.'
    },
    {
        id: 7,
        category: '한국사',
        question: '현존하는 세계 최고(最古)의 금속활자본은 무엇인가?',
        options: ['직지심체요절', '훈민정음', '팔만대장경', '무구정광대다라니경'],
        answer: 0,
        explanation: '직지심체요절은 1377년에 간행된 현존 세계 최고 금속활자본입니다.'
    },
    {
        id: 8,
        category: '한국사',
        question: '이순신 장군이 활약한 전쟁은 무엇인가?',
        options: ['임진왜란', '병자호란', '갑신정변', '청산리 대첩'],
        answer: 0,
        explanation: '이순신은 임진왜란 당시 조선 수군을 이끈 장군입니다.'
    },
    {
        id: 9,
        category: '한국사',
        question: '갑신정변은 몇 년도에 일어났는가?',
        options: ['1884년', '1894년', '1860년', '1910년'],
        answer: 0,
        explanation: '갑신정변은 1884년에 급진 개화파가 일으킨 정변입니다.'
    },
    {
        id: 10,
        category: '한국사',
        question: '삼국통일의 주도 세력은 어디인가?',
        options: ['신라', '고구려', '백제', '가야'],
        answer: 0,
        explanation: '신라는 당과 연합해 백제와 고구려를 멸망시키고 삼국 통일을 주도했습니다.'
    },
    {
        id: 11,
        category: '과학',
        question: '물에서 전기 분해 시 양극에서 발생하는 기체는?',
        options: ['산소', '수소', '질소', '탄소'],
        answer: 0,
        explanation: '물 분해 시 양극(陽極)에서는 산화 반응이 일어나 산소가 발생합니다.'
    },
    {
        id: 12,
        category: '과학',
        question: '태양계에서 가장 큰 행성은?',
        options: ['목성', '토성', '해왕성', '천왕성'],
        answer: 0,
        explanation: '목성의 질량은 태양계 모든 행성 질량의 합보다 크며, 체적은 지구 약 1,300배입니다.'
    },
    {
        id: 13,
        category: '과학',
        question: 'DNA의 이중나선 구조를 발견한 과학자는?',
        options: ['왓슨과 크릭', '멘델', '다윈', '아리스토텔레스'],
        answer: 0,
        explanation: '제임스 왓슨과 프랜시스 크릭이 1953년에 DNA 이중나선 구조를 밝혔습니다.'
    },
    {
        id: 14,
        category: '과학',
        question: '빛의 속도는 초당 약 몇 km인가?',
        options: ['30만 km', '15만 km', '45만 km', '60만 km'],
        answer: 0,
        explanation: '빛의 속도는 진공에서 약 299,792 km/s로, 약 30만 km/s입니다.'
    },
    {
        id: 15,
        category: '과학',
        question: '원자의 핵을 구성하는 입자는?',
        options: ['양성자와 중성자', '전자와 양성자', '쿼크와 글루온', '중성미자와 광자'],
        answer: 0,
        explanation: '원자핵은 양성자와 중성자로 구성되며, 이를 핵자라고 합니다.'
    },
    {
        id: 16,
        category: '과학',
        question: '뉴턴의 운동 제2법칙은 무엇인가?',
        options: ['F = ma', 'E = mc²', 'PV = nRT', 'a = v/t'],
        answer: 0,
        explanation: '뉴턴의 제2법칙은 힘(F)은 질량(m)과 가속도(a)의 곱과 같습니다.'
    },
    {
        id: 17,
        category: '과학',
        question: '인체에서 가장 큰 장기는?',
        options: ['피부', '간', '폐', '장'],
        answer: 0,
        explanation: '성인의 피부는 약 1.6~1.9m²로 표면적이 가장 큰 기관입니다.'
    },
    {
        id: 18,
        category: '과학',
        question: '절대영도는 섭씨 몇 도인가?',
        options: ['-273.15°C', '-100°C', '-459°C', '0°C'],
        answer: 0,
        explanation: '절대영도는 분자의 운동이 완전히 멈추는 온도로, -273.15°C입니다.'
    },
    {
        id: 19,
        category: '과학',
        question: '소리는 어떤 매질에서 가장 빠르게 전파되는가?',
        options: ['고체', '액체', '기체', '진공'],
        answer: 0,
        explanation: '소리는 분자가 밀집한 고체에서 가장 빠르게 전파됩니다.'
    },
    {
        id: 20,
        category: '과학',
        question: '태양과 비슷한 질량의 별이 적색거성 단계를 지난 뒤 남기는 천체는?',
        options: ['백색왜성', '블랙홀', '중성자별', '혜성'],
        answer: 0,
        explanation: '태양과 비슷한 질량의 별은 적색거성 단계를 거친 뒤 바깥층을 방출하고 백색왜성을 남깁니다.'
    },
    {
        id: 21,
        category: '지리',
        question: '일반적인 교과서 기준으로 세계에서 가장 긴 강은?',
        options: ['나일강', '아마존강', '양쯔강', '미시시피강'],
        answer: 0,
        explanation: '길이 측정 기준에 따라 논쟁이 있지만, 일반적인 교과서 기준 정답은 나일강입니다.'
    },
    {
        id: 22,
        category: '지리',
        question: '세계에서 가장 높은 산은?',
        options: ['에베레스트산', 'K2', '킬리만자로', '몽블랑'],
        answer: 0,
        explanation: '에베레스트산은 해발고도 기준 세계에서 가장 높은 산입니다.'
    },
    {
        id: 23,
        category: '지리',
        question: '브라질의 수도는 어디인가?',
        options: ['브라질리아', '상파울루', '리우데자네이루', '살바도르'],
        answer: 0,
        explanation: '브라질의 수도는 1960년에 건설된 브라질리아입니다.'
    },
    {
        id: 24,
        category: '지리',
        question: '세계에서 가장 큰 대륙은?',
        options: ['아시아', '아프리카', '북아메리카', '유럽'],
        answer: 0,
        explanation: '아시아는 약 4,450만 km²로 세계에서 가장 큰 대륙입니다.'
    },
    {
        id: 25,
        category: '지리',
        question: '일본의 수도는?',
        options: ['도쿄', '오사카', '교토', '나고야'],
        answer: 0,
        explanation: '도쿄는 일본의 수도입니다.'
    },
    {
        id: 26,
        category: '지리',
        question: '세계에서 가장 큰 바다는?',
        options: ['태평양', '대서양', '인도양', '북극해'],
        answer: 0,
        explanation: '태평양은 약 1억 6,500만 km²로 세계에서 가장 큰 바다입니다.'
    },
    {
        id: 27,
        category: '지리',
        question: '그린란드는 어느 나라 영토인가?',
        options: ['덴마크', '캐나다', '노르웨이', '아이슬란드'],
        answer: 0,
        explanation: '그린란드는 덴마크 왕국 구성국으로, 자치령 지위를 가지고 있습니다.'
    },
    {
        id: 28,
        category: '지리',
        question: '적도가 지나는 대륙이 아닌 것은?',
        options: ['유럽', '아프리카', '남아메리카', '아시아'],
        answer: 0,
        explanation: '적도는 유럽을 통과하지 않으며, 아프리카, 아시아, 남아메리카를 통과합니다.'
    },
    {
        id: 29,
        category: '지리',
        question: '호주의 수도는?',
        options: ['캔버라', '시드니', '멜버른', '브리즈번'],
        answer: 0,
        explanation: '캔버라는 1913년부터 호주의 수도로, 시드니와 멜버른 사이에 위치합니다.'
    },
    {
        id: 30,
        category: '지리',
        question: '사하라 사막은 어느 대륙에 있는가?',
        options: ['아프리카', '아시아', '호주', '남아메리카'],
        answer: 0,
        explanation: '사하라 사막은 북아프리카에 있는 세계 최대 규모의 열대 사막입니다.'
    },
    {
        id: 31,
        category: '일반상식',
        question: 'ISO 9001은 무엇에 관한 국제 표준인가?',
        options: ['품질경영', '환경경영', '정보보호', '직업안전'],
        answer: 0,
        explanation: 'ISO 9001은 품질경영 시스템에 관한 국제 표준입니다.'
    },
    {
        id: 32,
        category: '일반상식',
        question: '올림픽기의 5개 고리는 무엇을 상징하는가?',
        options: ['대륙', '원소', '경기 종류', '메달'],
        answer: 0,
        explanation: '올림픽의 5개 고리는 참가한 5개 대륙을 상징하는 것으로 널리 설명됩니다.'
    },
    {
        id: 33,
        category: '일반상식',
        question: 'UN의 본부는 어디에 있는가?',
        options: ['뉴욕', '제네바', '파리', '런던'],
        answer: 0,
        explanation: 'UN 본부는 미국 뉴욕에 있으며, 제네바 등에도 주요 사무소가 있습니다.'
    },
    {
        id: 34,
        category: '일반상식',
        question: '미세먼지 PM2.5에서 2.5는 무엇을 의미하는가?',
        options: ['입자 지름 (μm)', '농도 (μg/m³)', '질량 (mg)', '속도 (m/s)'],
        answer: 0,
        explanation: 'PM2.5는 지름이 2.5μm 이하인 미세먼지를 의미합니다.'
    },
    {
        id: 35,
        category: '일반상식',
        question: '모국어 화자 수 기준 세계에서 가장 많이 사용되는 언어는?',
        options: ['중국어', '영어', '스페인어', '힌디어'],
        answer: 0,
        explanation: '모국어 화자 수 기준으로는 중국어가 가장 많습니다.'
    },
    {
        id: 36,
        category: '일반상식',
        question: '비트코인의 기반 기술은?',
        options: ['블록체인', '인공지능', '양자컴퓨팅', 'IoT'],
        answer: 0,
        explanation: '비트코인은 분산 원장 기술인 블록체인을 기반으로 한 암호화폐입니다.'
    },
    {
        id: 37,
        category: '일반상식',
        question: '2026년 기준 대한민국 국보 제1호는?',
        options: ['숭례문', '불국사 석가탑', '정악전', '동궁과 월지'],
        answer: 0,
        explanation: '대한민국 국보 제1호는 숭례문입니다.'
    },
    {
        id: 38,
        category: '일반상식',
        question: 'UNESCO는 무엇의 약자인가?',
        options: ['유엔 교육과학문화기구', '국제연합 안전보장이사회', '세계보건기구', '국제원자력기구'],
        answer: 0,
        explanation: 'UNESCO는 유엔 교육과학문화기구를 뜻합니다.'
    },
    {
        id: 39,
        category: '일반상식',
        question: "인터넷 도메인에서 'kr'은 무엇을 나타내는가?",
        options: ['대한민국', '한국어', '한국 웹', '아시아'],
        answer: 0,
        explanation: "'kr'은 ISO 3166-1 alpha-2 코드로서 대한민국을 나타내는 국가 도메인입니다."
    },
    {
        id: 40,
        category: '일반상식',
        question: 'FIFA 월드컵은 몇 년마다 개최되는가?',
        options: ['4년', '2년', '3년', '5년'],
        answer: 0,
        explanation: 'FIFA 월드컵은 1930년 첫 대회 이후 4년마다 개최되고 있습니다.'
    }
];
