/* =========================================================
   MBTI MATCH
   Compatibility Calculator
   Multilingual Version
========================================================= */


/* =========================================================
   MBTI DATA
   Internal data remains Korean for scoring stability.
========================================================= */

const mbtiData = {

  ISTJ: {
    type: "ISTJ",
    axes: { EI: "I", SN: "S", TF: "T", JP: "J" },
    traits: [
      "맡은 일을 책임감 있게 끝까지 해내는 편이다.",
      "사실과 구체적인 정보를 중요하게 보는 편이다.",
      "계획과 질서를 선호하는 편이다.",
      "논리적이고 현실적인 해결책을 찾는 편이다.",
      "안정적이고 검증된 방식을 신뢰하는 편이다."
    ],
    tags: ["실행", "현실", "구조", "논리"]
  },

  ISFJ: {
    type: "ISFJ",
    axes: { EI: "I", SN: "S", TF: "F", JP: "J" },
    traits: [
      "주변 사람의 필요를 세심하게 살피는 편이다.",
      "맡은 일을 꼼꼼하고 성실하게 처리하는 편이다.",
      "구체적인 사실과 세부사항을 중요하게 보는 편이다.",
      "안정적이고 체계적인 환경을 선호하는 편이다.",
      "가까운 사람에게 꾸준하고 충실한 편이다."
    ],
    tags: ["관계", "배려", "현실", "구조"]
  },

  INFJ: {
    type: "INFJ",
    axes: { EI: "I", SN: "N", TF: "F", JP: "J" },
    traits: [
      "사람과 상황의 의미와 연결을 깊이 생각하는 편이다.",
      "다른 사람의 감정과 동기를 이해하려는 편이다.",
      "자신의 가치관과 의미를 중요하게 여기는 편이다.",
      "미래에 대한 방향과 가능성을 생각하는 편이다.",
      "자신이 중요하다고 생각하는 목표를 꾸준히 추구하는 편이다."
    ],
    tags: ["관계", "배려", "아이디어", "구조"]
  },

  INTJ: {
    type: "INTJ",
    axes: { EI: "I", SN: "N", TF: "T", JP: "J" },
    traits: [
      "장기적인 방향과 가능성을 생각하는 편이다.",
      "복잡한 문제의 구조와 패턴을 파악하려는 편이다.",
      "독립적으로 생각하고 판단하는 편이다.",
      "목표를 이루기 위한 체계적인 방법을 찾는 편이다.",
      "더 나은 방법과 높은 수준의 결과를 추구하는 편이다."
    ],
    tags: ["실행", "아이디어", "논리", "구조"]
  },

  ISTP: {
    type: "ISTP",
    axes: { EI: "I", SN: "S", TF: "T", JP: "P" },
    traits: [
      "문제를 논리적으로 분석하고 해결책을 찾는 편이다.",
      "직접 경험하면서 작동 원리를 파악하는 편이다.",
      "현실적인 문제에 실용적으로 대응하는 편이다.",
      "상황에 따라 유연하게 행동하는 편이다.",
      "새로운 경험이나 다양한 활동에 열려 있는 편이다."
    ],
    tags: ["실행", "현실", "논리", "유연성"]
  },

  ISFP: {
    type: "ISFP",
    axes: { EI: "I", SN: "S", TF: "F", JP: "P" },
    traits: [
      "자신의 가치와 감정을 중요하게 여기는 편이다.",
      "주변 사람에게 조용하고 따뜻하게 배려하는 편이다.",
      "현재의 경험을 세심하게 관찰하는 편이다.",
      "상황에 따라 유연하게 움직이는 편이다.",
      "자신의 방식과 개성을 자연스럽게 표현하는 편이다."
    ],
    tags: ["관계", "배려", "현실", "유연성"]
  },

  INFP: {
    type: "INFP",
    axes: { EI: "I", SN: "N", TF: "F", JP: "P" },
    traits: [
      "자신의 가치관과 의미를 중요하게 여기는 편이다.",
      "다른 사람의 가능성과 감정을 이해하려는 편이다.",
      "새로운 아이디어와 가능성을 탐색하는 편이다.",
      "창의적으로 생각하고 표현하는 것을 좋아하는 편이다.",
      "자신에게 의미 있다고 느끼는 일에 깊이 몰입하는 편이다."
    ],
    tags: ["관계", "배려", "아이디어"]
  },

  INTP: {
    type: "INTP",
    axes: { EI: "I", SN: "N", TF: "T", JP: "P" },
    traits: [
      "아이디어와 개념을 논리적으로 분석하는 편이다.",
      "문제의 원리와 구조를 깊이 파고드는 편이다.",
      "기존 방식에 의문을 가지고 다른 가능성을 탐색하는 편이다.",
      "독립적으로 생각하는 것을 선호하는 편이다.",
      "복잡한 문제를 이해하는 과정 자체를 즐기는 편이다."
    ],
    tags: ["아이디어", "논리", "유연성"]
  },

  ESTP: {
    type: "ESTP",
    axes: { EI: "E", SN: "S", TF: "T", JP: "P" },
    traits: [
      "눈앞의 상황을 빠르게 파악하고 행동하는 편이다.",
      "직접 경험하고 움직이는 것을 선호한다.",
      "현실적인 문제를 실용적으로 해결하는 편이다.",
      "예상치 못한 상황에도 유연하게 대응하는 편이다.",
      "새로운 경험과 자극을 즐기는 편이다."
    ],
    tags: ["실행", "현실", "논리", "유연성"]
  },

  ESFP: {
    type: "ESFP",
    axes: { EI: "E", SN: "S", TF: "F", JP: "P" },
    traits: [
      "사람들과 함께하는 경험을 즐기는 편이다.",
      "현재 순간을 생생하게 경험하는 편이다.",
      "주변 사람의 분위기와 필요를 빠르게 알아차리는 편이다.",
      "직접 경험하면서 배우는 것을 선호한다.",
      "새로운 활동과 즐거운 경험에 적극적으로 참여하는 편이다."
    ],
    tags: ["관계", "실행", "현실", "유연성"]
  },

  ENFP: {
    type: "ENFP",
    axes: { EI: "E", SN: "N", TF: "F", JP: "P" },
    traits: [
      "새로운 가능성을 탐색하는 편이다.",
      "아이디어를 연결하고 확장하는 것을 좋아하는 편이다.",
      "사람과의 관계에서 따뜻한 교류를 중요하게 여기는 편이다.",
      "정해진 방식보다 유연하게 상황에 대응하는 편이다.",
      "새로운 경험과 변화에 열려 있는 편이다."
    ],
    tags: ["관계", "배려", "아이디어", "유연성"]
  },

  ENTP: {
    type: "ENTP",
    axes: { EI: "E", SN: "N", TF: "T", JP: "P" },
    traits: [
      "새로운 문제에 대한 여러 가능성을 떠올리는 편이다.",
      "아이디어를 논리적으로 분석하고 발전시키는 것을 즐기는 편이다.",
      "기존 방식에 의문을 제기하는 편이다.",
      "새로운 도전과 변화를 선호하는 편이다.",
      "다양한 관심사를 자유롭게 탐색하는 편이다."
    ],
    tags: ["실행", "아이디어", "논리", "유연성"]
  },

  ESTJ: {
    type: "ESTJ",
    axes: { EI: "E", SN: "S", TF: "T", JP: "J" },
    traits: [
      "목표를 정하고 적극적으로 실행하는 편이다.",
      "사람과 일을 체계적으로 조직하는 편이다.",
      "현실적인 결과와 효율성을 중요하게 보는 편이다.",
      "명확한 기준과 절차를 선호한다.",
      "맡은 일을 책임지고 추진하려는 편이다."
    ],
    tags: ["실행", "현실", "논리", "구조"]
  },

  ESFJ: {
    type: "ESFJ",
    axes: { EI: "E", SN: "S", TF: "F", JP: "J" },
    traits: [
      "주변 사람들과 조화로운 관계를 중요하게 여기는 편이다.",
      "다른 사람의 필요를 세심하게 살피는 편이다.",
      "함께 협력해서 일을 완성하는 것을 선호한다.",
      "약속과 책임을 중요하게 여긴다.",
      "주변 사람에게 실질적으로 도움을 주려는 편이다."
    ],
    tags: ["관계", "배려", "실행", "구조"]
  },

  ENFJ: {
    type: "ENFJ",
    axes: { EI: "E", SN: "N", TF: "F", JP: "J" },
    traits: [
      "다른 사람의 감정과 필요를 빠르게 알아차리는 편이다.",
      "사람의 가능성을 발견하고 돕는 것을 좋아한다.",
      "사람들과 함께 목표를 이루는 것을 선호한다.",
      "관계의 조화와 협력을 중요하게 여긴다.",
      "자신이 중요하게 생각하는 방향으로 사람들을 이끄는 편이다."
    ],
    tags: ["관계", "배려", "아이디어", "구조"]
  },

  ENTJ: {
    type: "ENTJ",
    axes: { EI: "E", SN: "N", TF: "T", JP: "J" },
    traits: [
      "목표를 정하고 적극적으로 추진하는 편이다.",
      "장기적인 방향과 전략을 생각하는 편이다.",
      "비효율적인 방식을 발견하면 개선하려는 편이다.",
      "논리와 효율성을 중요하게 생각한다.",
      "목표를 위해 체계적으로 사람과 자원을 조직하는 편이다."
    ],
    tags: ["실행", "아이디어", "논리", "구조"]
  }

};


/* =========================================================
   GENERAL DATA
========================================================= */

const mbtiTypes = Object.keys(mbtiData);

const axisNames = {
  EI: ["E", "I"],
  SN: ["S", "N"],
  TF: ["T", "F"],
  JP: ["J", "P"]
};

const complementaryPairs = [
  ["아이디어", "현실"],
  ["논리", "배려"],
  ["구조", "유연성"],
  ["관계", "실행"]
];

const complementaryAnalysisKeys = {
  "아이디어|현실": "complementaryIdeasReality",
  "논리|배려": "complementaryLogicCare",
  "구조|유연성": "complementaryStructureFlexibility",
  "관계|실행": "complementaryRelationshipAction"
};

const sharedTagAnalysisKeys = {
  "관계": "sharedTagRelationship",
  "배려": "sharedTagCare",
  "아이디어": "sharedTagIdeas",
  "현실": "sharedTagPractical",
  "논리": "sharedTagLogic",
  "구조": "sharedTagStructure",
  "유연성": "sharedTagFlexibility",
  "실행": "sharedTagAction"
};

const sharedTagPriority = [
  "아이디어",
  "현실",
  "논리",
  "배려",
  "관계",
  "구조",
  "유연성",
  "실행"
];


/* =========================================================
   LANGUAGE SYSTEM
========================================================= */

const languageSelector = document.getElementById("language-selector");

const languageConfig = {
  ko: {
    locale: "ko-KR",
    dir: "ltr",
    scoreUnit: "점"
  },
  en: {
    locale: "en-US",
    dir: "ltr",
    scoreUnit: "pts"
  },
  ja: {
    locale: "ja-JP",
    dir: "ltr",
    scoreUnit: "点"
  }
};


/* =========================================================
   UI TRANSLATIONS
========================================================= */

