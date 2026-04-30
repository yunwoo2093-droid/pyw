export const categories = [
  { id: 'korean-history', name: '한국사', icon: '🏛️' },
  { id: 'science', name: '과학', icon: '🔬' },
  { id: 'geography', name: '지리', icon: '🌍' },
  { id: 'general', name: '일반상식', icon: '💡' }
];

export const questions = [
  // 한국사 (10문항)
  { id: 1, category: 'korean-history', question: '고려를 건국한 왕은?', options: ['왕건', '이성계', '궁예', '견훤'], answer: 0, explanation: '후고구려의 왕건이 918년에 고려를 건국했습니다.' },
  { id: 2, category: 'korean-history', question: '한반도에 처음 철기문명이 시작된 시기는?', options: ['기원전 4세기경', '기원전 1세기경', '기원후 1세기경', '기원후 4세기경'], answer: 0, explanation: '기원전 4세기경 청동기 시대에서 철기 시대로 전환되기 시작했습니다.' },
  { id: 3, category: 'korean-history', question: '임진왜란의 난이 일어난 해는?', options: ['1592년', '1596년', '1600년', '1636년'], answer: 0, explanation: '임진왜란은 1592년(선조 25년)에 시작되어 1598년까지 이어졌습니다.' },
  { id: 4, category: 'korean-history', question: '조선의 마지막 왕은?', options: ['순종', '정조', '고종', '영조'], answer: 0, explanation: '순종(재위 1907~1910)은 조선의 마지막 왕이며, 대한제국의 두 번째 황제이기도 합니다.' },
  { id: 5, category: 'korean-history', question: '삼국통일을 이룬 왕은?', options: ['문무왕', '태조 왕건', '경순왕', '무열왕'], answer: 0, explanation: '신라 문무왕(재위 661~681)이 676년 삼국을 통일했습니다.' },
  { id: 6, category: 'korean-history', question: '한글을 창제한 왕은?', options: ['세종대왕', '태조', '영의정', '정조'], answer: 0, explanation: '세종대왕은 1446년에 훈민정음을 창제하여 반포했습니다.' },
  { id: 7, category: 'korean-history', question: '4.19 혁명이 일어난 해는?', options: ['1960년', '1952년', '1972년', '1980년'], answer: 0, explanation: '4.19 혁명은 1960년 4월 19일, 이승만의 부정선거에 항의하여 일어났습니다.' },
  { id: 8, category: 'korean-history', question: '고조선의 수도로 전해지는 곳은?', options: ['왕검성', '위례성', '금성', '사비성'], answer: 0, explanation: '고조선의 수도는 사료에서 왕검성으로 전해집니다.' },
  { id: 9, category: 'korean-history', question: '조선의 창업주는?', options: ['이성계', '왕건', '궁예', '견훤'], answer: 0, explanation: '이성계는 1392년 조선을 건국하여 태조가 되었습니다.' },
  { id: 10, category: 'korean-history', question: '을지문덕이 활약한 전쟁 상대는?', options: ['당나라', '일본', '수나라', '몽골'], answer: 2, explanation: '을지문덕은 고구려-수 전쟁에서 수나라 군대를 상대로 살수대첩을 이끌었습니다.' },

  // 과학 (10문항)
  { id: 11, category: 'science', question: '물에 비중보다 작은 물체가 뜨려면?', options: ['밀도가 물보다 커야 한다', '밀도가 물보다 작아야 한다', '질량이 0이어야 한다', '부피가 0이어야 한다'], answer: 1, explanation: '아르키메데스의 원리에 따라 물보다 밀도가 작은 물체는 위로 밀려 올라갑니다.' },
  { id: 12, category: 'science', question: '태양계에서 가장 큰 행성은?', options: ['토성', '목성', '해왕성', '천왕성'], answer: 1, explanation: '목성의 질량은 태양계 모든 행성 질량의 합보다 큽니다.' },
  { id: 13, category: 'science', question: 'DNA의 이중나선 구조를 발견한 과학자는?', options: ['왓슨과 크릭', '아인슈타인', '멘델', '다윈'], answer: 0, explanation: '왓슨과 크릭은 1953년에 DNA의 이중나선 구조를 규명했습니다.' },
  { id: 14, category: 'science', question: '빛의 속도는 초당 약?', options: ['3천만 m', '3억 m', '30만 km', '3천만 km'], answer: 1, explanation: '빛의 속도는 약 299,792,458 m/s로, 약 3억 m/s입니다.' },
  { id: 15, category: 'science', question: '원자의 핵을 구성하는 입자는?', options: ['전자와 양성자', '양성자와 중성자', '전자와 중성자', '쿼크와 글루온'], answer: 1, explanation: '원자핵은 양성자와 중성자로 구성되어 있으며, 이들을 핵자라고 합니다.' },
  { id: 16, category: 'science', question: '식물이 빛에서 에너지를 얻는 과정은?', options: ['호흡', '광합성', '증산', '발효'], answer: 1, explanation: '광합성 과정에서 식물은 빛 에너지를 사용하여 이산화탄소와 물을 포도당으로 변환합니다.' },
  { id: 17, category: 'science', question: '절대영도는 섭씨 약?', options: ['-273°C', '-100°C', '-459°C', '0°C'], answer: 0, explanation: '절대영도는 분자의 열운동이 완전히 멈추는 온도로, -273.15°C입니다.' },
  { id: 18, category: 'science', question: '인체에서 가장 큰 장기는?', options: ['심장', '폐', '피부', '간'], answer: 2, explanation: '피부는 성인 기준 표면적이 가장 큰 기관입니다.' },
  { id: 19, category: 'science', question: '태양의 주요 구성 원소는?', options: ['산소', '탄소', '수소', '철'], answer: 2, explanation: '태양의 질량 기준 약 73%가 수소, 25%가 헬륨입니다.' },
  { id: 20, category: 'science', question: '진동수의 단위는?', options: ['헤르츠', '와트', '볼트', '암페어'], answer: 0, explanation: '헤르츠(Hz)는 1초당 진동 횟수를 나타내는 단위입니다.' },

  // 지리 (10문항)
  { id: 21, category: 'geography', question: '일반적인 교과서 기준으로 세계에서 가장 긴 강은?', options: ['아마존강', '나일강', '양쯔강', '미시시피강'], answer: 1, explanation: '길이 측정 기준에 따라 논쟁이 있지만, 일반적인 교과서 기준 정답은 나일강입니다.' },
  { id: 22, category: 'geography', question: '세계에서 가장 높은 산은?', options: ['K2', '에베레스트산', '킬리만자로', '몽블랑'], answer: 1, explanation: '에베레스트산의 해발고도는 8,848.86m입니다.' },
  { id: 23, category: 'geography', question: '대한민국의 면적은?', options: ['약 10만 km²', '약 15만 km²', '약 20만 km²', '약 100만 km²'], answer: 0, explanation: '대한민국의 총 면적은 약 100,210 km²입니다.' },
  { id: 24, category: 'geography', question: '세계에서 가장 큰 대륙은?', options: ['아프리카', '북아메리카', '유럽', '아시아'], answer: 3, explanation: '아시아는 약 4,450만 km²로 세계에서 가장 큰 대륙입니다.' },
  { id: 25, category: 'geography', question: '적도가 지나는 대륙은 몇 개인가?', options: ['1개', '2개', '3개', '4개'], answer: 2, explanation: '적도는 아프리카, 아시아(인도네시아), 남아메리카 3개 대륙을 지나갑니다.' },
  { id: 26, category: 'geography', question: '세계에서 가장 큰 바다는?', options: ['인도양', '대서양', '북태평양', '남극해'], answer: 2, explanation: '태평양은 약 1억 6,500만 km²로 세계에서 가장 넓은 바다입니다.' },
  { id: 27, category: 'geography', question: '호주의 수도는?', options: ['시드니', '멜버른', '캔버라', '브리즈번'], answer: 2, explanation: '캔버라는 1913년부터 호주의 수도로 지정되었습니다.' },
  { id: 28, category: 'geography', question: '면적 기준 세계에서 가장 큰 사막은?', options: ['사하라사막', '고비사막', '남극대륙', '아타카마사막'], answer: 2, explanation: '사막은 강수량 기준으로 정의하므로, 면적 기준 세계 최대 사막은 남극대륙입니다.' },
  { id: 29, category: 'geography', question: '일본의 가장 큰 섬은?', options: ['혼슈', '큐슈', '시코쿠', '홋카이도'], answer: 0, explanation: '혼슈는 일본 면적의 약 60%를 차지하는 가장 큰 섬입니다.' },
  { id: 30, category: 'geography', question: '활화산 수가 가장 많은 나라로 알려진 곳은?', options: ['미국', '일본', '인도네시아', '아이슬란드'], answer: 2, explanation: '인도네시아는 활화산 수가 가장 많은 나라로 널리 알려져 있습니다.' },

  // 일반상식 (10문항)
  { id: 31, category: 'general', question: '피아노 건반의 검은 건반은 몇 개인가?', options: ['10개', '12개', '15개', '20개'], answer: 1, explanation: '피아노에는 88개의 건반이 있고, 이 중 36개가 검은 건반입니다.' },
  { id: 32, category: 'general', question: '노벨 평화상은 어느 나라 수도에서 수여하는가?', options: ['스톡홀름', '오슬로', '코펜하겐', '헬싱키'], answer: 1, explanation: '노벨 평화상은 오슬로 시청에서 수여되며, 나머지상은 스톡홀름에서 수여됩니다.' },
  { id: 33, category: 'general', question: 'FIFA 월드컵의 최다 우승 국가는?', options: ['독일', '아르헨티나', '브라질', '이탈리아'], answer: 2, explanation: '브라질은 1958, 1962, 1970, 1994, 2002년으로 총 5회 우승했습니다.' },
  { id: 34, category: 'general', question: '지구의 자전 주기는?', options: ['약 12시간', '약 24시간', '약 36시간', '약 48시간'], answer: 1, explanation: '지구는 약 23시간 56분에 한 바퀴 자전합니다.' },
  { id: 35, category: 'general', question: '올림픽기의 5개 고리는 무엇을 상징하는가?', options: ['5개 대륙', '5대양', '5종 경기', '5개 메달'], answer: 0, explanation: '올림픽의 5개 고리는 참가한 5개 대륙을 상징하는 것으로 널리 설명됩니다.' },
  { id: 36, category: 'general', question: '모국어 화자 수 기준 세계에서 가장 많이 사용되는 언어는?', options: ['영어', '중국어', '스페인어', '힌디어'], answer: 1, explanation: '모국어 화자 수 기준으로는 중국어(만다린)가 가장 많습니다.' },
  { id: 37, category: 'general', question: '미세먼지 PM2.5의 입자 지름은?', options: ['2.5μm 이하', '10μm 이하', '25μm 이하', '100μm 이하'], answer: 0, explanation: 'PM2.5는 지름이 2.5마이크로미터 이하인 미세먼지를 말합니다.' },
  { id: 38, category: 'general', question: '세계 최초의 인터넷 브라우저는?', options: ['Netscape', 'WorldWideWeb', 'Internet Explorer', 'Mozilla'], answer: 1, explanation: '1990년 팀 버너스리가 개발한 WorldWideWeb이 최초의 브라우저입니다.' },
  { id: 39, category: 'general', question: 'ISO 9001은 무엇에 관한 국제표준인가?', options: ['환경경영', '품질경영', '정보보안', '식품안전'], answer: 1, explanation: 'ISO 9001은 국제표준화기구(ISO)가정한 품질경영시스템의 국제표준입니다.' },
  { id: 40, category: 'general', question: '현대 한글의 자음자는 몇 개인가?', options: ['14개', '19개', '21개', '24개'], answer: 1, explanation: '현대 한글의 자음자는 기본 자음과 쌍자음을 포함해 19개입니다.' }
];

export function getQuestionsByCategory(categoryId) {
  return questions.filter(q => q.category === categoryId);
}

export function getQuestionById(id) {
  return questions.find(q => q.id === id);
}