const translations = {

  ko: {
    navCalculation: "궁합 계산 방법",
    navMbti: "MBTI란?",
    navTypes: "16가지 유형",
    navNotice: "알아둘 점",
    navLabel: "주요 정보",
    languageLabel: "언어 선택",

    heroTitle: "우리 둘은<br>어떻게 맞을까?",
    heroDescription: "두 사람의 MBTI를 바탕으로<br>서로의 성향과 관계에서 나타날 수 있는 차이를 살펴보세요.",
    myMbti: "내 MBTI",
    partnerMbti: "상대 MBTI",
    myPlaceholder: "내 MBTI 선택",
    partnerPlaceholder: "상대방 MBTI 선택",
    analyze: "궁합 알아보기",
    heroNote: "MBTI만으로 관계의 좋고 나쁨을 판단할 수는 없습니다.",

    aboutHeading: "궁합은 하나의 숫자로<br>결정되지 않습니다.",
    aboutDescription: "MBTI MATCH는 두 사람의 성향을 하나의 관점으로만 판단하지 않고, 여러 관계 요소를 나누어 살펴봅니다.",

    harmony: "성향 조화",
    coordination: "관계 조율",
    chemistry: "관계 케미",

    method1: "E/I, S/N, T/F, J/P 네 가지 선호 지표를 비교해 두 사람의 기본적인 성향 차이를 살펴봅니다.",
    method2: "소통 방식, 감정 표현, 생활 리듬, 의사결정에서 서로 어떤 차이를 보일 수 있는지 살펴봅니다.",
    method3: "비슷한 성향에서 생기는 공통점과 서로 다른 성향에서 만들어지는 보완 가능성을 함께 살펴봅니다.",

    preferencesEyebrow: "선호 지표",
    preferencesTitle: "MBTI 4가지 선호 차이",
    preferencesDescription: "각 선호는 사람을 단정하는 기준이 아니라, 관계에서 서로 다르게 나타날 수 있는 경향을 살펴보는 관점입니다.",
    preferenceEIName: "외향 ↔ 내향",
    preferenceEIDescription: "외향을 선호하는 사람은 대화하며 생각을 정리하고 에너지를 얻는 경향이 있을 수 있고, 내향을 선호하는 사람은 혼자 생각할 시간을 가진 뒤 이야기하는 편일 수 있습니다. 함께 대화하는 시간과 각자 쉬는 시간을 어떻게 두는지에 차이가 나타날 수 있습니다.",
    preferenceSNName: "감각 ↔ 직관",
    preferenceSNDescription: "감각을 선호하는 사람은 구체적인 사실과 현재의 경험을 중심으로 이야기하는 편일 수 있고, 직관을 선호하는 사람은 가능성이나 아이디어, 앞으로의 의미를 다루는 편일 수 있습니다. 같은 대화에서도 주목하는 정보가 다를 수 있습니다.",
    preferenceTFName: "사고 ↔ 감정",
    preferenceTFDescription: "사고를 선호하는 사람은 의사결정이나 갈등 상황에서 논리와 일관된 기준을 우선하는 경향이 있을 수 있습니다. 감정을 선호하는 사람은 사람에게 미치는 영향이나 관계의 맥락을 중요하게 고려할 수 있으며, 서로 중요하게 보는 기준이 다를 수 있습니다.",
    preferenceJPName: "판단 ↔ 인식",
    preferenceJPDescription: "판단을 선호하는 사람은 계획과 일정이 정해져 있을 때 편안함을 느끼는 편일 수 있고, 인식을 선호하는 사람은 상황에 맞춰 선택지를 열어두는 편일 수 있습니다. 생활 방식과 일정 관리에서 서로 다른 선호가 나타날 수 있습니다.",

    typesEyebrow: "16가지 MBTI 유형",
    typesTitle: "16가지 MBTI 유형",
    typesDescription: "유형을 펼쳐 각 유형의 성향을 살펴보세요. 아래 문장은 개인을 모두 설명하거나 규정하기보다, 나타날 수 있는 선호의 경향을 소개합니다.",

    relationshipEyebrow: "관계의 관점",
    relationshipTitle: "관계에서 나타날 수 있는 MBTI 차이",
    relationshipDescription: "선호의 차이는 관계를 단정하는 답이 아니라, 서로의 경험을 물어보고 이해하는 출발점이 될 수 있습니다.",
    relationshipConversationTitle: "대화 방식의 차이",
    relationshipConversationDescription: "한 사람은 대화를 이어가며 생각을 정리할 수 있고, 다른 사람은 혼자 생각한 뒤 이야기하는 편일 수 있습니다. 대화의 속도나 잠시 생각할 시간이 필요한 정도가 다를 수 있습니다.",
    relationshipEmotionTitle: "감정 표현의 차이",
    relationshipEmotionDescription: "감정을 말이나 표정으로 표현하는 방식과 빈도는 사람마다 다를 수 있습니다. 표현이 적다고 해서 감정이 적다고 단정하기보다, 서로 편안하게 느끼는 표현 방식을 알아갈 수 있습니다.",
    relationshipRhythmTitle: "생활 리듬의 차이",
    relationshipRhythmDescription: "미리 계획하고 일정을 관리하는 방식, 즉흥적인 선택을 편하게 느끼는 정도에 차이가 나타날 수 있습니다. 함께 정할 일과 각자 선택할 일을 나누는 방법을 찾아볼 수 있습니다.",
    relationshipDecisionTitle: "의사결정 방식의 차이",
    relationshipDecisionDescription: "한 사람은 논리나 일관된 기준을 우선할 수 있고, 다른 사람은 감정과 관계에 미치는 영향을 더 고려할 수 있습니다. 두 관점을 함께 놓고 결정하는 방식도 가능합니다.",
    relationshipCommonTitle: "비슷한 성향에서 오는 공통점",
    relationshipCommonDescription: "비슷한 선호를 공유하면 익숙한 대화 방식이나 생활 리듬을 편안하게 느끼고, 서로를 이해하기 쉬울 수 있습니다. 다만 같은 선호라도 개인의 경험과 필요는 다를 수 있습니다.",
    relationshipComplementTitle: "다른 성향에서 오는 보완 가능성",
    relationshipComplementDescription: "서로 다른 선호는 익숙하지 않은 관점이나 새로운 선택지를 제공할 수 있습니다. 차이가 자동으로 장점이 되는 것은 아니지만, 서로의 방식을 알아가며 보완점을 발견할 가능성이 있습니다.",

    reference: "참고 안내",
    aboutDisclaimer: "이 궁합 점수는 MBTI 성향을 바탕으로 두 사람의 관계 특성을 참고하기 위해 만든 MBTI MATCH 자체 지표입니다. MBTI만으로 실제 관계의 성공 여부나 두 사람의 궁합을 예측할 수는 없습니다.",

    back: "← 다시 선택하기",
    scoreBreakdown: "궁합 점수 구성",
    peopleTraits: "두 사람의 성향",
    analysis: "관계에서 살펴볼 부분",
    common: "자연스럽게 맞는 부분",
    difference: "서로 다른 성향",
    coordinationTitle: "함께 조율해볼 부분",

    resultDisclaimer: "이 결과는 MBTI 성향을 바탕으로 관계에서 나타날 수 있는 특징을 참고하기 위한 콘텐츠입니다. 실제 관계는 개인의 경험, 가치관, 환경 등에 따라 달라질 수 있습니다.",

    restart: "다시 테스트하기",

    footerDescription: "두 사람의 MBTI 성향을 이해하고<br>관계의 차이를 살펴보세요.",

    modalClose: "닫기",

    scoreHigh: "서로 자연스럽게 맞는 부분이 많고, 공통점과 보완점이 함께 나타나는 조합입니다.",
    scoreGood: "비슷한 부분과 다른 부분이 함께 나타나는 조합입니다. 서로의 차이를 이해하면 관계의 장점을 발견할 수 있습니다.",
    scoreMiddle: "서로 다른 성향이 비교적 뚜렷하게 나타나는 조합입니다. 차이를 이해하고 조율하는 과정이 중요할 수 있습니다.",
    scoreLow: "서로 다른 성향이 많이 나타나는 조합입니다. 차이를 관계의 특징으로 이해해보는 것이 도움이 될 수 있습니다.",

    commonEmpty: "공통 태그보다 서로 다른 성향이 더 뚜렷한 조합입니다.",
    commonPoint: "{tag}와 관련된 성향에서 공통점을 발견할 수 있습니다.",
    differenceEmpty: "주요 태그에서 공통된 성향이 많이 나타납니다.",
    differencePoint: "{tag}와 관련된 성향에서 서로 다른 강점이 나타날 수 있습니다.",
    coordinationPoint1: "서로의 선호 방식이 다를 때 상대방의 방식을 바로 틀렸다고 판단하지 않는 것이 중요합니다.",
    coordinationPoint2: "차이가 나타나는 영역에서는 두 사람이 편한 방식을 번갈아 사용하는 것도 하나의 방법입니다.",
    sharedAxisEI: "두 사람 모두 {preference} 선호가 있어, 대화와 에너지를 나누는 방식에서 익숙한 리듬을 만들 수 있습니다.",
    sharedAxisSN: "두 사람 모두 {preference}에 주목하는 경향이 있어, 상황을 바라보는 출발점이 비슷할 수 있습니다.",
    sharedAxisTF: "두 사람 모두 {preference} 관점을 중요하게 보는 경향이 있어, 결정을 논의할 때 공통의 기준을 찾기 쉬울 수 있습니다.",
    sharedAxisJP: "두 사람 모두 {preference} 방식을 선호하는 경향이 있어, 일정과 생활 리듬을 맞추는 데 공통점을 찾을 수 있습니다.",
    sharedTagRelationship: "두 사람 모두 관계와 교류를 중요하게 여기는 성향이 있어, 서로의 관심을 나누며 공감대를 만들 수 있습니다.",
    sharedTagCare: "두 사람 모두 배려를 중요하게 여기는 편이라, 상대가 필요로 하는 도움을 살피며 따뜻한 교류를 이어갈 수 있습니다.",
    sharedTagIdeas: "두 사람 모두 아이디어를 중요하게 생각하는 편이라, 새로운 주제를 나누며 가능성을 넓혀가는 과정에서 공감대를 만들 수 있습니다.",
    sharedTagPractical: "두 사람 모두 현실적인 정보를 살피는 편이라, 구체적인 경험이나 조건을 바탕으로 대화를 이어갈 수 있습니다.",
    sharedTagLogic: "두 사람 모두 논리적인 접근을 중요하게 여기는 편이라, 이유와 기준을 함께 정리하며 결정을 구체화할 수 있습니다.",
    sharedTagStructure: "두 사람 모두 구조와 계획을 선호하는 편이라, 목표와 일정을 함께 정리하는 데 익숙함을 느낄 수 있습니다.",
    sharedTagFlexibility: "두 사람 모두 유연한 대응을 선호하는 편이라, 상황에 맞춰 선택지를 조정하는 데 공통점을 찾을 수 있습니다.",
    sharedTagAction: "두 사람 모두 실행을 중시하는 편이라, 생각을 구체적인 다음 단계로 옮기는 과정에서 호흡을 맞출 수 있습니다.",
    sharedDifferentAxes: "네 가지 선호가 모두 같아 공통된 출발점이 많습니다. 다만 각자 편안한 표현 방식과 필요한 정도는 다를 수 있습니다.",
    differentAxisEI: "외향을 선호하는 쪽은 대화를 이어가며 생각을 정리할 수 있고, 내향을 선호하는 쪽은 혼자 생각을 정리한 뒤 나누는 편일 수 있습니다. 함께 이야기하는 시간과 각자 정리하는 시간을 모두 마련하면 두 방식이 자연스럽게 이어질 수 있습니다.",
    differentAxisSN: "감각을 선호하는 쪽은 구체적인 정보와 현실적인 조건을 먼저 살피고, 직관을 선호하는 쪽은 가능성이나 새로운 방향을 먼저 떠올릴 수 있습니다. 조건을 확인한 뒤 선택지를 넓혀보면 두 접근을 함께 활용할 수 있습니다.",
    differentAxisTF: "사고를 선호하는 쪽은 논리와 일관된 기준을 먼저 살피고, 감정을 선호하는 쪽은 사람과 관계에 미치는 영향을 더 고려할 수 있습니다. 결정을 논의할 때 기준과 관계의 영향을 함께 확인하면 서로의 관점을 반영할 수 있습니다.",
    differentAxisJP: "판단을 선호하는 쪽은 계획과 일정을 미리 정하는 편일 수 있고, 인식을 선호하는 쪽은 상황에 따라 선택지를 열어두는 편일 수 있습니다. 중요한 일정은 먼저 정하고 세부 사항은 조정할 여지를 두는 방식으로 두 선호를 함께 고려할 수 있습니다.",
    differentTagsInsight: "두 사람에게는 {tags}처럼 서로 다른 관심의 방향이 함께 나타납니다. 상황에 따라 한쪽의 접근이 다른 쪽의 관점을 넓혀줄 가능성이 있습니다.",
    noSharedAxes: "서로 다른 방식으로 상황을 바라보기 때문에 한쪽이 미처 생각하지 못한 관점을 발견할 기회가 될 수 있습니다.",
    complementaryIdeasReality: "아이디어와 현실적인 접근이 함께 있어, 새로운 생각을 실행 가능한 방향으로 구체화해볼 수 있습니다.",
    complementaryLogicCare: "논리와 배려가 함께 있어, 기준을 살피면서도 사람에게 미치는 영향을 함께 고려할 수 있습니다.",
    complementaryStructureFlexibility: "구조와 유연성이 함께 있어, 필요한 계획을 세우면서 상황에 맞게 조정할 여지를 만들 수 있습니다.",
    complementaryRelationshipAction: "관계와 실행이 함께 있어, 서로의 필요를 살피는 대화를 구체적인 행동으로 이어갈 수 있습니다.",
    coordinationShared: "네 가지 선호가 같더라도 각자 편안함을 느끼는 방식에는 차이가 있을 수 있습니다. 함께하는 시간이나 계획을 정할 때 두 사람의 필요를 확인해보세요.",
    coordinationAxisEI: "함께 이야기하는 시간과 각자 생각을 정리하는 시간을 모두 확보하는 방식을 시도해볼 수 있습니다.",
    coordinationAxisSN: "먼저 현실적인 조건을 확인한 뒤 가능한 선택지를 넓혀보는 식으로 두 접근을 연결해볼 수 있습니다.",
    coordinationAxisTF: "결정을 내릴 때 논리적인 기준과 관계에 미치는 영향을 함께 확인해보는 방식이 도움이 될 수 있습니다.",
    coordinationAxisJP: "중요한 일정은 미리 정하고, 세부적인 부분은 상황에 따라 조정할 수 있도록 여지를 두는 방식을 시도해볼 수 있습니다.",

    methodDetail1: "외향/내향, 감각/직관, 사고/감정, 판단/인식 선호를 각각 비교합니다. 이 점수는 네 가지 선호에서 두 사람이 얼마나 비슷하거나 다른지 살펴보는 참고 지표입니다.",
    methodDetail2: "대화 방식, 감정 표현, 생활 리듬, 의사결정에서 나타날 수 있는 차이를 함께 봅니다. 점수는 관계의 성공이나 실패를 의미하지 않습니다.",
    methodDetail3: "비슷한 선호에서 편안한 공통점이 생길 수 있고, 다른 선호에서는 서로에게 새로운 관점이나 보완 가능성이 나타날 수 있습니다.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>궁합 점수는<br>어떻게 계산하나요?</h2>\n      <p>MBTI MATCH의 궁합 점수는 두 사람의 MBTI 네 가지 선호 지표와 관계에서 참고할 수 있는 몇 가지 성향을 바탕으로 만든 자체적인 참고 지표입니다.</p>\n      <h3>01. 성향 조화 — 40점</h3>\n      <p>E/I, S/N, T/F, J/P 네 가지 선호 지표를 각각 비교합니다. 같은 선호와 다른 선호를 구분해 기본적인 성향 차이를 살펴봅니다.</p>\n      <h3>02. 관계 조율 — 30점</h3>\n      <p>소통 방식, 감정 표현, 생활 리듬, 의사결정 네 가지 영역을 살펴봅니다.</p>\n      <h3>03. 관계 케미 — 30점</h3>\n      <p>두 사람에게 공통적으로 나타나는 성향과 서로 다른 성향이 만들어낼 수 있는 보완 가능성을 함께 살펴봅니다.</p>\n      <p>점수는 두 사람의 성향을 살펴보기 위한 하나의 참고값이며 관계의 성공 여부를 의미하지 않습니다.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>MBTI란 무엇인가요?</h2>\n      <p>MBTI는 사람들이 정보를 받아들이고 판단하며 생활하는 방식에서 나타나는 선호를 이해하기 위한 성격 유형 도구입니다.</p>\n      <p>네 가지 선호 지표의 조합으로 16가지 유형을 구성합니다.</p>\n      <h3>E / I — 에너지 방향</h3>\n      <p>E와 I는 에너지를 사용하는 방식과 외부 세계와 상호작용하는 선호를 살펴봅니다.</p>\n      <h3>S / N — 정보 인식</h3>\n      <p>S와 N은 정보를 받아들이고 바라보는 방식의 선호를 살펴봅니다.</p>\n      <h3>T / F — 판단 기준</h3>\n      <p>T와 F는 결정을 내릴 때 고려하는 기준과 관점을 살펴봅니다.</p>\n      <h3>J / P — 생활 방식</h3>\n      <p>J와 P는 외부 환경에 대응하고 생활을 구성하는 방식의 선호를 살펴봅니다.</p>\n      <h3>MBTI를 관계에 사용할 때</h3>\n      <p>MBTI 유형은 사람을 완전히 설명하는 고정된 규칙이 아닙니다. 같은 유형 안에서도 사람마다 경험과 가치관이 다를 수 있습니다.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>MBTI 궁합에서<br>알아둘 점</h2>\n      <h3>차이가 반드시 나쁜 것은 아닙니다.</h3>\n      <p>서로 다른 성향은 관계에서 불편함을 만들 수도 있지만, 서로에게 없는 관점이나 강점을 보완하는 계기가 될 수도 있습니다.</p>\n      <h3>같다고 반드시 잘 맞는 것도 아닙니다.</h3>\n      <p>비슷한 성향은 서로를 이해하기 쉽게 만들 수 있지만 특정 상황에서는 비슷한 한계를 경험할 수도 있습니다.</p>\n      <h3>점수보다 중요한 것은 이해와 조율입니다.</h3>\n      <p>MBTI MATCH의 점수는 관계의 성공 여부를 판단하는 기준이 아닙니다.</p>\n      <h3>개인차가 존재합니다.</h3>\n      <p>같은 MBTI 유형이라도 성장 환경과 경험, 가치관과 관계 방식은 다를 수 있습니다.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>개인정보처리방침</h2>\n      <h3>1. 개인정보 수집</h3>\n      <p>MBTI MATCH는 서비스 이용 과정에서 불필요한 개인정보를 직접 수집하지 않는 것을 원칙으로 합니다.</p>\n      <h3>2. 개인정보 이용 목적</h3>\n      <p>서비스 기능을 제공하고 궁합 결과를 표시하기 위한 목적으로만 사용합니다.</p>\n      <h3>3. 쿠키 및 광고 서비스</h3>\n      <p>서비스 운영 과정에서 Google AdSense 등 광고 서비스를 이용할 수 있습니다. 광고 서비스 제공 과정에서 쿠키가 사용될 수 있습니다.</p>\n      <h3>4. 제3자 제공</h3>\n      <p>법령에 따른 경우를 제외하고 이용자의 개인정보를 임의로 제3자에게 판매하거나 제공하지 않습니다.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>이용약관</h2>\n      <h3>1. 서비스 목적</h3>\n      <p>MBTI MATCH는 두 사람의 MBTI 성향을 바탕으로 관계에서 나타날 수 있는 특징을 살펴볼 수 있도록 참고용 콘텐츠와 궁합 계산 기능을 제공합니다.</p>\n      <h3>2. 서비스 이용</h3>\n      <p>이용자는 본 서비스를 개인적인 참고 및 정보 확인의 목적으로 이용할 수 있습니다.</p>\n      <h3>3. 궁합 점수에 관한 안내</h3>\n      <p>궁합 점수는 서비스 자체 기준에 따라 계산되는 참고용 지표이며 실제 관계의 성공 여부를 보장하거나 예측하지 않습니다.</p>\n      <h3>4. 콘텐츠 저작권</h3>\n      <p>사이트의 디자인, 문구, 서비스 구성 및 자체 제작 콘텐츠는 별도의 표시가 없는 한 MBTI MATCH에 권리가 있습니다.</p>\n      <h3>5. 서비스 변경 및 중단</h3>\n      <p>서비스 운영상 필요한 경우 일부 기능이나 콘텐츠가 변경되거나 중단될 수 있습니다.</p>\n    ",
    tags: {
      관계: "관계",
      실행: "실행",
      현실: "현실",
      아이디어: "아이디어",
      논리: "논리",
      배려: "배려",
      구조: "구조",
      유연성: "유연성"
    }
  },

  en: {
    navCalculation: "How It Is Calculated",
    navMbti: "What Is MBTI?",
    navTypes: "16 Types",
    navNotice: "Things to Know",
    navLabel: "Main navigation",
    languageLabel: "Select language",

    heroTitle: "How well<br>do we match?",
    heroDescription: "Explore how your MBTI preferences may<br>shape similarities and differences in your relationship.",
    myMbti: "My MBTI",
    partnerMbti: "Partner's MBTI",
    myPlaceholder: "Select my MBTI",
    partnerPlaceholder: "Select partner MBTI",
    analyze: "Check Compatibility",
    heroNote: "MBTI alone cannot determine whether a relationship is good or bad.",

    aboutHeading: "Compatibility<br>is more than one number.",
    aboutDescription: "MBTI MATCH looks at several relationship factors instead of judging two people from one perspective alone.",

    harmony: "Preference Harmony",
    coordination: "Relationship Coordination",
    chemistry: "Relationship Chemistry",

    method1: "We compare the four preference indicators — E/I, S/N, T/F, and J/P — to explore basic differences.",
    method2: "We look at possible differences in communication, emotional expression, daily rhythm, and decision-making.",
    method3: "We consider both similarities and the possibility of complementing each other through different preferences.",

    reference: "Reference",
    aboutDisclaimer: "This compatibility score is an MBTI MATCH reference indicator created to explore relationship characteristics. MBTI alone cannot predict relationship success or compatibility.",

    back: "← Choose Again",
    scoreBreakdown: "Compatibility Score",
    peopleTraits: "Your Preferences",
    analysis: "What to Explore",
    common: "Natural Common Ground",
    difference: "Different Preferences",
    coordinationTitle: "Things to Coordinate",

    resultDisclaimer: "This result is reference content based on MBTI preferences. Actual relationships can differ depending on personal experiences, values, and circumstances.",

    restart: "Take the Test Again",

    footerDescription: "Understand each other's MBTI preferences<br>and explore your differences.",

    modalClose: "Close",

    scoreHigh: "There are many areas where your preferences naturally align, along with both similarities and complementary strengths.",
    scoreGood: "There are both similarities and differences. Understanding those differences may help you discover strengths in the relationship.",
    scoreMiddle: "Your different preferences are relatively noticeable. Understanding and coordinating those differences may be important.",
    scoreLow: "Many preferences differ between you. It may help to view those differences as characteristics of the relationship.",

    commonEmpty: "Different preferences are more noticeable than shared tags.",
    commonPoint: "You may find common ground in preferences related to {tag}.",
    differenceEmpty: "Many of the main tags are shared.",
    differencePoint: "Different strengths may appear in preferences related to {tag}.",
    coordinationPoint1: "When your preferred approaches differ, it is important not to immediately treat the other person's approach as wrong.",
    coordinationPoint2: "In areas where differences appear, taking turns using each person's preferred approach can be one option.",
    preferencesEyebrow: "preferred indicator",
    preferencesTitle: "MBTI 4 Preference Differences",
    preferencesDescription: "Each preference is not a standard for determining a person, but rather a perspective that examines tendencies that may appear differently in a relationship.",
    preferenceEIName: "Extroversion ↔ Introversion",
    preferenceEIDescription: "People who prefer extroversion may tend to organize their thoughts and gain energy by talking, while people who prefer introversion may tend to spend time alone to think before talking. Differences can appear in how much time you spend talking together and how you each set aside time to take breaks.",
    preferenceSNName: "Sensing ↔ Intuition",
    preferenceSNDescription: "People who prefer sensation may tend to focus on concrete facts and current experiences, while people who prefer intuition may tend to talk about possibilities, ideas, and future meaning. Even in the same conversation, the information we pay attention to may differ.",
    preferenceTFName: "Thinking ↔ Feeling",
    preferenceTFDescription: "People who prefer to think may tend to prioritize logic and consistent standards when making decisions or in conflict situations. People who prefer emotions may consider the impact on people or the context of relationships as important, and the standards for what they consider important may differ.",
    preferenceJPName: "Judgment ↔ Perception",
    preferenceJPDescription: "People who prefer judgment may be comfortable with plans and schedules, while people who prefer awareness may be more likely to keep their options open depending on the situation. Different preferences may arise in lifestyle and scheduling.",
    typesEyebrow: "16 MBTI Types",
    typesTitle: "16 MBTI Types",
    typesDescription: "Expand the types and look at the tendencies of each type. Rather than fully describing or defining an individual, the sentences below introduce trends in preferences that may emerge.",
    relationshipEyebrow: "relationship perspective",
    relationshipTitle: "MBTI differences that may appear in relationships",
    relationshipDescription: "Differences in preferences are not the answer that determines a relationship, but can be a starting point for asking and understanding each other's experiences.",
    relationshipConversationTitle: "Differences in conversation style",
    relationshipConversationDescription: "One person may be able to organize their thoughts by continuing the conversation, while the other person may prefer to think alone and then talk. The pace of conversation or the need for a few moments to think may vary.",
    relationshipEmotionTitle: "Differences in emotional expression",
    relationshipEmotionDescription: "The way and frequency with which emotions are expressed through words or facial expressions may vary from person to person. Rather than assuming that just because you express less, you have less emotion, you can find out which way of expression you both feel comfortable with.",
    relationshipRhythmTitle: "Differences in Life Rhythm",
    relationshipRhythmDescription: "There may be differences in how you plan ahead and manage your schedule, and how comfortable you feel with spontaneous choices. You can find ways to divide up what to decide together and what to choose individually.",
    relationshipDecisionTitle: "Differences in decision-making style",
    relationshipDecisionDescription: "One person may prioritize logic or consistent standards, while the other may be more concerned with emotions and the impact on the relationship. It is also possible to put both perspectives together and make a decision.",
    relationshipCommonTitle: "Commonalities that come from similar tendencies",
    relationshipCommonDescription: "Sharing similar preferences can help you feel comfortable with a familiar conversational style or rhythm of life, making it easier for you to understand each other. However, even if the preferences are the same, individual experiences and needs may differ.",
    relationshipComplementTitle: "Possibility of complementation from different tendencies",
    relationshipComplementDescription: "Different preferences can provide unfamiliar perspectives or new options. Differences do not automatically become advantages, but as you get to know each other's methods, there is a possibility that you will discover complementarities.",

    methodDetail1: "We compare preferences for extraversion or introversion, sensing or intuition, thinking or feeling, and judging or perceiving. This score is a reference for seeing how similar or different you are across these four preferences.",
    methodDetail2: "We consider possible differences in communication, emotional expression, daily rhythms, and decision-making. The score does not indicate whether a relationship will succeed or fail.",
    methodDetail3: "Similar preferences can create comfortable common ground, while different preferences may offer new perspectives or opportunities to complement one another.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>How is the compatibility<br>score calculated?</h2>\n      <p>The MBTI MATCH score is a reference indicator based on four MBTI preference dimensions and several relationship-related characteristics.</p>\n      <h3>01. Preference Harmony — 40 pts</h3>\n      <p>We compare E/I, S/N, T/F and J/P to explore basic preference differences.</p>\n      <h3>02. Relationship Coordination — 30 pts</h3>\n      <p>We examine communication, emotional expression, daily rhythm and decision-making.</p>\n      <h3>03. Relationship Chemistry — 30 pts</h3>\n      <p>We consider shared tendencies and the possibility of complementing each other through different tendencies.</p>\n      <p>The score is a reference value for exploring preferences, not a prediction of relationship success.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>What is MBTI?</h2>\n      <p>MBTI is a personality type tool used to understand preferences in how people take in information, make judgments and approach life.</p>\n      <p>Four preference dimensions combine to form 16 types.</p>\n      <h3>E / I — Energy Direction</h3>\n      <p>E and I describe preferences related to energy and interaction with the outside world.</p>\n      <h3>S / N — Information</h3>\n      <p>S and N describe preferences in how information is noticed and interpreted.</p>\n      <h3>T / F — Decision Criteria</h3>\n      <p>T and F describe preferences in the criteria people consider when making decisions.</p>\n      <h3>J / P — Lifestyle</h3>\n      <p>J and P describe preferences in how people organize and respond to their external environment.</p>\n      <h3>Using MBTI in relationships</h3>\n      <p>MBTI is not a fixed rule that completely describes a person. People of the same type can have different experiences and values.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Things to know about<br>MBTI compatibility</h2>\n      <h3>Differences are not necessarily bad.</h3>\n      <p>Different preferences can create friction, but they can also introduce perspectives and strengths that complement each other.</p>\n      <h3>Being similar does not guarantee compatibility.</h3>\n      <p>Similar preferences can make understanding easier, but people may also share similar limitations in certain situations.</p>\n      <h3>Understanding matters more than the score.</h3>\n      <p>The MBTI MATCH score is not a measure of relationship success.</p>\n      <h3>Individual differences exist.</h3>\n      <p>Even people with the same MBTI type can have different experiences, values and relationship styles.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Privacy Policy</h2>\n      <h3>1. Personal Information</h3>\n      <p>MBTI MATCH aims not to directly collect unnecessary personal information during normal use.</p>\n      <h3>2. Use of Information</h3>\n      <p>Information selected during the test is used to provide the service and display compatibility results.</p>\n      <h3>3. Cookies and Advertising</h3>\n      <p>The service may use advertising services such as Google AdSense. Cookies may be used as part of advertising services.</p>\n      <h3>4. Third-Party Sharing</h3>\n      <p>Personal information is not sold or provided to third parties except where required by law.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Terms of Use</h2>\n      <h3>1. Service Purpose</h3>\n      <p>MBTI MATCH provides reference content and a compatibility calculator based on the MBTI preferences of two people.</p>\n      <h3>2. Use of the Service</h3>\n      <p>The service may be used for personal reference and informational purposes.</p>\n      <h3>3. Compatibility Scores</h3>\n      <p>Scores are reference indicators calculated according to the service's own criteria and do not guarantee or predict relationship outcomes.</p>\n      <h3>4. Copyright</h3>\n      <p>The site's design, wording, service structure and original content belong to MBTI MATCH unless otherwise stated.</p>\n      <h3>5. Changes to the Service</h3>\n      <p>Features or content may be changed or discontinued when necessary for service operation.</p>\n    ",
    tags: {
      관계: "Relationships",
      실행: "Action",
      현실: "Practical",
      아이디어: "Ideas",
      논리: "Logic",
      배려: "Care",
      구조: "Structure",
      유연성: "Flexibility"
    }
  },

  ja: {
    navCalculation: "相性の計算方法",
    navMbti: "MBTIとは？",
    navTypes: "16タイプ",
    navNotice: "知っておきたいこと",
    navLabel: "メインナビゲーション",
    languageLabel: "言語を選択",

    heroTitle: "私たちは<br>どれくらい合う？",
    heroDescription: "二人のMBTIをもとに、<br>関係に表れやすい共通点や違いを見てみましょう。",
    myMbti: "自分のMBTI",
    partnerMbti: "相手のMBTI",
    myPlaceholder: "自分のMBTIを選択",
    partnerPlaceholder: "相手のMBTIを選択",
    analyze: "相性を見る",
    heroNote: "MBTIだけで関係の良し悪しを判断することはできません。",

    aboutHeading: "相性は一つの数字だけで<br>決まるものではありません。",
    aboutDescription: "MBTI MATCHは一つの視点だけで判断せず、複数の関係要素から二人の特徴を見ていきます。",

    harmony: "性向の調和",
    coordination: "関係の調整",
    chemistry: "関係のケミストリー",

    method1: "E/I、S/N、T/F、J/Pの4つの指標を比較し、基本的な性向の違いを見ます。",
    method2: "コミュニケーション、感情表現、生活リズム、意思決定で生じる違いを見ます。",
    method3: "似ている部分と異なる部分から生まれる補完の可能性を合わせて見ます。",

    reference: "参考案内",
    aboutDisclaimer: "この相性スコアは、MBTIの傾向をもとに関係の特徴を参考にするためにMBTI MATCHが作成した指標です。MBTIだけで実際の関係の成功や相性を予測することはできません。",

    back: "← もう一度選択",
    scoreBreakdown: "相性スコアの構成",
    peopleTraits: "二人の性向",
    analysis: "関係で見ておきたい部分",
    common: "自然に合う部分",
    difference: "異なる性向",
    coordinationTitle: "一緒に調整したい部分",

    resultDisclaimer: "この結果はMBTIの傾向をもとに、関係に表れ得る特徴を参考にするためのコンテンツです。実際の関係は経験、価値観、環境などによって異なります。",

    restart: "もう一度テスト",

    footerDescription: "二人のMBTIの傾向を理解し<br>関係の違いを見てみましょう。",

    modalClose: "閉じる",

    scoreHigh: "自然に合う部分が多く、共通点と補完し合える部分の両方が見られる組み合わせです。",
    scoreGood: "似ている部分と異なる部分の両方があります。違いを理解することで関係の良さを見つけられるかもしれません。",
    scoreMiddle: "異なる性向が比較的はっきり見られる組み合わせです。違いを理解して調整することが重要になるかもしれません。",
    scoreLow: "異なる性向が多く見られる組み合わせです。違いを関係の特徴として理解してみるとよいでしょう。",

    commonEmpty: "共通するタグより、異なる性向がよりはっきり見られます。",
    commonPoint: "{tag}に関する性向で共通点を見つけられるかもしれません。",
    differenceEmpty: "主なタグでは共通する性向が多く見られます。",
    differencePoint: "{tag}に関する性向で異なる強みが表れる可能性があります。",
    coordinationPoint1: "好みの方法が異なるとき、相手の方法をすぐに間違いと判断しないことが大切です。",
    coordinationPoint2: "違いがある分野では、二人が楽に感じる方法を交互に使うことも一つの方法です。",
    preferencesEyebrow: "優先指標",
    preferencesTitle: "MBTIの4つの好みの違い",
    preferencesDescription: "それぞれの好みは、人を断定する基準ではなく、関係で互いに異なるように見える傾向を調べる観点です。",
    preferenceEIName: "外向 ↔ 内向",
    preferenceEIDescription: "外向きを好む人は話し合い、考えを整理し、エネルギーを得る傾向があり、内向きを好む人は一人で考える時間を持った後に話す方かもしれません。一緒に話す時間と自己休憩時間をどのように置くかに違いが生じることがあります。",
    preferenceSNName: "感覚↔直観",
    preferenceSNDescription: "感覚を好む人は具体的な事実と現在の経験を中心に話す方であることができ、直観を好む人は可能性やアイデア、これからの意味を扱う方であるかもしれません。同じ会話でも注目する情報が異なる場合があります。",
    preferenceTFName: "思考 ↔ 感情",
    preferenceTFDescription: "思考を好む人は、意思決定や意見の対立が生じたときに、論理や一貫した基準を優先する傾向があります。感情を重視する人は、人への影響や関係性を考慮する傾向があり、互いに大切にする基準が異なることがあります。",
    preferenceJPName: "判断 ↔ 知覚",
    preferenceJPDescription: "判断を好む人は、計画とスケジュールが定められているときに快適さを感じる方であり、認識を好む人は状況に合わせて選択肢を開いたままにすることができます。ライフスタイルとカレンダーの管理で異なる好みが現れることがあります。",
    typesEyebrow: "16種類のMBTIタイプ",
    typesTitle: "16種類のMBTIタイプ",
    typesDescription: "タイプを広げて、各タイプの傾向を見てください。以下の文章は、個人をすべて説明したり、規定するよりも、現れる可能性のある好みの傾向を紹介します。",
    relationshipEyebrow: "関係の観点",
    relationshipTitle: "関係に現れる可能性のあるMBTIの違い",
    relationshipDescription: "好みの違いは、関係を決定する答えではなく、お互いの経験を尋ねて理解する出発点になることができます。",
    relationshipConversationTitle: "対話方式の違い",
    relationshipConversationDescription: "ある人は会話を続けながら考えを整理することができ、他の人は一人で考えた後に話す方かもしれません。会話の速度やしばらく考える時間が必要な程度が異なる場合があります。",
    relationshipEmotionTitle: "感情表現の違い",
    relationshipEmotionDescription: "感情を言葉や表情で表現する方法と頻度は、人によって異なります。表現が少ないからといって感情が少ないと断定するより、お互いに快適に感じる表現方式を知ることができます。",
    relationshipRhythmTitle: "ライフリズムの違い",
    relationshipRhythmDescription: "あらかじめ計画してスケジュールを管理する方法、即興的な選択を楽に感じる程度に差が出ることがあります。一緒に決めるものと、それぞれ選択することを分ける方法を探すことができます。",
    relationshipDecisionTitle: "意思決定方法の違い",
    relationshipDecisionDescription: "ある人は論理や一貫した基準を優先し、他の人は感情と関係に与える影響をさらに検討することができます。両方の視点をまとめて決定する方法も可能です。",
    relationshipCommonTitle: "同様の傾向から来る共通点",
    relationshipCommonDescription: "似たような好みを共有することで、おなじみのインタラクティブやライフリズムを快適に感じ、お互いを理解しやすくすることができます。ただし、同じ好みでも個人の経験とニーズは異なる場合があります。",
    relationshipComplementTitle: "他の傾向から来る補完の可能性",
    relationshipComplementDescription: "異なる好みは、慣れていない視点や新しい選択肢を提供することができます。違いが自動的に長所になるわけではありませんが、お互いのやり方を知って補完点を発見する可能性があります。",

    methodDetail1: "私たちは、外向性か内向性か、感覚か直観か、思考か感情か、そして判断か知覚かの好みを比較します。このスコアは、これら 4 つの好みがどの程度似ているか、または異なっているかを確認するための基準です。",
    methodDetail2: "コミュニケーション、感情表現、生活リズム、意思決定における違いの可能性を考慮します。スコアは、関係が成功するか失敗するかを示すものではありません。",
    methodDetail3: "同様の好みは快適な共通点を生み出すことができますが、異なる好みはお互いを補完する新しい視点や機会を提供する可能性があります。",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>相性スコアは<br>どう計算されますか？</h2>\n      <p>MBTI MATCHのスコアは、4つのMBTI指標と関係で参考にできる特徴をもとに作った独自の参考指標です。</p>\n      <h3>01. 性向の調和 — 40点</h3>\n      <p>E/I、S/N、T/F、J/Pを比較して基本的な違いを見ます。</p>\n      <h3>02. 関係の調整 — 30点</h3>\n      <p>コミュニケーション、感情表現、生活リズム、意思決定を見ます。</p>\n      <h3>03. 関係のケミストリー — 30点</h3>\n      <p>共通する傾向と異なる傾向から生まれる補完の可能性を見ます。</p>\n      <p>スコアは関係の成功を予測するものではなく、二人の傾向を見るための参考値です。</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>MBTIとは？</h2>\n      <p>MBTIは情報の受け取り方、判断、生活の仕方に表れる好みを理解するための性格タイプツールです。</p>\n      <p>4つの指標の組み合わせから16タイプが構成されます。</p>\n      <h3>E / I — エネルギーの方向</h3>\n      <p>EとIはエネルギーの使い方や外界との関わり方の好みを見ます。</p>\n      <h3>S / N — 情報の受け取り方</h3>\n      <p>SとNは情報を受け取り捉える方法の好みを見ます。</p>\n      <h3>T / F — 判断基準</h3>\n      <p>TとFは意思決定で重視する基準や視点を見ます。</p>\n      <h3>J / P — 生活スタイル</h3>\n      <p>JとPは外部環境への対応や生活の組み立て方の好みを見ます。</p>\n      <h3>関係でMBTIを使うとき</h3>\n      <p>MBTIは人を完全に説明する固定的なルールではありません。同じタイプでも経験や価値観は異なります。</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>MBTI相性で<br>知っておきたいこと</h2>\n      <h3>違いが必ず悪いわけではありません。</h3>\n      <p>異なる性向は不便さを生むこともありますが、お互いにない視点や強みを補うきっかけにもなります。</p>\n      <h3>同じだから必ず合うわけでもありません。</h3>\n      <p>似た性向は理解しやすくしますが、特定の状況では似た弱点を経験することもあります。</p>\n      <h3>スコアより理解と調整が大切です。</h3>\n      <p>MBTI MATCHのスコアは関係の成功を判断する基準ではありません。</p>\n      <h3>個人差があります。</h3>\n      <p>同じタイプでも経験、価値観、関係の築き方は異なる場合があります。</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>プライバシーポリシー</h2>\n      <h3>1. 個人情報の収集</h3>\n      <p>MBTI MATCHはサービス利用中に不要な個人情報を直接収集しないことを原則とします。</p>\n      <h3>2. 情報の利用</h3>\n      <p>選択された情報はサービス提供と相性結果の表示のために使用されます。</p>\n      <h3>3. Cookieと広告</h3>\n      <p>Google AdSenseなどの広告サービスを利用する場合があります。広告サービスの過程でCookieが使用される場合があります。</p>\n      <h3>4. 第三者提供</h3>\n      <p>法令に基づく場合を除き、個人情報を第三者へ販売または提供しません。</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>利用規約</h2>\n      <h3>1. サービス目的</h3>\n      <p>MBTI MATCHは二人のMBTI傾向をもとに関係の特徴を確認できる参考コンテンツと相性計算機能を提供します。</p>\n      <h3>2. サービス利用</h3>\n      <p>個人的な参考や情報確認の目的で利用できます。</p>\n      <h3>3. 相性スコア</h3>\n      <p>スコアはサービス独自の基準による参考指標であり、関係の結果を保証または予測するものではありません。</p>\n      <h3>4. 著作権</h3>\n      <p>サイトのデザイン、文章、サービス構成、オリジナルコンテンツは別途記載がない限りMBTI MATCHに帰属します。</p>\n      <h3>5. サービス変更</h3>\n      <p>サービス運営上必要な場合、機能やコンテンツが変更または停止される場合があります。</p>\n    ",
    tags: {
      관계: "関係",
      실행: "行動",
      현실: "現実",
      아이디어: "アイデア",
      논리: "論理",
      배려: "配慮",
      구조: "構造",
      유연성: "柔軟性"
    }
  }
};

const relationshipAnalysisKeys = [
  "sharedAxisEI",
  "sharedAxisSN",
  "sharedAxisTF",
  "sharedAxisJP",
  "sharedTagRelationship",
  "sharedTagCare",
  "sharedTagIdeas",
  "sharedTagPractical",
  "sharedTagLogic",
  "sharedTagStructure",
  "sharedTagFlexibility",
  "sharedTagAction",
  "sharedDifferentAxes",
  "differentAxisEI",
  "differentAxisSN",
  "differentAxisTF",
  "differentAxisJP",
  "differentTagsInsight",
  "noSharedAxes",
  "complementaryIdeasReality",
  "complementaryLogicCare",
  "complementaryStructureFlexibility",
  "complementaryRelationshipAction",
  "coordinationShared",
  "coordinationAxisEI",
  "coordinationAxisSN",
  "coordinationAxisTF",
  "coordinationAxisJP"
];

const relationshipAnalysisTranslations = {
  en: [
    "You may share a similar way of approaching conversation and managing time together or alone, creating a familiar rhythm.",
    "You may start from a similar perspective when noticing concrete details or exploring broader possibilities.",
    "You may value similar criteria when making decisions, which can make it easier to find common ground.",
    "You may prefer similar approaches to planning and flexibility, helping you find common ground in daily routines.",
    "You both value connection and interaction, creating opportunities to share interests and build rapport.",
    "You both tend to be considerate, and noticing what support the other needs can nurture warm exchanges.",
    "You both tend to value ideas, so exploring new topics and possibilities together can create common ground.",
    "You both tend to look at practical information, giving you a shared basis for discussing concrete experiences and conditions.",
    "You both tend to value logical approaches, so laying out reasons and criteria together can help clarify decisions.",
    "You both tend to prefer structure and planning, which may make it familiar to organize goals and schedules together.",
    "You both tend to prefer flexibility, making it easier to adjust options as circumstances change.",
    "You both tend to value taking action, so you may work well together in turning ideas into concrete next steps.",
    "You share all four preferences and may have many common starting points, though each of you can still have different ways of expressing yourselves and different needs.",
    "One person may think things through by talking, while the other may prefer to reflect alone before sharing. Making room for both conversation and individual reflection can help the two approaches work together.",
    "One person may first consider concrete details and practical conditions, while the other may look first at possibilities or new directions. Checking the conditions and then widening the options can bring both approaches together.",
    "One person may first consider logic and consistent criteria, while the other may give more weight to people and the effect on relationships. Considering both the criteria and their impact on people can bring both perspectives into a decision.",
    "One person may prefer setting plans and schedules in advance, while the other may prefer keeping options open. Agreeing on important dates while leaving room to adjust details can make space for both preferences.",
    "You bring different areas of interest, such as {tags}. Depending on the situation, one person's approach may broaden the other's perspective.",
    "Because you may view situations in different ways, you can discover perspectives that one of you might not have considered.",
    "Ideas and a practical approach come together here, which may help turn a new thought into a more workable direction.",
    "Logic and consideration come together here, making it possible to weigh clear criteria alongside the impact on people.",
    "Structure and flexibility come together here, allowing you to make useful plans while leaving room to adapt as situations change.",
    "Connection and action come together here, which may help turn conversations about each other's needs into concrete steps.",
    "Even when all four preferences are shared, each person may feel comfortable in different ways. Check in on what each of you needs when planning time together or making plans.",
    "Try making room both for time to talk together and time for each person to think things through independently.",
    "You could connect both approaches by checking practical conditions first and then exploring the available possibilities.",
    "When making a decision, try considering both logical criteria and the effect it may have on your relationship.",
    "Consider deciding important dates in advance while leaving details flexible enough to adjust as needed."
  ],
  ja: [
    "会話の進め方や一緒に過ごす時間と一人で過ごす時間の取り方が似ていて、親しみやすいリズムが生まれるかもしれません。",
    "具体的な情報に注目するか、幅広い可能性を探るかという点で、似た出発点を持つことがあります。",
    "決定の際に重視する基準が似ていて、共通点を見つけやすいかもしれません。",
    "計画と柔軟性への向き合い方が似ていて、日々の生活リズムに共通点を見つけられるかもしれません。",
    "二人とも人とのつながりや交流を大切にしており、関心を分かち合いながら親しさを育めることがあります。",
    "二人とも相手への配慮を大切にする傾向があり、必要としている助けに気づくことで温かなやり取りにつながります。",
    "二人ともアイデアを大切にする傾向があり、新しい話題や可能性を一緒に探ることで共通点が生まれるかもしれません。",
    "二人とも現実的な情報に目を向ける傾向があり、具体的な経験や条件をもとに話し合いやすいでしょう。",
    "二人とも論理的な考え方を大切にする傾向があり、理由や基準を一緒に整理することで決定を明確にできます。",
    "二人とも構造や計画を好む傾向があり、目標や予定を一緒に整理することに親しみを感じるかもしれません。",
    "二人とも柔軟な対応を好む傾向があり、状況に応じて選択肢を調整しやすいでしょう。",
    "二人とも行動に移すことを大切にする傾向があり、考えを具体的な次の一歩につなげる際に息を合わせられるかもしれません。",
    "四つの指標すべてで同じ傾向を共有しています。共通の出発点が多い一方で、心地よい表現方法や必要なことはそれぞれ異なる場合があります。",
    "一方は話しながら考えを整理し、もう一方は一人で考えてから話すことを好むかもしれません。一緒に話す時間と各自で考える時間の両方を設けると、二つのスタイルを生かせます。",
    "一方は具体的な情報や現実的な条件を先に確認し、もう一方は可能性や新しい方向性を先に思い描くかもしれません。条件を確かめてから選択肢を広げると、両方の視点を生かせます。",
    "一方は論理や一貫した基準を先に考え、もう一方は人や関係への影響をより重視するかもしれません。決める際に基準と人への影響の両方を確認すると、双方の視点を取り入れられます。",
    "一方は予定を前もって決めることを好み、もう一方は選択肢を残しておくことを好むかもしれません。大切な予定は決めつつ、細部には調整の余地を残す方法があります。",
    "{tags}のように、二人には異なる関心の方向があります。状況によって、一方のアプローチがもう一方の視野を広げることがあります。",
    "状況を異なる角度から見ることで、一方が思いつかなかった視点に気づける機会になります。",
    "アイデアと現実的な視点が合わさることで、新しい考えを実行しやすい方向へ具体化できるかもしれません。",
    "論理と配慮が合わさることで、明確な基準と人への影響の両方を考慮できます。",
    "構造と柔軟性が合わさることで、必要な計画を立てながら状況に応じて調整する余地も残せます。",
    "人とのつながりと実行力が合わさることで、互いの必要を話し合い、具体的な行動につなげられるかもしれません。",
    "四つの指標が同じでも、心地よいと感じる方法は人それぞれです。一緒に過ごす時間や計画を決めるときは、二人の希望を確かめてみましょう。",
    "一緒に話す時間と、それぞれが一人で考えを整理する時間の両方を確保してみましょう。",
    "まず現実的な条件を確認し、その後で可能な選択肢を広げると、二つの考え方をつなげられます。",
    "決定する際には、論理的な基準と関係への影響の両方を確認してみましょう。",
    "大切な予定は前もって決め、細かな部分は必要に応じて調整できるようにしておく方法があります。"
  ]
};

Object.entries(relationshipAnalysisTranslations).forEach(
  ([language, translationsForLanguage]) => {
    relationshipAnalysisKeys.forEach((key, index) => {
      translations[language][key] = translationsForLanguage[index];
    });
  }
);

const deepAnalysisLabels = {
  ko: ["관계 심층 분석", "한눈에 보는 관계", "💬 대화에서는", "❤️ 감정 표현에서는", "⚡ 갈등 상황에서는", "🏠 생활 방식에서는", "🤝 이 조합의 강점", "⚠️ 조율이 필요한 차이", "💡 관계를 더 좋게 만드는 방법", "💬 함께 물어볼 질문", "🧪 이번 주에 해볼 실험"],
  en: ["A Closer Look at Your Dynamic", "Your Relationship at a Glance", "💬 In Conversation", "❤️ Expressing Emotions", "⚡ When Tensions Arise", "🏠 Everyday Life", "🤝 Strengths of This Pairing", "⚠️ Differences to Navigate", "💡 Ways to Build a Better Dynamic", "💬 A Question to Ask Together", "🧪 A Small Experiment to Try"],
  ja: ["関係を深く見る", "二人の関係をひと目で", "💬 会話では", "❤️ 感情表現では", "⚡ 意見がぶつかったとき", "🏠 日々の過ごし方", "🤝 この組み合わせの強み", "⚠️ 調整したい違い", "💡 関係をよりよくする工夫", "💬 一緒に考える質問", "🧪 試してみる小さな実験"]
};

const deepRelationshipContent = {
  ko: {
    ENFP_ENFP: "두 사람 모두 호기심과 표현 에너지가 높아 대화와 관심사를 함께 확장하기 쉽습니다. 아이디어가 많아질수록 실행 순서와 일상의 약속을 함께 정하면 균형을 잡는 데 도움이 됩니다.",
    ENFP_INFP: "가치와 상상력을 공유해 서로의 관심사에 깊이 공감할 수 있습니다. 생각을 말로 풀어가는 속도와 혼자 정리하는 시간의 차이를 존중하면 가까움과 여유를 함께 지킬 수 있습니다.",
    ENFP_ENTJ: "두 사람 모두 가능성을 발견하고 앞으로 나아가는 데 관심이 있어 함께 일을 벌이고 추진할 수 있습니다. ENFP가 관계와 사람에게 미치는 영향을 살피고 ENTJ가 방향과 실행을 챙기는 차이를 피드백과 결정에서 조율하는 것이 중요합니다.",
    ENFP_ISTJ: "ENFP는 가능성과 의미를 먼저 보고 ISTJ는 확인된 정보와 꾸준한 실행을 중시할 수 있어, 같은 문제를 서로 다른 각도에서 보완할 여지가 있습니다. 계획의 유연성과 세부 확인의 필요를 구체적으로 맞추면 차이가 협력으로 이어질 수 있습니다."
  },
  en: {
    ENFP_ENFP: "Both may bring curiosity and expressive energy, making it easy to build on ideas and share interests. When possibilities multiply, agreeing on next steps and everyday commitments can help turn enthusiasm into progress.",
    ENFP_INFP: "Shared values and imagination can create room for deep mutual understanding. Respecting the difference between thinking out loud and needing quiet time to process can preserve both closeness and space.",
    ENFP_ENTJ: "Both may enjoy spotting possibilities and moving toward a goal, so ideas can gain momentum quickly. Aligning ENFP's attention to people and impact with ENTJ's focus on direction and execution can make feedback and decisions feel more constructive.",
    ENFP_ISTJ: "ENFP may start with possibilities and meaning, while ISTJ may look first for verified details and reliable follow-through; together, they can view a problem from complementary angles. Agreeing on how much flexibility and checking a plan needs can turn those differences into coordination."
  },
  ja: {
    ENFP_ENFP: "二人とも好奇心と表現するエネルギーがあり、アイデアや関心を一緒に広げやすい組み合わせです。可能性が次々に生まれるときは、次の一歩や日々の約束を決めると、楽しさを行動につなげやすくなります。",
    ENFP_INFP: "価値観や想像力を共有し、互いの関心に深く共感できることがあります。話しながら考えるペースと、一人で気持ちを整理する時間の違いを尊重すると、親しさと自分の時間を両立しやすくなります。",
    ENFP_ENTJ: "二人とも可能性を見つけて目標に向かうことに関心があり、アイデアを素早く形にできることがあります。人への影響を気にかけるENFPと、方向性や実行を重視するENTJの違いを、意見や決定の場面で調整することが大切です。",
    ENFP_ISTJ: "可能性や意味から考えるENFPと、確かな情報や着実な実行を重視するISTJは、同じ問題を異なる視点から補い合えることがあります。計画にどれほど柔軟性を持たせるか、どこまで確認するかを具体的に話すと協力しやすくなります。"
  }
};


/* =========================================================
   MBTI TRAIT TRANSLATIONS
   Compact localized descriptions.
========================================================= */

const localizedTraits = {

  en: {
    ISTJ: [
      "Takes responsibility and follows tasks through.",
      "Values facts and concrete information.",
      "Prefers plans and order.",
      "Looks for logical and practical solutions.",
      "Trusts stable and proven methods."
    ],
    ISFJ: [
      "Pays close attention to others' needs.",
      "Handles responsibilities carefully and sincerely.",
      "Values concrete facts and details.",
      "Prefers stable and organized environments.",
      "Is consistent and loyal with close people."
    ],
    INFJ: [
      "Thinks deeply about meaning and connections.",
      "Tries to understand others' feelings and motives.",
      "Values personal meaning and principles.",
      "Thinks about future direction and possibilities.",
      "Pursues meaningful goals consistently."
    ],
    INTJ: [
      "Thinks about long-term direction and possibilities.",
      "Looks for structures and patterns in complex problems.",
      "Prefers independent thinking and judgment.",
      "Seeks systematic ways to reach goals.",
      "Pursues better methods and high-quality results."
    ],
    ISTP: [
      "Analyzes problems logically and seeks solutions.",
      "Learns how things work through direct experience.",
      "Responds practically to real-world problems.",
      "Acts flexibly according to circumstances.",
      "Is open to new experiences and activities."
    ],
    ISFP: [
      "Values personal feelings and principles.",
      "Shows quiet and warm consideration for others.",
      "Pays attention to present experiences.",
      "Moves flexibly according to circumstances.",
      "Expresses personal style naturally."
    ],
    INFP: [
      "Values personal principles and meaning.",
      "Tries to understand others' possibilities and feelings.",
      "Explores new ideas and possibilities.",
      "Enjoys creative thinking and expression.",
      "Deeply engages with meaningful things."
    ],
    INTP: [
      "Analyzes ideas and concepts logically.",
      "Explores the principles behind complex problems.",
      "Questions existing methods and explores alternatives.",
      "Prefers independent thinking.",
      "Enjoys understanding complex problems."
    ],
    ESTP: [
      "Quickly understands situations and takes action.",
      "Prefers direct experience and movement.",
      "Solves practical problems effectively.",
      "Responds flexibly to unexpected situations.",
      "Enjoys new experiences and stimulation."
    ],
    ESFP: [
      "Enjoys experiences with other people.",
      "Experiences the present moment vividly.",
      "Quickly notices others' moods and needs.",
      "Prefers learning through direct experience.",
      "Actively joins new and enjoyable activities."
    ],
    ENFP: [
      "Explores new possibilities.",
      "Enjoys connecting and expanding ideas.",
      "Values warm interaction in relationships.",
      "Responds flexibly rather than following fixed methods.",
      "Is open to new experiences and change."
    ],
    ENTP: [
      "Generates multiple possibilities for new problems.",
      "Enjoys analyzing and developing ideas logically.",
      "Questions existing methods.",
      "Prefers new challenges and change.",
      "Explores many interests freely."
    ],
    ESTJ: [
      "Sets goals and acts decisively.",
      "Organizes people and tasks systematically.",
      "Values practical results and efficiency.",
      "Prefers clear standards and procedures.",
      "Takes responsibility and pushes work forward."
    ],
    ESFJ: [
      "Values harmonious relationships with others.",
      "Pays close attention to others' needs.",
      "Prefers completing things cooperatively.",
      "Values promises and responsibility.",
      "Tries to provide practical help."
    ],
    ENFJ: [
      "Quickly notices others' feelings and needs.",
      "Enjoys discovering and supporting people's potential.",
      "Prefers reaching goals together.",
      "Values harmony and cooperation.",
      "Guides people toward meaningful directions."
    ],
    ENTJ: [
      "Sets goals and actively pursues them.",
      "Thinks about long-term direction and strategy.",
      "Seeks to improve inefficient methods.",
      "Values logic and efficiency.",
      "Organizes people and resources systematically."
    ]
  },

  ja: {
    ISTJ: ["責任感を持って最後までやり遂げる傾向があります。","事実や具体的な情報を重視します。","計画と秩序を好みます。","論理的で現実的な解決策を探します。","安定した実証済みの方法を信頼します。"],
    ISFJ: ["周囲の人の必要を細かく気にかけます。","任されたことを丁寧に誠実に行います。","具体的な事実や細部を重視します。","安定した体系的な環境を好みます。","身近な人に一貫して誠実です。"],
    INFJ: ["人や状況の意味とつながりを深く考えます。","他人の感情や動機を理解しようとします。","自分の価値観や意味を重視します。","未来の方向性や可能性を考えます。","大切だと思う目標を継続して追求します。"],
    INTJ: ["長期的な方向性や可能性を考えます。","複雑な問題の構造やパターンを見つけます。","独立して考え判断することを好みます。","目標達成のための体系的な方法を探します。","より良い方法と高い成果を追求します。"],
    ISTP: ["問題を論理的に分析して解決策を探します。","直接経験しながら仕組みを理解します。","現実的な問題に実用的に対応します。","状況に応じて柔軟に行動します。","新しい経験や活動に開かれています。"],
    ISFP: ["自分の価値観や感情を大切にします。","周囲の人に静かで温かい配慮をします。","今の経験を細かく観察します。","状況に応じて柔軟に動きます。","自分らしさを自然に表現します。"],
    INFP: ["自分の価値観や意味を大切にします。","他人の可能性や感情を理解しようとします。","新しいアイデアや可能性を探ります。","創造的に考え表現することを好みます。","意味があると感じることに深く集中します。"],
    INTP: ["アイデアや概念を論理的に分析します。","問題の原理や構造を深く探ります。","既存の方法を疑い別の可能性を探します。","独立して考えることを好みます。","複雑な問題を理解する過程を楽しみます。"],
    ESTP: ["目の前の状況を素早く把握して行動します。","直接経験して動くことを好みます。","現実的な問題を実用的に解決します。","予想外の状況にも柔軟に対応します。","新しい経験や刺激を楽しみます。"],
    ESFP: ["人と一緒に経験することを楽しみます。","今この瞬間を生き生きと感じます。","周囲の雰囲気や必要にすぐ気づきます。","直接経験しながら学ぶことを好みます。","新しい活動や楽しい経験に積極的です。"],
    ENFP: ["新しい可能性を探ります。","アイデアをつなげて広げることを好みます。","人間関係で温かい交流を大切にします。","決まった方法より柔軟な対応を好みます。","新しい経験や変化に開かれています。"],
    ENTP: ["新しい問題に対して複数の可能性を考えます。","アイデアを論理的に分析し発展させます。","既存の方法に疑問を持ちます。","新しい挑戦や変化を好みます。","さまざまな関心を自由に探ります。"],
    ESTJ: ["目標を決めて積極的に実行します。","人や仕事を体系的に整理します。","現実的な結果と効率を重視します。","明確な基準や手順を好みます。","責任を持って仕事を推進します。"],
    ESFJ: ["周囲との調和した関係を大切にします。","他人の必要を細かく気にかけます。","協力して物事を完成させることを好みます。","約束と責任を大切にします。","周囲の人に実際的な助けを与えようとします。"],
    ENFJ: ["他人の感情や必要にすぐ気づきます。","人の可能性を見つけ支えることを好みます。","人と一緒に目標を達成することを好みます。","関係の調和と協力を大切にします。","大切な方向へ人を導きます。"],
    ENTJ: ["目標を決めて積極的に推進します。","長期的な方向性と戦略を考えます。","非効率な方法を改善しようとします。","論理と効率を重視します。","人や資源を体系的に組織します。"]
  },


};


/* =========================================================
   DOM
========================================================= */

const myMbtiSelect = document.getElementById("my-mbti");
const partnerMbtiSelect = document.getElementById("partner-mbti");

const analyzeButton = document.getElementById("analyze-button");
const backButton = document.getElementById("back-button");
const restartButton = document.getElementById("restart-button");

const selectionScreen = document.getElementById("selection-screen");
const resultScreen = document.getElementById("result-screen");

const contentModal = document.getElementById("content-modal");
const modalContent = document.getElementById("modal-content");
const modalClose = document.getElementById("modal-close");
const modalDialog = document.querySelector("#content-modal .modal-container");
let modalOpener = null;
const modalOverlay = document.getElementById("modal-overlay");

const headerInfoButton = document.getElementById("header-info-button");
const brandLink = document.getElementById("brand-link");


/* =========================================================
   CURRENT LANGUAGE
========================================================= */

let currentLanguage =
  localStorage.getItem("mbti-match-language") || "ko";

if (!translations[currentLanguage]) {
  currentLanguage = "ko";
}


/* =========================================================
   TRANSLATION HELPERS
========================================================= */

function t(key) {

  const value =
    translations[currentLanguage]?.[key];

  if (value === undefined) {
    throw new Error(
      `Missing translation for ${currentLanguage}.${key}`
    );
  }

  return value;

}


function translateTag(tag) {

  const language = translations[currentLanguage];

  if (
    language &&
    language.tags &&
    language.tags[tag]
  ) {
    return language.tags[tag];
  }

  throw new Error(
    `Missing translated tag for ${currentLanguage}.${tag}`
  );

}


function translatePreference(axis, letter) {

  const preferenceIndex =
    axisNames[axis].indexOf(letter);

  const localizedPreference =
    t(`preference${axis}Name`)
      .split("↔")[preferenceIndex]
      ?.trim();

  if (preferenceIndex < 0 || !localizedPreference) {
    throw new Error(
      `Missing translated preference for ${currentLanguage}.${axis}.${letter}`
    );
  }

  return localizedPreference;

}


function getLocalizedTraits(type) {

  const traits =
    currentLanguage === "ko"
      ? mbtiData[type].traits
      : localizedTraits[currentLanguage]?.[type];

  if (!traits) {
    throw new Error(
      `Missing localized MBTI traits for ${currentLanguage}.${type}`
    );
  }

  return traits;

}


/* =========================================================
   LANGUAGE UI
========================================================= */

function applyLanguage(language) {

  if (!translations[language]) {
    language = "ko";
  }

  currentLanguage = language;

  localStorage.setItem(
    "mbti-match-language",
    currentLanguage
  );

  const config =
    languageConfig[currentLanguage] ||
    languageConfig.ko;

  document.documentElement.lang =
    config.locale;

  document.documentElement.dir =
    config.dir;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.lang = currentLanguage;
    element.dir = config.dir;
  });

  languageSelector.value =
    currentLanguage;

  document.title =
    getPageTitle();

  updateMetaTags();

  updateStaticText();

  if (!resultScreen.classList.contains("hidden")) {

    const typeA =
      document.getElementById("result-my-type").textContent;

    const typeB =
      document.getElementById("result-partner-type").textContent;

    if (
      mbtiData[typeA] &&
      mbtiData[typeB]
    ) {
      renderResult(typeA, typeB);
    }

  }

}


function getPageTitle() {

  const titles = {

    ko: "MBTI 궁합 테스트 | 무료 MBTI 궁합 점수 확인 | MBTI MATCH",

    en: "MBTI Compatibility Test | Free Compatibility Score | MBTI MATCH",

    ja: "MBTI相性テスト | 無料MBTI相性スコア | MBTI MATCH"
  };

  return titles[currentLanguage] || titles.ko;

}


function updateMetaTags() {

  const descriptions = {

    ko: "내 MBTI와 상대방의 MBTI를 선택해 궁합 점수를 확인해보세요.",

    en: "Choose two MBTI types and explore their compatibility score.",

    ja: "二人のMBTIを選択して相性スコアを確認しましょう。"
  };

  const description =
    descriptions[currentLanguage] ||
    descriptions.ko;

  const meta =
    document.querySelector('meta[name="description"]');

  if (meta) {
    meta.setAttribute(
      "content",
      description
    );
  }

  const ogDescription =
    document.querySelector(
      'meta[property="og:description"]'
    );

  if (ogDescription) {
    ogDescription.setAttribute(
      "content",
      description
    );
  }

  const ogTitle =
    document.querySelector(
      'meta[property="og:title"]'
    );

  if (ogTitle) {
    ogTitle.setAttribute(
      "content",
      getPageTitle()
    );
  }

  const twitterTitle =
    document.querySelector('meta[name="twitter:title"]');

  if (twitterTitle) {
    twitterTitle.setAttribute(
      "content",
      getPageTitle()
    );
  }

  const twitterDescription =
    document.querySelector('meta[name="twitter:description"]');

  if (twitterDescription) {
    twitterDescription.setAttribute(
      "content",
      description
    );
  }

}


/* =========================================================
   STATIC TEXT
========================================================= */

function updateStaticText() {

  document.querySelectorAll("[data-i18n]:not([data-language-lock])").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });

  document
    .querySelector(".main-nav")
    .setAttribute("aria-label", t("navLabel"));

  languageSelector.setAttribute(
    "aria-label",
    t("languageLabel")
  );

  document.querySelectorAll("[data-type-traits]").forEach(element => {
    renderTraits(element, element.dataset.typeTraits);
  });


  document.getElementById(
    "header-info-button"
  ).textContent = t("navCalculation");

  document
    .querySelector('[data-content="mbti"]')
    .textContent = t("navMbti");

  document
    .querySelector('[data-content="types"]')
    .textContent = t("navTypes");

  document
    .querySelector('[data-content="notice"]')
    .textContent = t("navNotice");


  document.getElementById(
    "hero-title"
  ).innerHTML = t("heroTitle");

  document.getElementById(
    "hero-description"
  ).innerHTML = t("heroDescription");

  document.getElementById(
    "my-mbti-label"
  ).textContent = t("myMbti");

  document.getElementById(
    "partner-mbti-label"
  ).textContent = t("partnerMbti");

  document.getElementById(
    "analyze-button"
  ).textContent = t("analyze");

  document.getElementById(
    "hero-note"
  ).textContent = t("heroNote");


  document.getElementById(
    "about-heading"
  ).innerHTML = t("aboutHeading");

  document.getElementById(
    "about-description"
  ).textContent = t("aboutDescription");


  document.getElementById(
    "method-title-1"
  ).textContent = t("harmony");

  document.getElementById(
    "method-title-2"
  ).textContent = t("coordination");

  document.getElementById(
    "method-title-3"
  ).textContent = t("chemistry");

  document.getElementById(
    "method-description-1"
  ).textContent = t("method1");

  document.getElementById(
    "method-description-2"
  ).textContent = t("method2");

  document.getElementById(
    "method-description-3"
  ).textContent = t("method3");

  document.querySelectorAll(
    ".method-detail"
  ).forEach((element, index) => {
    element.textContent =
      t(`methodDetail${index + 1}`);
  });

  document.querySelectorAll(
    ".method-weight"
  ).forEach((element, index) => {
    const points = [40, 30, 30][index];
    const scoreUnit =
      languageConfig[currentLanguage].scoreUnit;
    const separator =
      ["ko", "ja"].includes(currentLanguage)
        ? ""
        : " ";

    element.textContent =
      `${points}${separator}${scoreUnit}`;
  });


  document.getElementById(
    "about-disclaimer-title"
  ).textContent = t("reference");

  document.getElementById(
    "about-disclaimer-text"
  ).textContent = t("aboutDisclaimer");


  document.getElementById(
    "back-button"
  ).textContent = t("back");

  document.getElementById(
    "score-breakdown-title"
  ).textContent = t("scoreBreakdown");

  document.getElementById(
    "type-comparison-title"
  ).textContent = t("peopleTraits");

  document.getElementById(
    "analysis-title"
  ).textContent = t("analysis");

  document.getElementById(
    "harmony-label"
  ).textContent = t("harmony");

  document.getElementById(
    "coordination-label"
  ).textContent = t("coordination");

  document.getElementById(
    "chemistry-label"
  ).textContent = t("chemistry");

  document.getElementById(
    "common-title"
  ).textContent = t("common");

  document.getElementById(
    "difference-title"
  ).textContent = t("difference");

  document.getElementById(
    "coordination-title"
  ).textContent =
    t("coordinationTitle");


  document.getElementById(
    "result-disclaimer-title"
  ).textContent = t("reference");

  document.getElementById(
    "result-disclaimer-text"
  ).textContent =
    t("resultDisclaimer");

  document.getElementById(
    "restart-button"
  ).textContent = t("restart");


  document.getElementById(
    "footer-description"
  ).innerHTML =
    t("footerDescription");


  document.querySelectorAll(
    '.footer-link[data-content="calculation"]'
  ).forEach(el => {
    el.textContent = t("navCalculation");
  });

  document.querySelectorAll(
    '.footer-link[data-content="mbti"]'
  ).forEach(el => {
    el.textContent = t("navMbti");
  });

  document.querySelectorAll(
    '.footer-link[data-content="types"]'
  ).forEach(el => {
    el.textContent = t("navTypes");
  });

  document.querySelectorAll(
    '.footer-link[data-content="notice"]'
  ).forEach(el => {
    el.textContent = t("navNotice");
  });


  document.querySelectorAll(
    '.footer-policy-link[data-content="privacy"]'
  ).forEach(el => {
    el.textContent =
      getPolicyLabel("privacy");
  });

  document.querySelectorAll(
    '.footer-policy-link[data-content="terms"]'
  ).forEach(el => {
    el.textContent =
      getPolicyLabel("terms");
  });

  modalClose.setAttribute(
    "aria-label",
    t("modalClose")
  );

  populateMbtiSelects();

}


/* =========================================================
   POLICY LABELS
========================================================= */

function getPolicyLabel(type) {

  const labels = {

    ko: {
      privacy: "개인정보처리방침",
      terms: "이용약관"
    },

    en: {
      privacy: "Privacy Policy",
      terms: "Terms of Use"
    },

    ja: {
      privacy: "プライバシーポリシー",
      terms: "利用規約"
    }
  };

  const label =
    labels[currentLanguage]?.[type];

  if (!label) {
    throw new Error(
      `Missing policy label for ${currentLanguage}.${type}`
    );
  }

  return label;

}


/* =========================================================
   POPULATE MBTI SELECTS
========================================================= */

function populateMbtiSelect(selectElement, placeholder) {

  const currentValue =
    selectElement.value;

  selectElement.innerHTML = "";

  const option =
    document.createElement("option");

  option.value = "";
  option.textContent = placeholder;

  selectElement.appendChild(option);

  mbtiTypes.forEach(type => {

    const mbtiOption =
      document.createElement("option");

    mbtiOption.value = type;
    mbtiOption.textContent = type;

    selectElement.appendChild(mbtiOption);

  });

  if (mbtiData[currentValue]) {
    selectElement.value = currentValue;
  }

}


function populateMbtiSelects() {

  populateMbtiSelect(
    myMbtiSelect,
    t("myPlaceholder")
  );

  populateMbtiSelect(
    partnerMbtiSelect,
    t("partnerPlaceholder")
  );

}


/* =========================================================
   SCORE 1 — HARMONY
   40 points
   ORIGINAL LOGIC PRESERVED
========================================================= */

function calculateHarmony(typeA, typeB) {

  const a = mbtiData[typeA];
  const b = mbtiData[typeB];

  let score = 0;

  Object.keys(axisNames).forEach(axis => {

    if (a.axes[axis] === b.axes[axis]) {
      score += 10;
    } else {
      score += 6;
    }

  });

  return score;
}


/* =========================================================
   SCORE 2 — COORDINATION
   30 points
   ORIGINAL LOGIC PRESERVED
========================================================= */

function axisScore(valueA, valueB, allocation) {

  if (valueA === valueB) {
    return allocation;
  }

  return allocation * 0.6;
}


function calculateCoordination(typeA, typeB) {

  const a = mbtiData[typeA];
  const b = mbtiData[typeB];


  const communication =
    axisScore(a.axes.EI, b.axes.EI, 4) +
    axisScore(a.axes.SN, b.axes.SN, 4);


  const emotion =
    axisScore(a.axes.EI, b.axes.EI, 4) +
    axisScore(a.axes.TF, b.axes.TF, 4);


  const lifestyle =
    axisScore(a.axes.JP, b.axes.JP, 3.5) +
    axisScore(a.axes.SN, b.axes.SN, 3.5);


  const decision =
    axisScore(a.axes.TF, b.axes.TF, 3.5) +
    axisScore(a.axes.SN, b.axes.SN, 3.5);


  return {
    total: communication + emotion + lifestyle + decision,

    communication: Math.round(communication),
    emotion: Math.round(emotion),
    lifestyle: Math.round(lifestyle),
    decision: Math.round(decision)
  };

}


/* =========================================================
   TAG SCORE
   ORIGINAL LOGIC PRESERVED
========================================================= */

function calculateTagScore(tagsA, tagsB) {

  const commonTags =
    tagsA.filter(tag => tagsB.includes(tag));

  const commonCount =
    commonTags.length;

  let score = 0;

  if (commonCount === 0) score = 0;
  if (commonCount === 1) score = 4;
  if (commonCount === 2) score = 8;
  if (commonCount === 3) score = 12;
  if (commonCount >= 4) score = 15;

  return {
    score,
    commonTags
  };

}


/* =========================================================
   CHEMISTRY — 30 points
   ORIGINAL LOGIC PRESERVED
========================================================= */

function calculateChemistry(typeA, typeB) {

  const a = mbtiData[typeA];
  const b = mbtiData[typeB];

  const commonResult =
    calculateTagScore(a.tags, b.tags);

  let complementaryCount = 0;

  complementaryPairs.forEach(pair => {

    const aHasFirst =
      a.tags.includes(pair[0]);

    const aHasSecond =
      a.tags.includes(pair[1]);

    const bHasFirst =
      b.tags.includes(pair[0]);

    const bHasSecond =
      b.tags.includes(pair[1]);


    if (
      (aHasFirst && bHasSecond) ||
      (aHasSecond && bHasFirst)
    ) {
      complementaryCount++;
    }

  });


  let complementaryScore = 0;

  if (complementaryCount === 0) complementaryScore = 0;
  if (complementaryCount === 1) complementaryScore = 4;
  if (complementaryCount === 2) complementaryScore = 8;
  if (complementaryCount === 3) complementaryScore = 12;
  if (complementaryCount >= 4) complementaryScore = 15;


  return {
    total:
      commonResult.score +
      complementaryScore,

    commonScore:
      commonResult.score,

    complementaryScore,

    commonTags:
      commonResult.commonTags,

    complementaryCount
  };

}


/* =========================================================
   FINAL CALCULATION
   ORIGINAL LOGIC PRESERVED
========================================================= */

function calculateCompatibility(typeA, typeB) {

  const harmony =
    calculateHarmony(typeA, typeB);

  const coordination =
    calculateCoordination(typeA, typeB);

  const chemistry =
    calculateChemistry(typeA, typeB);


  const total =
    harmony +
    coordination.total +
    chemistry.total;


  return {

    total: Math.round(total),

    harmony,

    coordination,

    chemistry

  };

}


/* =========================================================
   SCORE DESCRIPTION
========================================================= */

function getScoreDescription(score) {

  if (score >= 85) {
    return t("scoreHigh");
  }

  if (score >= 70) {
    return t("scoreGood");
  }

  if (score >= 55) {
    return t("scoreMiddle");
  }

  return t("scoreLow");

}


/* =========================================================
   TAG RENDERING
========================================================= */

function renderTags(element, tags) {

  element.innerHTML = "";

  tags.forEach(tag => {

    const span =
      document.createElement("span");

    span.className = "tag";

    span.textContent =
      translateTag(tag);

    element.appendChild(span);

  });

}


/* =========================================================
   TRAIT RENDERING
========================================================= */

function renderTraits(element, type) {

  element.innerHTML = "";

  const traits =
    getLocalizedTraits(type);

  traits.forEach(trait => {

    const li =
      document.createElement("li");

    li.textContent = trait;

    element.appendChild(li);

  });

}


/* =========================================================
   RELATIONSHIP ANALYSIS
========================================================= */

function buildRelationshipAnalysis(typeA, typeB) {

  const [firstType, secondType] =
    [typeA, typeB].sort();

  const first = mbtiData[firstType];
  const second = mbtiData[secondType];
  const axes = Object.keys(axisNames);

  const sharedAxes =
    axes.filter(
      axis => first.axes[axis] === second.axes[axis]
    );

  const differentAxes =
    axes.filter(
      axis => first.axes[axis] !== second.axes[axis]
    );

  const sharedTags =
    first.tags
      .filter(tag => second.tags.includes(tag))
      .sort(
        (tagA, tagB) =>
          sharedTagPriority.indexOf(tagA) -
          sharedTagPriority.indexOf(tagB)
      );

  const distinctTags =
    [...new Set([
      ...first.tags.filter(tag => !second.tags.includes(tag)),
      ...second.tags.filter(tag => !first.tags.includes(tag))
    ])]
      .sort();

  const commonPoints = [];
  const differencePoints = [];
  const coordinationPoints = [];

  sharedAxes.forEach(axis => {
    commonPoints.push(
      t(`sharedAxis${axis}`).replace(
        "{preference}",
        translatePreference(axis, first.axes[axis])
      )
    );
  });

  sharedTags.slice(0, 2).forEach(tag => {
    commonPoints.push(t(sharedTagAnalysisKeys[tag]));
  });

  if (commonPoints.length === 0) {
    commonPoints.push(t("noSharedAxes"));
  }

  const maximumDifferences =
    differentAxes.length === 4 ? 3 :
      differentAxes.length >= 2 ? 2 : differentAxes.length;

  differentAxes.slice(0, maximumDifferences).forEach(axis => {
    differencePoints.push(t(`differentAxis${axis}`));
  });

  const firstTags = new Set(first.tags);
  const secondTags = new Set(second.tags);
  const complementaryPair = complementaryPairs.find(
    ([tagA, tagB]) =>
      (firstTags.has(tagA) && secondTags.has(tagB)) ||
      (firstTags.has(tagB) && secondTags.has(tagA))
  );

  if (complementaryPair) {
    const pairKey = [...complementaryPair].sort().join("|");
    differencePoints.push(
      t(complementaryAnalysisKeys[pairKey])
    );
  } else if (distinctTags.length > 0) {
    differencePoints.push(
      t("differentTagsInsight").replace(
        "{tags}",
        distinctTags.slice(0, 3).map(translateTag).join("·")
      )
    );
  } else if (differencePoints.length === 0) {
    differencePoints.push(t("sharedDifferentAxes"));
  }

  if (differentAxes.length === 0) {
    coordinationPoints.push(t("coordinationShared"));
  } else {
    const maximumCoordinationPoints =
      differentAxes.length === 4 ? 3 :
        differentAxes.length >= 2 ? 2 : 1;

    differentAxes
      .slice(0, maximumCoordinationPoints)
      .forEach(axis => {
        coordinationPoints.push(
          t(`coordinationAxis${axis}`)
        );
      });
  }

  return {
    commonPoints,
    differencePoints,
    coordinationPoints
  };

}


function renderAnalysis(typeA, typeB) {

  const analysis =
    buildRelationshipAnalysis(typeA, typeB);

  const commonPointsElement =
    document.getElementById("common-points");

  const differencePointsElement =
    document.getElementById("difference-points");

  const coordinationPointsElement =
    document.getElementById("coordination-points");


  commonPointsElement.innerHTML = "";
  differencePointsElement.innerHTML = "";
  coordinationPointsElement.innerHTML = "";


  analysis.commonPoints.forEach(text => {
    addAnalysisPoint(commonPointsElement, text);
  });

  analysis.differencePoints.forEach(text => {
    addAnalysisPoint(differencePointsElement, text);
  });

  analysis.coordinationPoints.forEach(text => {
    addAnalysisPoint(coordinationPointsElement, text);
  });

}


function renderDeepAnalysis(typeA, typeB) {

  const section =
    document.getElementById("deep-analysis-section");

  const pairKey =
    [typeA, typeB].sort().join("_");

  const labels =
    deepAnalysisLabels[currentLanguage];

  if (!labels || labels.length !== 11) {
    throw new Error(
      `Missing deep analysis labels for ${currentLanguage}`
    );
  }

  const [firstType, secondType] =
    [typeA, typeB].sort();

  const first =
    mbtiData[firstType];

  const second =
    mbtiData[secondType];

  const sharedAxes =
    Object.keys(axisNames).filter(
      axis => first.axes[axis] === second.axes[axis]
    );

  const differentAxes =
    Object.keys(axisNames).filter(
      axis => first.axes[axis] !== second.axes[axis]
    );

  const analysis =
    buildRelationshipAnalysis(typeA, typeB);

  const tagInteraction = relevantTags => {
    const sharedTags =
      relevantTags.filter(
        tag => first.tags.includes(tag) && second.tags.includes(tag)
      );

    const distinctTags =
      relevantTags.filter(
        tag => first.tags.includes(tag) !== second.tags.includes(tag)
      );

    if (distinctTags.length > 0) {
      return t("differentTagsInsight").replace(
        "{tags}",
        distinctTags.slice(0, 3).map(translateTag).join("·")
      );
    }

    if (sharedTags.length > 0) {
      return t(sharedTagAnalysisKeys[sharedTags[0]]);
    }

    return analysis.commonPoints[0];
  };

  const fallbackOverview = currentLanguage === "ko"
    ? `${firstType}와 ${secondType}는 ${sharedAxes.length > 0
      ? `${sharedAxes.map(axis => translatePreference(axis, first.axes[axis])).join(", ")}에서 비슷한 출발점을 가질 수 있습니다`
      : "네 가지 선호에서 서로 다른 출발점을 가질 수 있습니다"}. ${differentAxes.length > 0
        ? `${differentAxes.map(axis => axisNames[axis]).join(", ")}에서 중요하게 보는 순서가 달라질 수 있어, 같은 장면도 다르게 해석할 수 있습니다`
        : "비슷한 방식이 편해도 개인의 필요와 경험은 다를 수 있습니다"}. 결과를 결론으로 사용하기보다 아래 질문과 작은 실험으로 실제 필요를 확인해 보세요.`
    : [
      analysis.commonPoints[0],
      analysis.differencePoints[0],
      analysis.coordinationPoints[0],
      tagInteraction(Object.keys(sharedTagAnalysisKeys))
    ]
      .filter(Boolean)
      .join(" ");

  const overview =
    deepRelationshipContent[currentLanguage]?.[pairKey] ||
    fallbackOverview;

  if (!overview) {
    throw new Error(
      `Unable to build deep analysis overview for ${currentLanguage}.${pairKey}`
    );
  }

  const axisObservation = axis =>
    sharedAxes.includes(axis)
      ? t(`sharedAxis${axis}`).replace(
        "{preference}",
        translatePreference(axis, first.axes[axis])
      )
      : t(`differentAxis${axis}`);

  const conversation =
    [
      axisObservation("EI"),
      axisObservation("SN"),
      tagInteraction(["아이디어", "관계", "논리", "실행"]),
      t(
        differentAxes.includes("EI")
          ? "coordinationAxisEI"
          : differentAxes.includes("SN")
            ? "coordinationAxisSN"
            : differentAxes.length > 0
              ? "coordinationPoint2"
              : "coordinationShared"
      )
    ].join(" ");

  const emotionAxisObservation =
    axisObservation("TF");

  const emotionTagInteraction =
    tagInteraction(["배려", "관계", "논리", "실행"]);

  const emotionContext =
    analysis.differencePoints.find(
      point =>
        point !== emotionAxisObservation &&
        point !== emotionTagInteraction
    ) || t("coordinationAxisTF");

  const emotions =
    [
      emotionAxisObservation,
      emotionTagInteraction,
      emotionContext
    ].join(" ");

  let conflict;

  if (differentAxes.length === 0) {
    conflict =
      [
        t("sharedDifferentAxes"),
        tagInteraction(["논리", "구조", "유연성", "실행"]),
        t("coordinationShared")
      ].join(" ");
  } else {
    const conflictAxis =
      differentAxes.includes("TF")
        ? "TF"
        : differentAxes.includes("EI")
          ? "EI"
          : differentAxes.includes("SN")
            ? "SN"
            : "JP";

    conflict =
      [
        axisObservation(conflictAxis),
        tagInteraction(["논리", "구조", "유연성", "실행"]),
        t(`coordinationAxis${conflictAxis}`)
      ].join(" ");
  }

  const lifestyleParts = [
    axisObservation("JP"),
    axisObservation("SN"),
    tagInteraction(["구조", "유연성", "현실", "실행"])
  ];

  const lifestyleCoordinationAxis =
    differentAxes.includes("JP")
      ? "JP"
      : differentAxes.includes("SN")
        ? "SN"
        : differentAxes.includes("EI")
          ? "EI"
          : "";

  lifestyleParts.push(
    lifestyleCoordinationAxis
      ? t(`coordinationAxis${lifestyleCoordinationAxis}`)
      : t("coordinationShared")
  );

  const strengthPoints =
    [...analysis.commonPoints];

  complementaryPairs.forEach(pair => {
    const hasComplementaryTags =
      (first.tags.includes(pair[0]) && second.tags.includes(pair[1])) ||
      (first.tags.includes(pair[1]) && second.tags.includes(pair[0]));

    if (hasComplementaryTags) {
      const pairKey =
        [...pair].sort().join("|");

      strengthPoints.push(
        t(complementaryAnalysisKeys[pairKey])
      );
    }
  });

  const strengths =
    strengthPoints
      .filter((item, index, items) => items.indexOf(item) === index)
      .slice(0, 3);

  const cautionPoints =
    [...analysis.differencePoints];

  if (cautionPoints.length < 2) {
    cautionPoints.push(
      differentAxes.length > 0
        ? t(`coordinationAxis${differentAxes[0]}`)
        : t("coordinationShared")
    );
  }

  if (cautionPoints.length < 2) {
    cautionPoints.push(t("coordinationPoint1"));
  }

  const cautions =
    cautionPoints.slice(0, 3);

  const advice =
    [
      ...analysis.coordinationPoints,
      t("coordinationPoint1"),
      t("coordinationPoint2")
    ]
      .filter((item, index, items) => items.indexOf(item) === index)
      .slice(0, 3);

  const firstDifference = differentAxes[0];
  const koreanQuestions = {
    EI: "대화하거나 쉬는 방식이 다를 때, 지금은 함께 이야기할지 각자 정리할지 어떻게 알려 주면 편할까?",
    SN: "구체적인 정보와 큰 방향 중 무엇을 먼저 확인하면 이 상황을 함께 이해하기 쉬울까?",
    TF: "이 결정에서 각자가 중요하게 보는 기준과 서로에게 미칠 영향은 무엇일까?",
    JP: "미리 정할 것과 상황에 맞춰 정할 것을 어디까지 나누면 둘 다 편할까?"
  };
  const practicalQuestion = currentLanguage === "ko"
    ? (koreanQuestions[firstDifference] || "최근에 서로 편했던 순간과 불편했던 순간은 무엇이었고, 다음에는 무엇을 다르게 해 볼까?")
    : t("coordinationPoint1");
  const practicalExperiment = currentLanguage === "ko"
    ? (firstDifference
      ? `${t(`coordinationAxis${firstDifference}`)}를 한 번만 정해진 기간 동안 시도하고, 끝난 뒤 무엇이 도움이 되었는지 확인해 보세요.`
      : "이번 주에 서로 편했던 방식을 번갈아 한 번씩 사용해 보고, 어느 방식이 도움이 되었는지 이야기해 보세요.")
    : t("coordinationPoint2");

  const analysisLists = [
    ["common-points", strengths],
    ["difference-points", cautions],
    ["coordination-points", advice]
  ];

  analysisLists.forEach(([id, items]) => {
    const list =
      document.getElementById(id);

    list.innerHTML = "";

    items.forEach(text => {
      addAnalysisPoint(list, text);
    });
  });

  const paragraphs = {
    "deep-analysis-overview": overview,
    "deep-analysis-conversation": conversation,
    "deep-analysis-emotions": emotions,
    "deep-analysis-conflict": conflict,
    "deep-analysis-lifestyle": lifestyleParts.join(" "),
    "deep-analysis-question": practicalQuestion,
    "deep-analysis-experiment": practicalExperiment
  };

  Object.entries(paragraphs).forEach(([id, text]) => {
    document.getElementById(id).textContent = text;
  });

  const titles = [
    ["deep-analysis-title", labels[0]],
    ["deep-analysis-overview-title", labels[1]],
    ["deep-analysis-conversation-title", labels[2]],
    ["deep-analysis-emotions-title", labels[3]],
    ["deep-analysis-conflict-title", labels[4]],
    ["deep-analysis-lifestyle-title", labels[5]],
    ["deep-analysis-question-title", labels[9]],
    ["deep-analysis-experiment-title", labels[10]],
    ["common-title", labels[6]],
    ["difference-title", labels[7]],
    ["coordination-title", labels[8]]
  ];

  titles.forEach(([id, text]) => {
    document.getElementById(id).textContent = text;
  });

  document.getElementById(
    "deep-analysis-section-number"
  ).textContent = "03";

  document.getElementById(
    "analysis-section-number"
  ).textContent = "04";

  section.classList.remove("hidden");

}


function addAnalysisPoint(element, text) {

  const li =
    document.createElement("li");

  li.textContent = text;

  element.appendChild(li);

}


/* =========================================================
   RENDER RESULT
========================================================= */

function renderResult(typeA, typeB) {

  const result =
    calculateCompatibility(
      typeA,
      typeB
    );


  document.getElementById(
    "result-my-type"
  ).textContent = typeA;

  document.getElementById(
    "result-partner-type"
  ).textContent = typeB;


  document.getElementById(
    "total-score"
  ).textContent =
    result.total;


  document.getElementById(
    "score-unit"
  ).textContent =
    languageConfig[currentLanguage]
      .scoreUnit;


  document.getElementById(
    "score-description"
  ).textContent =
    getScoreDescription(
      result.total
    );


  document.getElementById(
    "harmony-score"
  ).textContent =
    result.harmony;


  document.getElementById(
    "coordination-score"
  ).textContent =
    Math.round(
      result.coordination.total
    );


  document.getElementById(
    "chemistry-score"
  ).textContent =
    result.chemistry.total;


  document.getElementById(
    "harmony-bar"
  ).style.width =
    `${(result.harmony / 40) * 100}%`;


  document.getElementById(
    "coordination-bar"
  ).style.width =
    `${(result.coordination.total / 30) * 100}%`;


  document.getElementById(
    "chemistry-bar"
  ).style.width =
    `${(result.chemistry.total / 30) * 100}%`;


  document.getElementById(
    "my-type-title"
  ).textContent = typeA;


  document.getElementById(
    "partner-type-title"
  ).textContent = typeB;


  renderTags(
    document.getElementById("my-tags"),
    mbtiData[typeA].tags
  );


  renderTags(
    document.getElementById("partner-tags"),
    mbtiData[typeB].tags
  );


  renderTraits(
    document.getElementById("my-traits"),
    typeA
  );


  renderTraits(
    document.getElementById("partner-traits"),
    typeB
  );


  renderAnalysis(
    typeA,
    typeB
  );

  renderDeepAnalysis(typeA, typeB);

}


/* =========================================================
   SCREEN TRANSITION
========================================================= */

function showResultScreen() {

  selectionScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


function showSelectionScreen() {

  resultScreen.classList.add("hidden");

  selectionScreen.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================================================
   ANALYZE BUTTON
========================================================= */

analyzeButton.addEventListener(
  "click",
  () => {

    const myType =
      myMbtiSelect.value;

    const partnerType =
      partnerMbtiSelect.value;


    if (!myType || !partnerType) {

      alert(
        getAlertMessage()
      );

      return;

    }


    renderResult(
      myType,
      partnerType
    );

    showResultScreen();

  }
);


/* =========================================================
   ALERT
========================================================= */

function getAlertMessage() {

  const messages = {

    ko: "두 사람의 MBTI를 모두 선택해주세요.",

    en: "Please select both MBTI types.",

    ja: "二人のMBTIを両方選択してください。"
  };

  const message =
    messages[currentLanguage];

  if (!message) {
    throw new Error(
      `Missing validation message for ${currentLanguage}`
    );
  }

  return message;

}


/* =========================================================
   BACK / RESTART
========================================================= */

backButton.addEventListener(
  "click",
  () => {
    showSelectionScreen();
  }
);


restartButton.addEventListener(
  "click",
  () => {
    showSelectionScreen();
  }
);


brandLink.addEventListener(
  "click",
  event => {

    event.preventDefault();

    showSelectionScreen();

  }
);


/* =========================================================
   INFORMATION CONTENT
========================================================= */

function getCalculationContent() {



  return t("modalCalculation");

}


/* =========================================================
   OTHER MODALS
========================================================= */

function getMbtiContent() {



  return t("modalMbti");

}


function getNoticeContent() {



  return t("modalNotice");

}


function getTypesContent() {

  let typeCards = "";

  mbtiTypes.forEach(type => {

    const data =
      mbtiData[type];

    const tags =
      data.tags
        .map(
          tag =>
            `<span>${translateTag(tag)}</span>`
        )
        .join("");

    typeCards += `
      <div class="modal-type-item">
        <span class="modal-type-code">
          ${type}
        </span>

        <div class="modal-type-tags">
          ${tags}
        </div>
      </div>
    `;

  });


  return `
    <p class="modal-eyebrow">16 PERSONALITY TYPES</p>

    <h2>
      ${t("typesTitle")}
    </h2>

    <p>
      ${t("typesDescription")}
    </p>

    <div class="modal-type-grid">
      ${typeCards}
    </div>
  `;

}


/* =========================================================
   PRIVACY / TERMS
========================================================= */

function getPrivacyContent() {



  return t("modalPrivacy");

}


function getTermsContent() {



  return t("modalTerms");

}

/* =========================================================
   MODAL
========================================================= */

function openModal(type) {

  let content = "";


  if (type === "calculation") {
    content =
      getCalculationContent();
  }

  if (type === "mbti") {
    content =
      getMbtiContent();
  }

  if (type === "types") {
    content =
      getTypesContent();
  }

  if (type === "notice") {
    content =
      getNoticeContent();
  }

  if (type === "privacy") {
    content =
      getPrivacyContent();
  }

  if (type === "terms") {
    content =
      getTermsContent();
  }

  modalContent.innerHTML =
    content;
  modalContent.querySelectorAll(".modal-eyebrow").forEach(element => {
    element.lang = "en";
    element.dir = "ltr";
    element.dataset.languageLock = "en";
  });

  const heading = modalContent.querySelector("h1, h2, h3");
  if (heading) {
    heading.id = "modal-title";
    modalDialog.setAttribute("aria-labelledby", "modal-title");
  }

  modalOpener = document.activeElement;

  contentModal.classList.remove(
    "hidden"
  );

  document.body.style.overflow =
    "hidden";

  modalClose.focus();

}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal() {

  contentModal.classList.add(
    "hidden"
  );

  document.body.style.overflow =
    "";

  if (modalOpener && modalOpener.isConnected) {
    modalOpener.focus();
  }
  modalOpener = null;

}


/* =========================================================
   INFORMATION BUTTONS
========================================================= */

document
  .querySelectorAll("[data-content]")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const contentType =
          button.dataset.content;

        openModal(contentType);

      }
    );

  });


headerInfoButton.addEventListener(
  "click",
  () => {

    openModal(
      "calculation"
    );

  }
);


modalClose.addEventListener(
  "click",
  () => {

    closeModal();

  }
);


modalClose.setAttribute(
  "aria-label",
  t("modalClose")
);


modalOverlay.addEventListener(
  "click",
  () => {

    closeModal();

  }
);


document.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Escape" &&
      !contentModal.classList.contains(
        "hidden"
      )
    ) {

      closeModal();

    }

  }
);


/* =========================================================
   LANGUAGE SELECTOR EVENT
========================================================= */

languageSelector.addEventListener(
  "change",
  event => {

    applyLanguage(
      event.target.value
    );

  }
);


/* =========================================================
   INITIAL STATE
========================================================= */

applyLanguage(
  currentLanguage
);


console.log(
  "MBTI MATCH multilingual version loaded successfully."
);
