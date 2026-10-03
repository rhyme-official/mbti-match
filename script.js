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

const axisPreferenceNames = {
  EI: { E: "외향", I: "내향" },
  SN: { S: "감각", N: "직관" },
  TF: { T: "사고", F: "감정" },
  JP: { J: "판단", P: "인식" }
};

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
  },
  "zh-CN": {
    locale: "zh-CN",
    dir: "ltr",
    scoreUnit: "分"
  },
  "zh-TW": {
    locale: "zh-TW",
    dir: "ltr",
    scoreUnit: "分"
  },
  es: {
    locale: "es-ES",
    dir: "ltr",
    scoreUnit: "puntos"
  },
  fr: {
    locale: "fr-FR",
    dir: "ltr",
    scoreUnit: "pts"
  },
  de: {
    locale: "de-DE",
    dir: "ltr",
    scoreUnit: "Pkt."
  },
  "pt-BR": {
    locale: "pt-BR",
    dir: "ltr",
    scoreUnit: "pts"
  },
  hi: {
    locale: "hi-IN",
    dir: "ltr",
    scoreUnit: "अंक"
  },
  id: {
    locale: "id-ID",
    dir: "ltr",
    scoreUnit: "poin"
  },
  vi: {
    locale: "vi-VN",
    dir: "ltr",
    scoreUnit: "điểm"
  },
  tr: {
    locale: "tr-TR",
    dir: "ltr",
    scoreUnit: "puan"
  },
  it: {
    locale: "it-IT",
    dir: "ltr",
    scoreUnit: "pt"
  },
  ru: {
    locale: "ru-RU",
    dir: "ltr",
    scoreUnit: "балл"
  },
  nl: {
    locale: "nl-NL",
    dir: "ltr",
    scoreUnit: "pt."
  },
  pl: {
    locale: "pl-PL",
    dir: "ltr",
    scoreUnit: "pkt"
  },
  ar: {
    locale: "ar-SA",
    dir: "rtl",
    scoreUnit: "نقطة"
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
    myMbti: "MY MBTI",
    partnerMbti: "PARTNER MBTI",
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
    myMbti: "MY MBTI",
    partnerMbti: "PARTNER MBTI",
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
    myMbti: "MY MBTI",
    partnerMbti: "PARTNER MBTI",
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
  },

  "zh-CN": {
    navCalculation: "评分计算方式",
    navMbti: "什么是MBTI？",
    navTypes: "16种类型",
    navNotice: "注意事项",
    navLabel: "主导航",
    languageLabel: "选择语言",

    heroTitle: "我们两个<br>合得来吗？",
    heroDescription: "根据两人的MBTI，<br>了解关系中可能出现的相似点与差异。",
    myMbti: "我的 MBTI",
    partnerMbti: "对方 MBTI",
    myPlaceholder: "选择我的MBTI",
    partnerPlaceholder: "选择对方MBTI",
    analyze: "查看匹配度",
    heroNote: "仅凭MBTI无法判断一段关系的好坏。",

    aboutHeading: "匹配度不是<br>一个数字就能决定的。",
    aboutDescription: "MBTI MATCH不会只从一个角度判断两个人，而是从多个关系因素进行观察。",

    harmony: "性格协调",
    coordination: "关系协调",
    chemistry: "关系默契",

    method1: "比较E/I、S/N、T/F、J/P四个偏好指标，了解两人的基本性格差异。",
    method2: "观察沟通方式、情感表达、生活节奏和决策方式可能存在的差异。",
    method3: "同时观察相似偏好带来的共同点，以及不同偏好可能产生的互补性。",

    reference: "参考说明",
    aboutDisclaimer: "该匹配分数是MBTI MATCH根据MBTI偏好制作的关系参考指标。仅凭MBTI无法预测真实关系是否成功或两人的实际匹配程度。",

    back: "← 重新选择",
    scoreBreakdown: "匹配分数组成",
    peopleTraits: "两人的性格倾向",
    analysis: "关系中值得关注的部分",
    common: "自然契合的部分",
    difference: "不同的性格倾向",
    coordinationTitle: "可以一起协调的部分",

    resultDisclaimer: "本结果是根据MBTI偏好制作的参考内容。真实关系会受到个人经历、价值观和环境等因素影响。",

    restart: "重新测试",

    footerDescription: "了解两人的MBTI倾向<br>看看彼此的差异。",

    modalClose: "关闭",

    scoreHigh: "两人在许多方面自然契合，同时存在共同点和互补优势。",
    scoreGood: "两人既有相似之处，也有不同之处。理解这些差异可能有助于发现关系中的优势。",
    scoreMiddle: "两人的不同偏好比较明显。理解并协调这些差异可能会比较重要。",
    scoreLow: "两人存在较多不同偏好。把这些差异看作关系特点可能会有所帮助。",

    commonEmpty: "相比共同标签，彼此不同的性格倾向更加明显。",
    commonPoint: "在与“{tag}”相关的倾向上可以发现共同点。",
    differenceEmpty: "主要标签中存在许多共同倾向。",
    differencePoint: "在与“{tag}”相关的倾向上可能出现不同的优势。",
    coordinationPoint1: "当两人的偏好方式不同时，不要马上认为对方的方式是错误的。",
    coordinationPoint2: "在存在差异的领域，可以轮流采用双方更习惯的方式。",

    tags: {
      관계: "关系",
      실행: "行动",
      현실: "现实",
      아이디어: "想法",
      논리: "逻辑",
      배려: "体贴",
      구조: "结构",
      유연성: "灵活"
    }
  },

  "zh-TW": {
    navCalculation: "評分計算方式",
    navMbti: "什麼是MBTI？",
    navTypes: "16種人格類型",
    navNotice: "注意事項",
    navLabel: "主導覽",
    languageLabel: "選擇語言",

    heroTitle: "我們兩個<br>合得來嗎？",
    heroDescription: "根據兩人的MBTI，<br>了解關係中可能出現的相似點與差異。",
    myMbti: "我的 MBTI",
    partnerMbti: "對方 MBTI",
    myPlaceholder: "選擇我的MBTI",
    partnerPlaceholder: "選擇對方MBTI",
    analyze: "查看匹配度",
    heroNote: "僅憑MBTI無法判斷一段關係的好壞。",

    aboutHeading: "匹配度不是<br>一個數字就能決定的。",
    aboutDescription: "MBTI MATCH不只從單一角度判斷兩個人，而是從多個關係因素進行觀察。",

    harmony: "性格協調",
    coordination: "關係協調",
    chemistry: "關係默契",

    method1: "比較E/I、S/N、T/F、J/P四個偏好指標，了解兩人的基本性格差異。",
    method2: "觀察溝通方式、情感表達、生活節奏與決策方式可能存在的差異。",
    method3: "同時觀察相似偏好帶來的共同點，以及不同偏好可能產生的互補性。",

    reference: "參考說明",
    aboutDisclaimer: "此匹配分數是MBTI MATCH根據MBTI偏好製作的關係參考指標。僅憑MBTI無法預測真實關係是否成功或兩人的實際匹配程度。",

    back: "← 重新選擇",
    scoreBreakdown: "匹配分數構成",
    peopleTraits: "兩人的性格傾向",
    analysis: "關係中值得注意的部分",
    common: "自然契合的部分",
    difference: "不同的性格傾向",
    coordinationTitle: "可以一起協調的部分",

    resultDisclaimer: "本結果是根據MBTI偏好製作的參考內容。真實關係會受到個人經歷、價值觀與環境等因素影響。",

    restart: "重新測試",

    footerDescription: "了解兩人的MBTI傾向<br>看看彼此的差異。",

    modalClose: "關閉",

    scoreHigh: "兩人在許多方面自然契合，同時存在共同點與互補優勢。",
    scoreGood: "兩人既有相似之處，也有不同之處。理解這些差異可能有助於發現關係中的優勢。",
    scoreMiddle: "兩人的不同偏好比較明顯。理解並協調這些差異可能會比較重要。",
    scoreLow: "兩人存在較多不同偏好。把這些差異視為關係特點可能會有所幫助。",

    commonEmpty: "相比共同標籤，彼此不同的性格傾向更加明顯。",
    commonPoint: "在與「{tag}」相關的傾向上可以發現共同點。",
    differenceEmpty: "主要標籤中存在許多共同傾向。",
    differencePoint: "在與「{tag}」相關的傾向上可能出現不同的優勢。",
    coordinationPoint1: "當兩人的偏好方式不同時，不要立即認為對方的方式是錯誤的。",
    coordinationPoint2: "在存在差異的領域，可以輪流採用雙方較習慣的方式。",

    tags: {
      관계: "關係",
      실행: "行動",
      현실: "現實",
      아이디어: "想法",
      논리: "邏輯",
      배려: "體貼",
      구조: "結構",
      유연성: "彈性"
    }
  },

  es: {
    navCalculation: "Cómo se calcula",
    navMbti: "¿Qué es MBTI?",
    navTypes: "16 tipos",
    navNotice: "Lo que debes saber",
    navLabel: "Navegación principal",
    languageLabel: "Seleccionar idioma",

    heroTitle: "¿Qué tan bien<br>combinamos?",
    heroDescription: "Explora, a partir de sus MBTI,<br>las similitudes y diferencias que pueden aparecer en la relación.",
    myMbti: "MI MBTI",
    partnerMbti: "MBTI DE LA PAREJA",
    myPlaceholder: "Selecciona mi MBTI",
    partnerPlaceholder: "Selecciona el MBTI de la pareja",
    analyze: "Ver compatibilidad",
    heroNote: "El MBTI por sí solo no puede determinar si una relación es buena o mala.",

    aboutHeading: "La compatibilidad<br>no depende de un solo número.",
    aboutDescription: "MBTI MATCH observa varios factores de la relación en lugar de juzgar a dos personas desde una sola perspectiva.",

    harmony: "Armonía de preferencias",
    coordination: "Coordinación de la relación",
    chemistry: "Química de la relación",

    method1: "Comparamos E/I, S/N, T/F y J/P para explorar las diferencias básicas entre ambos.",
    method2: "Observamos posibles diferencias en comunicación, expresión emocional, ritmo de vida y toma de decisiones.",
    method3: "Consideramos tanto las similitudes como las posibilidades de complementarse mediante preferencias diferentes.",

    reference: "Referencia",
    aboutDisclaimer: "Esta puntuación es un indicador de referencia creado por MBTI MATCH para explorar características de la relación. El MBTI por sí solo no puede predecir el éxito o la compatibilidad real.",

    back: "← Elegir de nuevo",
    scoreBreakdown: "Composición de la puntuación",
    peopleTraits: "Sus preferencias",
    analysis: "Aspectos a explorar",
    common: "Puntos en común",
    difference: "Preferencias diferentes",
    coordinationTitle: "Aspectos para coordinar",

    resultDisclaimer: "Este resultado es contenido de referencia basado en preferencias MBTI. Las relaciones reales pueden variar según las experiencias, valores y circunstancias personales.",

    restart: "Hacer el test de nuevo",

    footerDescription: "Comprende las preferencias MBTI de ambos<br>y explora sus diferencias.",

    modalClose: "Cerrar",

    scoreHigh: "Hay muchas áreas donde sus preferencias coinciden naturalmente, junto con similitudes y fortalezas complementarias.",
    scoreGood: "Hay similitudes y diferencias. Comprender esas diferencias puede ayudar a descubrir fortalezas en la relación.",
    scoreMiddle: "Sus preferencias diferentes son relativamente claras. Comprender y coordinar esas diferencias puede ser importante.",
    scoreLow: "Hay muchas preferencias diferentes. Puede ser útil entender esas diferencias como características de la relación.",

    commonEmpty: "Las preferencias diferentes son más visibles que las etiquetas compartidas.",
    commonPoint: "Pueden encontrar puntos en común en preferencias relacionadas con {tag}.",
    differenceEmpty: "Comparten muchas de las principales preferencias.",
    differencePoint: "Pueden aparecer fortalezas diferentes en preferencias relacionadas con {tag}.",
    coordinationPoint1: "Cuando sus formas preferidas son diferentes, es importante no considerar inmediatamente incorrecta la forma de la otra persona.",
    coordinationPoint2: "En las áreas con diferencias, pueden alternar entre las formas que resulten cómodas para cada uno.",

    tags: {
      관계: "Relación",
      실행: "Acción",
      현실: "Realidad",
      아이디어: "Ideas",
      논리: "Lógica",
      배려: "Cuidado",
      구조: "Estructura",
      유연성: "Flexibilidad"
    }
  },

  fr: {
    navCalculation: "Comment le score est calculé",
    navMbti: "Qu'est-ce que le MBTI ?",
    navTypes: "16 types",
    navNotice: "À savoir",
    navLabel: "Navigation principale",
    languageLabel: "Choisir la langue",

    heroTitle: "À quel point<br>sommes-nous compatibles ?",
    heroDescription: "À partir de vos MBTI, explorez<br>les similitudes et différences possibles dans votre relation.",
    myMbti: "MON MBTI",
    partnerMbti: "MBTI DU PARTENAIRE",
    myPlaceholder: "Choisir mon MBTI",
    partnerPlaceholder: "Choisir le MBTI du partenaire",
    analyze: "Voir la compatibilité",
    heroNote: "Le MBTI seul ne permet pas de déterminer si une relation est bonne ou mauvaise.",

    aboutHeading: "La compatibilité<br>ne se résume pas à un chiffre.",
    aboutDescription: "MBTI MATCH examine plusieurs aspects de la relation au lieu de juger deux personnes selon un seul point de vue.",

    harmony: "Harmonie des préférences",
    coordination: "Coordination de la relation",
    chemistry: "Alchimie relationnelle",

    method1: "Nous comparons E/I, S/N, T/F et J/P afin d'explorer les différences fondamentales.",
    method2: "Nous observons les différences possibles dans la communication, l'expression émotionnelle, le rythme de vie et les décisions.",
    method3: "Nous considérons les similitudes ainsi que les possibilités de complémentarité entre préférences différentes.",

    reference: "À titre indicatif",
    aboutDisclaimer: "Ce score est un indicateur de référence créé par MBTI MATCH pour explorer les caractéristiques d'une relation. Le MBTI seul ne peut pas prédire la réussite ou la compatibilité réelle.",

    back: "← Choisir à nouveau",
    scoreBreakdown: "Composition du score",
    peopleTraits: "Vos préférences",
    analysis: "Points à observer",
    common: "Points communs naturels",
    difference: "Préférences différentes",
    coordinationTitle: "Points à coordonner",

    resultDisclaimer: "Ce résultat est un contenu de référence basé sur les préférences MBTI. Les relations réelles peuvent varier selon les expériences, les valeurs et les circonstances personnelles.",

    restart: "Refaire le test",

    footerDescription: "Comprenez les préférences MBTI de chacun<br>et explorez vos différences.",

    modalClose: "Fermer",

    scoreHigh: "De nombreuses préférences s'accordent naturellement, avec à la fois des similitudes et des forces complémentaires.",
    scoreGood: "Il existe des similitudes et des différences. Comprendre ces différences peut aider à découvrir les forces de la relation.",
    scoreMiddle: "Vos préférences différentes sont assez marquées. Les comprendre et les coordonner peut être important.",
    scoreLow: "De nombreuses préférences diffèrent. Il peut être utile de considérer ces différences comme des caractéristiques de la relation.",

    commonEmpty: "Les préférences différentes sont plus visibles que les caractéristiques communes.",
    commonPoint: "Vous pouvez trouver des points communs dans les préférences liées à {tag}.",
    differenceEmpty: "De nombreuses préférences principales sont communes.",
    differencePoint: "Des forces différentes peuvent apparaître dans les préférences liées à {tag}.",
    coordinationPoint1: "Lorsque vos façons de faire diffèrent, il est important de ne pas considérer immédiatement celle de l'autre comme incorrecte.",
    coordinationPoint2: "Dans les domaines où vous différez, vous pouvez alterner entre les méthodes qui conviennent à chacun.",

    tags: {
      관계: "Relation",
      실행: "Action",
      현실: "Pratique",
      아이디어: "Idées",
      논리: "Logique",
      배려: "Attention",
      구조: "Structure",
      유연성: "Flexibilité"
    }
  },

  de: {
    navCalculation: "Berechnung",
    navMbti: "Was ist MBTI?",
    navTypes: "16 Typen",
    navNotice: "Wissenswertes",
    navLabel: "Hauptnavigation",
    languageLabel: "Sprache auswählen",

    heroTitle: "Wie gut<br>passen wir zusammen?",
    heroDescription: "Entdecke anhand eurer MBTI-Typen<br>mögliche Gemeinsamkeiten und Unterschiede in eurer Beziehung.",
    myMbti: "MEIN MBTI",
    partnerMbti: "MBTI DES PARTNERS",
    myPlaceholder: "Mein MBTI auswählen",
    partnerPlaceholder: "MBTI des Partners auswählen",
    analyze: "Kompatibilität ansehen",
    heroNote: "MBTI allein kann nicht bestimmen, ob eine Beziehung gut oder schlecht ist.",

    aboutHeading: "Kompatibilität<br>ist mehr als eine Zahl.",
    aboutDescription: "MBTI MATCH betrachtet mehrere Beziehungsfaktoren, statt zwei Menschen nur aus einer Perspektive zu beurteilen.",

    harmony: "Präferenz-Harmonie",
    coordination: "Beziehungsabstimmung",
    chemistry: "Beziehungs-Chemie",

    method1: "Wir vergleichen E/I, S/N, T/F und J/P, um grundlegende Unterschiede zu betrachten.",
    method2: "Wir betrachten mögliche Unterschiede bei Kommunikation, Gefühlsausdruck, Lebensrhythmus und Entscheidungen.",
    method3: "Wir betrachten Gemeinsamkeiten sowie mögliche Ergänzungen durch unterschiedliche Präferenzen.",

    reference: "Hinweis",
    aboutDisclaimer: "Dieser Kompatibilitätswert ist ein von MBTI MATCH erstellter Referenzwert. MBTI allein kann den Erfolg oder die tatsächliche Kompatibilität einer Beziehung nicht vorhersagen.",

    back: "← Erneut auswählen",
    scoreBreakdown: "Zusammensetzung des Scores",
    peopleTraits: "Eure Präferenzen",
    analysis: "Worauf man achten kann",
    common: "Natürliche Gemeinsamkeiten",
    difference: "Unterschiedliche Präferenzen",
    coordinationTitle: "Gemeinsam abstimmen",

    resultDisclaimer: "Dieses Ergebnis ist ein Referenzinhalt auf Grundlage von MBTI-Präferenzen. Tatsächliche Beziehungen können sich je nach Erfahrungen, Werten und Umständen unterscheiden.",

    restart: "Test wiederholen",

    footerDescription: "Versteht eure MBTI-Präferenzen<br>und entdeckt eure Unterschiede.",

    modalClose: "Schließen",

    scoreHigh: "Es gibt viele Bereiche, in denen eure Präferenzen natürlich übereinstimmen, sowie gemeinsame und ergänzende Stärken.",
    scoreGood: "Es gibt sowohl Gemeinsamkeiten als auch Unterschiede. Das Verständnis dieser Unterschiede kann helfen, Stärken der Beziehung zu entdecken.",
    scoreMiddle: "Eure unterschiedlichen Präferenzen sind relativ deutlich. Sie zu verstehen und abzustimmen kann wichtig sein.",
    scoreLow: "Viele Präferenzen unterscheiden sich. Es kann hilfreich sein, diese Unterschiede als Eigenschaften der Beziehung zu betrachten.",

    commonEmpty: "Unterschiedliche Präferenzen sind deutlicher als gemeinsame Tags.",
    commonPoint: "Bei Präferenzen rund um {tag} können Gemeinsamkeiten entstehen.",
    differenceEmpty: "Viele der wichtigsten Präferenzen sind gemeinsam.",
    differencePoint: "Bei Präferenzen rund um {tag} können unterschiedliche Stärken auftreten.",
    coordinationPoint1: "Wenn eure bevorzugten Vorgehensweisen unterschiedlich sind, sollte man die Methode des anderen nicht sofort als falsch betrachten.",
    coordinationPoint2: "In Bereichen mit Unterschieden könnt ihr abwechselnd die bevorzugte Vorgehensweise des jeweils anderen nutzen.",

    tags: {
      관계: "Beziehung",
      실행: "Handeln",
      현실: "Praxis",
      아이디어: "Ideen",
      논리: "Logik",
      배려: "Fürsorge",
      구조: "Struktur",
      유연성: "Flexibilität"
    }
  },

  "pt-BR": {
    navCalculation: "Como é calculado",
    navMbti: "O que é MBTI?",
    navTypes: "16 tipos",
    navNotice: "O que saber",
    navLabel: "Navegação principal",
    languageLabel: "Selecionar idioma",

    heroTitle: "O quanto<br>combinamos?",
    heroDescription: "Com base nos MBTI de vocês,<br>explore semelhanças e diferenças que podem aparecer na relação.",
    myMbti: "MEU MBTI",
    partnerMbti: "MBTI DO PARCEIRO",
    myPlaceholder: "Selecione meu MBTI",
    partnerPlaceholder: "Selecione o MBTI do parceiro",
    analyze: "Ver compatibilidade",
    heroNote: "O MBTI sozinho não pode determinar se uma relação é boa ou ruim.",

    aboutHeading: "Compatibilidade<br>é mais do que um número.",
    aboutDescription: "O MBTI MATCH observa vários fatores da relação em vez de julgar duas pessoas por uma única perspectiva.",

    harmony: "Harmonia de preferências",
    coordination: "Coordenação da relação",
    chemistry: "Química da relação",

    method1: "Comparamos E/I, S/N, T/F e J/P para explorar diferenças básicas entre vocês.",
    method2: "Observamos possíveis diferenças na comunicação, expressão emocional, ritmo de vida e tomada de decisões.",
    method3: "Consideramos tanto as semelhanças quanto as possibilidades de complementaridade entre preferências diferentes.",

    reference: "Referência",
    aboutDisclaimer: "Esta pontuação é um indicador de referência criado pelo MBTI MATCH para explorar características da relação. O MBTI sozinho não pode prever o sucesso ou a compatibilidade real.",

    back: "← Escolher novamente",
    scoreBreakdown: "Composição da pontuação",
    peopleTraits: "Suas preferências",
    analysis: "Pontos para observar",
    common: "Pontos em comum",
    difference: "Preferências diferentes",
    coordinationTitle: "Pontos para coordenar",

    resultDisclaimer: "Este resultado é um conteúdo de referência baseado nas preferências MBTI. Relações reais podem variar conforme experiências, valores e circunstâncias pessoais.",

    restart: "Refazer o teste",

    footerDescription: "Entenda as preferências MBTI de vocês<br>e explore suas diferenças.",

    modalClose: "Fechar",

    scoreHigh: "Há muitas áreas em que suas preferências combinam naturalmente, além de semelhanças e forças complementares.",
    scoreGood: "Há semelhanças e diferenças. Entender essas diferenças pode ajudar a descobrir pontos fortes na relação.",
    scoreMiddle: "As preferências diferentes são relativamente claras. Entendê-las e coordená-las pode ser importante.",
    scoreLow: "Há muitas preferências diferentes. Pode ser útil enxergar essas diferenças como características da relação.",

    commonEmpty: "As preferências diferentes aparecem mais do que as características compartilhadas.",
    commonPoint: "Vocês podem encontrar pontos em comum em preferências relacionadas a {tag}.",
    differenceEmpty: "Muitas das principais preferências são compartilhadas.",
    differencePoint: "Podem surgir forças diferentes em preferências relacionadas a {tag}.",
    coordinationPoint1: "Quando as formas preferidas de agir são diferentes, é importante não considerar imediatamente a forma da outra pessoa como errada.",
    coordinationPoint2: "Nas áreas com diferenças, vocês podem alternar entre as formas que são mais confortáveis para cada um.",

    tags: {
      관계: "Relação",
      실행: "Ação",
      현실: "Prático",
      아이디어: "Ideias",
      논리: "Lógica",
      배려: "Cuidado",
      구조: "Estrutura",
      유연성: "Flexibilidade"
    }
  },

  hi: {
    navCalculation: "स्कोर कैसे तय होता है",
    navMbti: "MBTI क्या है?",
    navTypes: "16 प्रकार",
    navNotice: "ध्यान देने योग्य बातें",
    navLabel: "मुख्य नेविगेशन",
    languageLabel: "भाषा चुनें",

    heroTitle: "हम दोनों<br>कितने मेल खाते हैं?",
    heroDescription: "दोनों के MBTI के आधार पर<br>रिश्ते में दिखाई देने वाली समानताओं और अंतर को देखें।",
    myMbti: "मेरा MBTI",
    partnerMbti: "पार्टनर का MBTI",
    myPlaceholder: "मेरा MBTI चुनें",
    partnerPlaceholder: "पार्टनर का MBTI चुनें",
    analyze: "अनुकूलता देखें",
    heroNote: "केवल MBTI से किसी रिश्ते को अच्छा या बुरा नहीं बताया जा सकता।",

    aboutHeading: "अनुकूलता<br>सिर्फ एक संख्या नहीं है।",
    aboutDescription: "MBTI MATCH केवल एक दृष्टिकोण से निर्णय लेने के बजाय रिश्ते के कई पहलुओं को देखता है।",

    harmony: "प्राथमिकताओं का सामंजस्य",
    coordination: "रिश्ते का समन्वय",
    chemistry: "रिश्ते की केमिस्ट्री",

    method1: "E/I, S/N, T/F और J/P की तुलना करके दोनों के मूल स्वभाव के अंतर को देखते हैं।",
    method2: "संचार, भावनात्मक अभिव्यक्ति, दैनिक लय और निर्णय लेने में संभावित अंतर देखते हैं।",
    method3: "समानताओं और अलग प्राथमिकताओं से बनने वाली पूरकता दोनों को देखते हैं।",

    reference: "संदर्भ",
    aboutDisclaimer: "यह स्कोर MBTI MATCH द्वारा रिश्ते की विशेषताओं को समझने के लिए बनाया गया संदर्भ संकेतक है। केवल MBTI से वास्तविक रिश्ते की सफलता या अनुकूलता की भविष्यवाणी नहीं की जा सकती।",

    back: "← फिर चुनें",
    scoreBreakdown: "अनुकूलता स्कोर",
    peopleTraits: "आपकी प्राथमिकताएँ",
    analysis: "रिश्ते में ध्यान देने योग्य बातें",
    common: "स्वाभाविक समानताएँ",
    difference: "अलग प्राथमिकताएँ",
    coordinationTitle: "मिलकर समन्वय करने वाले हिस्से",

    resultDisclaimer: "यह परिणाम MBTI प्राथमिकताओं पर आधारित संदर्भ सामग्री है। वास्तविक रिश्ते व्यक्तिगत अनुभव, मूल्यों और परिस्थितियों के अनुसार अलग हो सकते हैं।",

    restart: "फिर से टेस्ट करें",

    footerDescription: "एक-दूसरे की MBTI प्राथमिकताओं को समझें<br>और अपने अंतर को देखें।",

    modalClose: "बंद करें",

    scoreHigh: "कई क्षेत्रों में आपकी प्राथमिकताएँ स्वाभाविक रूप से मेल खाती हैं और समानताओं के साथ पूरक ताकतें भी दिखाई देती हैं।",
    scoreGood: "आपके बीच समानताएँ और अंतर दोनों हैं। इन अंतरों को समझना रिश्ते की ताकतों को पहचानने में मदद कर सकता है।",
    scoreMiddle: "आपकी अलग प्राथमिकताएँ अपेक्षाकृत स्पष्ट हैं। उन्हें समझना और समन्वय करना महत्वपूर्ण हो सकता है।",
    scoreLow: "आपकी कई प्राथमिकताएँ अलग हैं। इन अंतरों को रिश्ते की विशेषताओं के रूप में समझना उपयोगी हो सकता है।",

    commonEmpty: "साझा टैग की तुलना में अलग प्राथमिकताएँ अधिक स्पष्ट हैं।",
    commonPoint: "{tag} से जुड़ी प्राथमिकताओं में समानता मिल सकती है।",
    differenceEmpty: "मुख्य टैग में कई समान प्राथमिकताएँ हैं।",
    differencePoint: "{tag} से जुड़ी प्राथमिकताओं में अलग ताकतें दिखाई दे सकती हैं।",
    coordinationPoint1: "जब आपकी पसंदीदा शैली अलग हो, तो तुरंत दूसरे व्यक्ति की शैली को गलत नहीं मानना चाहिए।",
    coordinationPoint2: "जहाँ अंतर हों, वहाँ दोनों की सुविधाजनक शैली को बारी-बारी से अपनाना एक तरीका हो सकता है।",

    tags: {
      관계: "रिश्ता",
      실행: "कार्रवाई",
      현실: "व्यावहारिक",
      아이디어: "विचार",
      논리: "तर्क",
      배려: "देखभाल",
      구조: "संरचना",
      유연성: "लचीलापन"
    }
  },

  id: {
    navCalculation: "Cara Perhitungan",
    navMbti: "Apa itu MBTI?",
    navTypes: "16 Tipe",
    navNotice: "Hal yang Perlu Diketahui",
    navLabel: "Navigasi utama",
    languageLabel: "Pilih bahasa",

    heroTitle: "Seberapa cocok<br>kita berdua?",
    heroDescription: "Berdasarkan MBTI kalian,<br>lihat persamaan dan perbedaan yang mungkin muncul dalam hubungan.",
    myMbti: "MBTI SAYA",
    partnerMbti: "MBTI PASANGAN",
    myPlaceholder: "Pilih MBTI saya",
    partnerPlaceholder: "Pilih MBTI pasangan",
    analyze: "Lihat Kecocokan",
    heroNote: "MBTI saja tidak dapat menentukan baik atau buruknya sebuah hubungan.",

    aboutHeading: "Kecocokan<br>bukan hanya satu angka.",
    aboutDescription: "MBTI MATCH melihat berbagai faktor hubungan, bukan hanya menilai dua orang dari satu sudut pandang.",

    harmony: "Keselarasan Preferensi",
    coordination: "Koordinasi Hubungan",
    chemistry: "Chemistry Hubungan",

    method1: "Kami membandingkan E/I, S/N, T/F, dan J/P untuk melihat perbedaan dasar.",
    method2: "Kami melihat kemungkinan perbedaan dalam komunikasi, ekspresi emosi, ritme hidup, dan pengambilan keputusan.",
    method3: "Kami melihat persamaan sekaligus kemungkinan saling melengkapi dari preferensi yang berbeda.",

    reference: "Referensi",
    aboutDisclaimer: "Skor ini adalah indikator referensi yang dibuat MBTI MATCH untuk melihat karakteristik hubungan. MBTI saja tidak dapat memprediksi keberhasilan atau kecocokan nyata suatu hubungan.",

    back: "← Pilih Lagi",
    scoreBreakdown: "Komposisi Skor",
    peopleTraits: "Preferensi Kalian",
    analysis: "Hal yang Dapat Diamati",
    common: "Kesamaan Alami",
    difference: "Preferensi Berbeda",
    coordinationTitle: "Hal yang Dapat Diselaraskan",

    resultDisclaimer: "Hasil ini adalah konten referensi berdasarkan preferensi MBTI. Hubungan nyata dapat berbeda berdasarkan pengalaman, nilai, dan keadaan pribadi.",

    restart: "Tes Lagi",

    footerDescription: "Pahami preferensi MBTI satu sama lain<br>dan lihat perbedaan kalian.",

    modalClose: "Tutup",

    scoreHigh: "Ada banyak area di mana preferensi kalian selaras secara alami, dengan persamaan dan kekuatan yang saling melengkapi.",
    scoreGood: "Ada persamaan dan perbedaan. Memahami perbedaan tersebut dapat membantu menemukan kekuatan dalam hubungan.",
    scoreMiddle: "Preferensi yang berbeda cukup terlihat. Memahami dan menyelaraskannya mungkin penting.",
    scoreLow: "Ada banyak preferensi yang berbeda. Melihat perbedaan tersebut sebagai karakteristik hubungan dapat membantu.",

    commonEmpty: "Preferensi yang berbeda lebih terlihat daripada tag yang sama.",
    commonPoint: "Kalian dapat menemukan kesamaan dalam preferensi yang berkaitan dengan {tag}.",
    differenceEmpty: "Banyak preferensi utama yang sama.",
    differencePoint: "Kekuatan yang berbeda dapat muncul dalam preferensi yang berkaitan dengan {tag}.",
    coordinationPoint1: "Ketika cara yang disukai berbeda, penting untuk tidak langsung menganggap cara orang lain salah.",
    coordinationPoint2: "Di area yang berbeda, kalian dapat bergantian menggunakan cara yang nyaman bagi masing-masing.",

    tags: {
      관계: "Hubungan",
      실행: "Aksi",
      현실: "Praktis",
      아이디어: "Ide",
      논리: "Logika",
      배려: "Perhatian",
      구조: "Struktur",
      유연성: "Fleksibilitas"
    }
  },

  vi: {
    navCalculation: "Cách tính điểm",
    navMbti: "MBTI là gì?",
    navTypes: "16 loại",
    navNotice: "Điều cần biết",
    navLabel: "Điều hướng chính",
    languageLabel: "Chọn ngôn ngữ",

    heroTitle: "Hai chúng ta<br>hợp nhau đến đâu?",
    heroDescription: "Dựa trên MBTI của hai người,<br>khám phá những điểm giống và khác nhau có thể xuất hiện trong mối quan hệ.",
    myMbti: "MBTI CỦA TÔI",
    partnerMbti: "MBTI CỦA ĐỐI PHƯƠNG",
    myPlaceholder: "Chọn MBTI của tôi",
    partnerPlaceholder: "Chọn MBTI của đối phương",
    analyze: "Xem độ tương hợp",
    heroNote: "Chỉ MBTI không thể quyết định một mối quan hệ tốt hay xấu.",

    aboutHeading: "Độ tương hợp<br>không chỉ là một con số.",
    aboutDescription: "MBTI MATCH xem xét nhiều yếu tố trong mối quan hệ thay vì đánh giá hai người từ một góc nhìn duy nhất.",

    harmony: "Sự hài hòa tính cách",
    coordination: "Điều phối mối quan hệ",
    chemistry: "Hóa học mối quan hệ",

    method1: "So sánh E/I, S/N, T/F và J/P để xem những khác biệt cơ bản.",
    method2: "Xem xét khác biệt có thể có trong giao tiếp, biểu đạt cảm xúc, nhịp sống và quyết định.",
    method3: "Xem xét cả điểm giống nhau và khả năng bổ trợ từ những sở thích khác nhau.",

    reference: "Tham khảo",
    aboutDisclaimer: "Điểm tương hợp này là chỉ số tham khảo do MBTI MATCH tạo ra để xem xét đặc điểm của mối quan hệ. Chỉ MBTI không thể dự đoán thành công hay mức độ tương hợp thực tế.",

    back: "← Chọn lại",
    scoreBreakdown: "Cấu thành điểm tương hợp",
    peopleTraits: "Đặc điểm của hai người",
    analysis: "Điểm cần xem xét",
    common: "Điểm tương đồng tự nhiên",
    difference: "Khác biệt",
    coordinationTitle: "Điểm cần cùng điều chỉnh",

    resultDisclaimer: "Kết quả này là nội dung tham khảo dựa trên sở thích MBTI. Mối quan hệ thực tế có thể khác tùy trải nghiệm, giá trị và hoàn cảnh cá nhân.",

    restart: "Làm lại bài kiểm tra",

    footerDescription: "Hiểu sở thích MBTI của nhau<br>và khám phá những khác biệt.",

    modalClose: "Đóng",

    scoreHigh: "Có nhiều lĩnh vực mà sở thích của hai người tự nhiên hòa hợp, cùng với những điểm giống và thế mạnh bổ trợ.",
    scoreGood: "Có cả điểm giống và khác nhau. Hiểu những khác biệt này có thể giúp khám phá điểm mạnh của mối quan hệ.",
    scoreMiddle: "Những sở thích khác nhau khá rõ ràng. Hiểu và điều chỉnh chúng có thể quan trọng.",
    scoreLow: "Có nhiều sở thích khác nhau. Xem những khác biệt này như đặc điểm của mối quan hệ có thể hữu ích.",

    commonEmpty: "Khác biệt về sở thích rõ ràng hơn các đặc điểm chung.",
    commonPoint: "Hai người có thể tìm thấy điểm chung ở những sở thích liên quan đến {tag}.",
    differenceEmpty: "Nhiều sở thích chính là tương đồng.",
    differencePoint: "Những thế mạnh khác nhau có thể xuất hiện ở các sở thích liên quan đến {tag}.",
    coordinationPoint1: "Khi cách làm ưa thích khác nhau, không nên ngay lập tức cho rằng cách của người kia là sai.",
    coordinationPoint2: "Ở những lĩnh vực có khác biệt, hai người có thể luân phiên sử dụng cách mà mỗi người cảm thấy thoải mái.",

    tags: {
      관계: "Mối quan hệ",
      실행: "Hành động",
      현실: "Thực tế",
      아이디어: "Ý tưởng",
      논리: "Logic",
      배려: "Quan tâm",
      구조: "Cấu trúc",
      유연성: "Linh hoạt"
    }
  },

  tr: {
    navCalculation: "Nasıl Hesaplanır?",
    navMbti: "MBTI Nedir?",
    navTypes: "16 Tip",
    navNotice: "Bilinmesi Gerekenler",
    navLabel: "Ana menü",
    languageLabel: "Dil seçin",

    heroTitle: "Biz ikimiz<br>ne kadar uyumluyuz?",
    heroDescription: "İki kişinin MBTI tiplerine göre,<br>ilişkide ortaya çıkabilecek benzerlikleri ve farklılıkları keşfedin.",
    myMbti: "BENİM MBTI",
    partnerMbti: "PARTNERİN MBTI",
    myPlaceholder: "MBTI'mı seç",
    partnerPlaceholder: "Partnerin MBTI'sını seç",
    analyze: "Uyumluluğu Gör",
    heroNote: "MBTI tek başına bir ilişkinin iyi veya kötü olduğunu belirleyemez.",

    aboutHeading: "Uyumluluk<br>tek bir sayıdan ibaret değildir.",
    aboutDescription: "MBTI MATCH iki kişiyi tek bir açıdan değerlendirmek yerine ilişkinin farklı unsurlarını inceler.",

    harmony: "Tercih Uyumu",
    coordination: "İlişki Koordinasyonu",
    chemistry: "İlişki Kimyası",

    method1: "E/I, S/N, T/F ve J/P tercihlerini karşılaştırarak temel farklılıkları inceleriz.",
    method2: "İletişim, duygusal ifade, yaşam ritmi ve karar verme biçimlerindeki olası farklılıklara bakarız.",
    method3: "Benzerliklerin yanı sıra farklı tercihlerin oluşturabileceği tamamlayıcılığı da değerlendiririz.",

    reference: "Bilgilendirme",
    aboutDisclaimer: "Bu uyumluluk puanı, ilişkinin özelliklerini incelemek için MBTI MATCH tarafından oluşturulmuş bir referans göstergesidir. MBTI tek başına gerçek ilişki başarısını veya uyumluluğunu tahmin edemez.",

    back: "← Yeniden Seç",
    scoreBreakdown: "Uyumluluk Puanı",
    peopleTraits: "Tercihleriniz",
    analysis: "İlişkide Dikkat Edilebilecekler",
    common: "Doğal Ortak Noktalar",
    difference: "Farklı Tercihler",
    coordinationTitle: "Birlikte Uyumlanabilecek Noktalar",

    resultDisclaimer: "Bu sonuç MBTI tercihlerine dayalı bir referans içeriğidir. Gerçek ilişkiler kişisel deneyimlere, değerlere ve koşullara göre farklılık gösterebilir.",

    restart: "Testi Tekrar Yap",

    footerDescription: "Birbirinizin MBTI tercihlerini anlayın<br>ve farklılıklarınızı keşfedin.",

    modalClose: "Kapat",

    scoreHigh: "Tercihlerinizin doğal olarak uyum sağladığı birçok alan bulunuyor; hem ortak noktalar hem de tamamlayıcı güçlü yönler görülüyor.",
    scoreGood: "Hem benzerlikler hem de farklılıklar var. Bu farklılıkları anlamak ilişkinin güçlü yönlerini keşfetmeye yardımcı olabilir.",
    scoreMiddle: "Farklı tercihleriniz oldukça belirgin. Bunları anlamak ve uyumlamak önemli olabilir.",
    scoreLow: "Birçok tercihiniz farklı. Bu farklılıkları ilişkinin özellikleri olarak görmek faydalı olabilir.",

    commonEmpty: "Ortak etiketlerden çok farklı tercihler daha belirgin.",
    commonPoint: "{tag} ile ilgili tercihlerde ortak noktalar bulunabilir.",
    differenceEmpty: "Ana etiketlerin çoğunda ortak tercihler bulunuyor.",
    differencePoint: "{tag} ile ilgili tercihlerde farklı güçlü yönler ortaya çıkabilir.",
    coordinationPoint1: "Tercih edilen yöntemler farklı olduğunda, diğer kişinin yöntemini hemen yanlış olarak değerlendirmemek önemlidir.",
    coordinationPoint2: "Farklılıkların olduğu alanlarda iki kişinin rahat ettiği yöntemleri sırayla kullanmak bir seçenek olabilir.",

    tags: {
      관계: "İlişki",
      실행: "Eylem",
      현실: "Gerçekçi",
      아이디어: "Fikirler",
      논리: "Mantık",
      배려: "Özen",
      구조: "Yapı",
      유연성: "Esneklik"
    }
  },

  it: {
    navCalculation: "Come viene calcolato",
    navMbti: "Cos'è l'MBTI?",
    navTypes: "16 tipi",
    navNotice: "Da sapere",
    navLabel: "Navigazione principale",
    languageLabel: "Seleziona la lingua",

    heroTitle: "Quanto<br>siamo compatibili?",
    heroDescription: "In base ai vostri MBTI,<br>esplora somiglianze e differenze che possono emergere nella relazione.",
    myMbti: "IL MIO MBTI",
    partnerMbti: "MBTI DEL PARTNER",
    myPlaceholder: "Seleziona il mio MBTI",
    partnerPlaceholder: "Seleziona l'MBTI del partner",
    analyze: "Vedi compatibilità",
    heroNote: "L'MBTI da solo non può determinare se una relazione è positiva o negativa.",

    aboutHeading: "La compatibilità<br>è più di un numero.",
    aboutDescription: "MBTI MATCH considera diversi fattori della relazione invece di giudicare due persone da un'unica prospettiva.",

    harmony: "Armonia delle preferenze",
    coordination: "Coordinazione della relazione",
    chemistry: "Chimica della relazione",

    method1: "Confrontiamo E/I, S/N, T/F e J/P per esplorare le differenze di base.",
    method2: "Osserviamo possibili differenze nella comunicazione, nell'espressione emotiva, nel ritmo quotidiano e nelle decisioni.",
    method3: "Consideriamo sia le somiglianze sia la possibilità di completarsi attraverso preferenze diverse.",

    reference: "Nota",
    aboutDisclaimer: "Questo punteggio è un indicatore di riferimento creato da MBTI MATCH per esplorare le caratteristiche della relazione. L'MBTI da solo non può prevedere il successo o la compatibilità reale.",

    back: "← Scegli di nuovo",
    scoreBreakdown: "Composizione del punteggio",
    peopleTraits: "Le vostre preferenze",
    analysis: "Cosa osservare",
    common: "Punti in comune",
    difference: "Preferenze diverse",
    coordinationTitle: "Aspetti da coordinare",

    resultDisclaimer: "Questo risultato è un contenuto di riferimento basato sulle preferenze MBTI. Le relazioni reali possono variare in base a esperienze, valori e circostanze personali.",

    restart: "Ripeti il test",

    footerDescription: "Comprendi le preferenze MBTI dell'altro<br>ed esplora le vostre differenze.",

    modalClose: "Chiudi",

    scoreHigh: "Ci sono molte aree in cui le vostre preferenze si allineano naturalmente, insieme a somiglianze e punti di forza complementari.",
    scoreGood: "Ci sono sia somiglianze sia differenze. Comprendere queste differenze può aiutare a scoprire i punti di forza della relazione.",
    scoreMiddle: "Le vostre preferenze diverse sono abbastanza evidenti. Comprenderle e coordinarle può essere importante.",
    scoreLow: "Molte preferenze sono diverse. Può essere utile considerare queste differenze come caratteristiche della relazione.",

    commonEmpty: "Le preferenze diverse sono più evidenti rispetto agli elementi condivisi.",
    commonPoint: "Potete trovare punti in comune nelle preferenze legate a {tag}.",
    differenceEmpty: "Molte delle principali preferenze sono condivise.",
    differencePoint: "Possono emergere punti di forza diversi nelle preferenze legate a {tag}.",
    coordinationPoint1: "Quando i vostri modi preferiti sono diversi, è importante non considerare subito sbagliato il modo dell'altra persona.",
    coordinationPoint2: "Nelle aree con differenze, potete alternare i metodi più comodi per ciascuno.",

    tags: {
      관계: "Relazione",
      실행: "Azione",
      현실: "Pratico",
      아이디어: "Idee",
      논리: "Logica",
      배려: "Cura",
      구조: "Struttura",
      유연성: "Flessibilità"
    }
  },

  ru: {
    navCalculation: "Как рассчитывается",
    navMbti: "Что такое MBTI?",
    navTypes: "16 типов",
    navNotice: "Что важно знать",
    navLabel: "Основная навигация",
    languageLabel: "Выберите язык",

    heroTitle: "Насколько<br>мы совместимы?",
    heroDescription: "На основе ваших MBTI<br>изучите возможные сходства и различия в отношениях.",
    myMbti: "МОЙ MBTI",
    partnerMbti: "MBTI ПАРТНЁРА",
    myPlaceholder: "Выберите мой MBTI",
    partnerPlaceholder: "Выберите MBTI партнёра",
    analyze: "Посмотреть совместимость",
    heroNote: "Один только MBTI не может определить, хороши отношения или нет.",

    aboutHeading: "Совместимость<br>не сводится к одному числу.",
    aboutDescription: "MBTI MATCH рассматривает несколько факторов отношений, а не оценивает двух людей только с одной точки зрения.",

    harmony: "Гармония предпочтений",
    coordination: "Координация отношений",
    chemistry: "Химия отношений",

    method1: "Мы сравниваем E/I, S/N, T/F и J/P, чтобы изучить основные различия.",
    method2: "Мы рассматриваем возможные различия в общении, выражении эмоций, ритме жизни и принятии решений.",
    method3: "Мы учитываем как сходства, так и возможность взаимного дополнения разных предпочтений.",

    reference: "Для справки",
    aboutDisclaimer: "Этот балл является справочным показателем MBTI MATCH для изучения особенностей отношений. Один только MBTI не может предсказать успех или реальную совместимость отношений.",

    back: "← Выбрать снова",
    scoreBreakdown: "Состав оценки",
    peopleTraits: "Ваши предпочтения",
    analysis: "На что обратить внимание",
    common: "Естественные сходства",
    difference: "Разные предпочтения",
    coordinationTitle: "Что можно согласовать",

    resultDisclaimer: "Этот результат является справочным материалом на основе предпочтений MBTI. Реальные отношения могут различаться в зависимости от опыта, ценностей и обстоятельств.",

    restart: "Пройти тест снова",

    footerDescription: "Поймите предпочтения MBTI друг друга<br>и изучите ваши различия.",

    modalClose: "Закрыть",

    scoreHigh: "Есть много областей, где ваши предпочтения естественно совпадают, а также общие и взаимодополняющие сильные стороны.",
    scoreGood: "Есть как сходства, так и различия. Понимание этих различий может помочь обнаружить сильные стороны отношений.",
    scoreMiddle: "Различия в предпочтениях достаточно заметны. Их понимание и согласование может быть важным.",
    scoreLow: "Многие предпочтения различаются. Полезно рассматривать эти различия как особенности отношений.",

    commonEmpty: "Различия в предпочтениях заметнее, чем общие теги.",
    commonPoint: "Общие черты могут проявляться в предпочтениях, связанных с «{tag}».",
    differenceEmpty: "Многие основные предпочтения совпадают.",
    differencePoint: "Разные сильные стороны могут проявляться в предпочтениях, связанных с «{tag}».",
    coordinationPoint1: "Когда предпочтительные способы отличаются, важно не считать способ другого человека сразу неправильным.",
    coordinationPoint2: "В областях различий можно по очереди использовать способы, которые удобны каждому.",

    tags: {
      관계: "Отношения",
      실행: "Действие",
      현실: "Практичность",
      아이디어: "Идеи",
      논리: "Логика",
      배려: "Забота",
      구조: "Структура",
      유연성: "Гибкость"
    }
  },

  nl: {
    navCalculation: "Hoe het wordt berekend",
    navMbti: "Wat is MBTI?",
    navTypes: "16 types",
    navNotice: "Goed om te weten",
    navLabel: "Hoofdnavigatie",
    languageLabel: "Taal selecteren",

    heroTitle: "Hoe goed<br>passen wij bij elkaar?",
    heroDescription: "Bekijk op basis van jullie MBTI<br>welke overeenkomsten en verschillen in de relatie kunnen ontstaan.",
    myMbti: "MIJN MBTI",
    partnerMbti: "MBTI VAN PARTNER",
    myPlaceholder: "Kies mijn MBTI",
    partnerPlaceholder: "Kies MBTI van partner",
    analyze: "Compatibiliteit bekijken",
    heroNote: "MBTI alleen kan niet bepalen of een relatie goed of slecht is.",

    aboutHeading: "Compatibiliteit<br>is meer dan één getal.",
    aboutDescription: "MBTI MATCH bekijkt verschillende aspecten van een relatie in plaats van twee mensen vanuit één perspectief te beoordelen.",

    harmony: "Voorkeursharmonie",
    coordination: "Relatiecoördinatie",
    chemistry: "Relatiechemie",

    method1: "We vergelijken E/I, S/N, T/F en J/P om basisverschillen te onderzoeken.",
    method2: "We bekijken mogelijke verschillen in communicatie, emotionele expressie, dagelijks ritme en besluitvorming.",
    method3: "We kijken naar overeenkomsten en naar de mogelijkheid elkaar aan te vullen met verschillende voorkeuren.",

    reference: "Ter referentie",
    aboutDisclaimer: "Deze score is een referentie-indicator van MBTI MATCH om relatiekenmerken te bekijken. MBTI alleen kan het succes of de werkelijke compatibiliteit van een relatie niet voorspellen.",

    back: "← Opnieuw kiezen",
    scoreBreakdown: "Opbouw van de score",
    peopleTraits: "Jullie voorkeuren",
    analysis: "Om te bekijken",
    common: "Natuurlijke overeenkomsten",
    difference: "Verschillende voorkeuren",
    coordinationTitle: "Om samen af te stemmen",

    resultDisclaimer: "Dit resultaat is referentie-informatie gebaseerd op MBTI-voorkeuren. Werkelijke relaties kunnen verschillen door persoonlijke ervaringen, waarden en omstandigheden.",

    restart: "Test opnieuw",

    footerDescription: "Begrijp elkaars MBTI-voorkeuren<br>en ontdek jullie verschillen.",

    modalClose: "Sluiten",

    scoreHigh: "Er zijn veel gebieden waarin jullie voorkeuren natuurlijk overeenkomen, met zowel overeenkomsten als aanvullende sterke punten.",
    scoreGood: "Er zijn zowel overeenkomsten als verschillen. Het begrijpen van die verschillen kan helpen om sterke punten in de relatie te ontdekken.",
    scoreMiddle: "Jullie verschillende voorkeuren zijn redelijk duidelijk. Het begrijpen en afstemmen ervan kan belangrijk zijn.",
    scoreLow: "Veel voorkeuren verschillen. Het kan helpen deze verschillen als kenmerken van de relatie te zien.",

    commonEmpty: "Verschillende voorkeuren vallen meer op dan gedeelde tags.",
    commonPoint: "Jullie kunnen overeenkomsten vinden in voorkeuren rond {tag}.",
    differenceEmpty: "Veel belangrijke voorkeuren zijn hetzelfde.",
    differencePoint: "Verschillende sterke punten kunnen zichtbaar worden in voorkeuren rond {tag}.",
    coordinationPoint1: "Wanneer jullie voorkeuren verschillen, is het belangrijk om de aanpak van de ander niet meteen als fout te zien.",
    coordinationPoint2: "Op gebieden met verschillen kunnen jullie afwisselen tussen de aanpak die voor ieder prettig is.",

    tags: {
      관계: "Relatie",
      실행: "Actie",
      현실: "Praktisch",
      아이디어: "Ideeën",
      논리: "Logica",
      배려: "Zorg",
      구조: "Structuur",
      유연성: "Flexibiliteit"
    }
  },

  pl: {
    navCalculation: "Jak obliczamy wynik",
    navMbti: "Czym jest MBTI?",
    navTypes: "16 typów",
    navNotice: "Warto wiedzieć",
    navLabel: "Główna nawigacja",
    languageLabel: "Wybierz język",

    heroTitle: "Jak dobrze<br>do siebie pasujemy?",
    heroDescription: "Na podstawie MBTI poznajcie<br>podobieństwa i różnice, które mogą pojawić się w relacji.",
    myMbti: "MOJE MBTI",
    partnerMbti: "MBTI PARTNERA",
    myPlaceholder: "Wybierz moje MBTI",
    partnerPlaceholder: "Wybierz MBTI partnera",
    analyze: "Sprawdź zgodność",
    heroNote: "Samo MBTI nie może określić, czy relacja jest dobra lub zła.",

    aboutHeading: "Zgodność<br>to więcej niż jedna liczba.",
    aboutDescription: "MBTI MATCH analizuje kilka aspektów relacji zamiast oceniać dwie osoby tylko z jednej perspektywy.",

    harmony: "Harmonia preferencji",
    coordination: "Koordynacja relacji",
    chemistry: "Chemia relacji",

    method1: "Porównujemy E/I, S/N, T/F i J/P, aby poznać podstawowe różnice.",
    method2: "Analizujemy możliwe różnice w komunikacji, wyrażaniu emocji, rytmie życia i podejmowaniu decyzji.",
    method3: "Uwzględniamy podobieństwa oraz możliwość wzajemnego uzupełniania się dzięki różnym preferencjom.",

    reference: "Informacja",
    aboutDisclaimer: "Ten wynik jest wskaźnikiem referencyjnym MBTI MATCH służącym do analizy cech relacji. Samo MBTI nie może przewidzieć sukcesu ani rzeczywistej zgodności związku.",

    back: "← Wybierz ponownie",
    scoreBreakdown: "Skład wyniku",
    peopleTraits: "Wasze preferencje",
    analysis: "Na co zwrócić uwagę",
    common: "Naturalne podobieństwa",
    difference: "Różne preferencje",
    coordinationTitle: "Co można wspólnie ustalić",

    resultDisclaimer: "Ten wynik jest materiałem referencyjnym opartym na preferencjach MBTI. Rzeczywiste relacje mogą różnić się w zależności od doświadczeń, wartości i okoliczności.",

    restart: "Zrób test ponownie",

    footerDescription: "Poznajcie swoje preferencje MBTI<br>i odkryjcie różnice.",

    modalClose: "Zamknij",

    scoreHigh: "W wielu obszarach wasze preferencje naturalnie się zgadzają, a jednocześnie pojawiają się wspólne i uzupełniające się mocne strony.",
    scoreGood: "Występują zarówno podobieństwa, jak i różnice. Zrozumienie różnic może pomóc odkryć mocne strony relacji.",
    scoreMiddle: "Wasze różne preferencje są dość wyraźne. Ich zrozumienie i koordynacja mogą być ważne.",
    scoreLow: "Wiele preferencji się różni. Pomocne może być potraktowanie tych różnic jako cech relacji.",

    commonEmpty: "Różnice w preferencjach są wyraźniejsze niż wspólne tagi.",
    commonPoint: "Możecie znaleźć podobieństwa w preferencjach związanych z {tag}.",
    differenceEmpty: "Wiele głównych preferencji jest wspólnych.",
    differencePoint: "Różne mocne strony mogą pojawić się w preferencjach związanych z {tag}.",
    coordinationPoint1: "Gdy preferowane sposoby działania są różne, ważne jest, aby nie uznawać od razu sposobu drugiej osoby za błędny.",
    coordinationPoint2: "W obszarach różnic możecie na zmianę korzystać ze sposobów wygodnych dla każdego z was.",

    tags: {
      관계: "Relacja",
      실행: "Działanie",
      현실: "Praktyczność",
      아이디어: "Pomysły",
      논리: "Logika",
      배려: "Troska",
      구조: "Struktura",
      유연성: "Elastyczność"
    }
  },

  ar: {
    navCalculation: "طريقة الحساب",
    navMbti: "ما هو MBTI؟",
    navTypes: "الأنواع الـ16",
    navNotice: "أمور يجب معرفتها",
    navLabel: "التنقل الرئيسي",
    languageLabel: "اختر اللغة",

    heroTitle: "إلى أي مدى<br>نحن متوافقان؟",
    heroDescription: "استنادًا إلى نمطي MBTI لديكما،<br>استكشفا أوجه التشابه والاختلاف التي قد تظهر في العلاقة.",
    myMbti: "MBTI الخاص بي",
    partnerMbti: "MBTI الخاص بالشريك",
    myPlaceholder: "اختر نمطي",
    partnerPlaceholder: "اختر نمط الشريك",
    analyze: "عرض التوافق",
    heroNote: "لا يمكن لـ MBTI وحده تحديد ما إذا كانت العلاقة جيدة أو سيئة.",

    aboutHeading: "التوافق<br>أكثر من مجرد رقم.",
    aboutDescription: "ينظر MBTI MATCH إلى عدة عوامل في العلاقة بدلًا من الحكم على شخصين من منظور واحد فقط.",

    harmony: "تناغم التفضيلات",
    coordination: "تنسيق العلاقة",
    chemistry: "كيمياء العلاقة",

    method1: "نقارن بين E/I وS/N وT/F وJ/P لاستكشاف الاختلافات الأساسية.",
    method2: "ننظر إلى الاختلافات المحتملة في التواصل والتعبير العاطفي وإيقاع الحياة واتخاذ القرارات.",
    method3: "نأخذ في الاعتبار أوجه التشابه وإمكانية التكامل بين التفضيلات المختلفة.",

    reference: "للمرجع",
    aboutDisclaimer: "هذه النتيجة مؤشر مرجعي أنشأه MBTI MATCH لاستكشاف خصائص العلاقة. لا يمكن لـ MBTI وحده التنبؤ بنجاح العلاقة أو توافقها الحقيقي.",

    back: "← اختيار من جديد",
    scoreBreakdown: "تكوين النتيجة",
    peopleTraits: "تفضيلاتكما",
    analysis: "ما يمكن ملاحظته",
    common: "نقاط التشابه الطبيعية",
    difference: "التفضيلات المختلفة",
    coordinationTitle: "أمور يمكن تنسيقها معًا",

    resultDisclaimer: "هذه النتيجة محتوى مرجعي مبني على تفضيلات MBTI. قد تختلف العلاقات الحقيقية حسب التجارب والقيم والظروف الشخصية.",

    restart: "إعادة الاختبار",

    footerDescription: "افهما تفضيلات MBTI لدى بعضكما<br>واستكشفا اختلافاتكما.",

    modalClose: "إغلاق",

    scoreHigh: "هناك العديد من المجالات التي تتوافق فيها تفضيلاتكما بشكل طبيعي، مع وجود نقاط تشابه ونقاط قوة متكاملة.",
    scoreGood: "توجد أوجه تشابه واختلاف معًا. قد يساعد فهم هذه الاختلافات في اكتشاف نقاط قوة العلاقة.",
    scoreMiddle: "تفضيلاتكما المختلفة واضحة نسبيًا. قد يكون فهمها وتنسيقها أمرًا مهمًا.",
    scoreLow: "هناك العديد من التفضيلات المختلفة. قد يكون من المفيد النظر إلى هذه الاختلافات كجزء من طبيعة العلاقة.",

    commonEmpty: "الاختلافات في التفضيلات أوضح من السمات المشتركة.",
    commonPoint: "يمكن العثور على نقاط تشابه في التفضيلات المرتبطة بـ {tag}.",
    differenceEmpty: "هناك العديد من التفضيلات المشتركة في السمات الرئيسية.",
    differencePoint: "قد تظهر نقاط قوة مختلفة في التفضيلات المرتبطة بـ {tag}.",
    coordinationPoint1: "عندما تختلف الطرق المفضلة لديكما، من المهم عدم اعتبار طريقة الطرف الآخر خاطئة فورًا.",
    coordinationPoint2: "في المجالات التي توجد فيها اختلافات، يمكن التناوب بين الطريقة التي يشعر كل طرف بالراحة معها.",

    tags: {
      관계: "العلاقة",
      실행: "التنفيذ",
      현실: "الواقعية",
      아이디어: "الأفكار",
      논리: "المنطق",
      배려: "الرعاية",
      구조: "الهيكل",
      유연성: "المرونة"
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
  ],
  "zh-CN": [
    "你们在交流方式以及如何分配相处和独处时间上可能相似，因此容易形成熟悉的节奏。",
    "你们在关注具体细节还是探索更广泛的可能性方面，可能有相似的出发点。",
    "你们在做决定时重视的标准可能相似，因此更容易找到共同点。",
    "你们对计划和灵活性的偏好可能相似，因此在日常安排上更容易找到共识。",
    "你们都重视关系与交流，可以通过分享彼此的兴趣建立共鸣。",
    "你们都倾向于体贴他人，留意对方需要的帮助有助于维持温暖的互动。",
    "你们都倾向于重视创意，一起讨论新话题、拓展可能性，可能成为彼此的共鸣点。",
    "你们都倾向于关注实际信息，因此可以围绕具体经历和条件展开交流。",
    "你们都倾向于重视逻辑，一起梳理理由和标准有助于让决定更加清晰。",
    "你们都倾向于喜欢结构和计划，一起整理目标与日程可能会让你们感到熟悉。",
    "你们都倾向于灵活应对，因此可以根据情况调整选择。",
    "你们都倾向于重视行动，在把想法转化为具体步骤时可能配合默契。",
    "你们在四个偏好维度上都相同，共同的出发点可能较多；不过，彼此舒适的表达方式和实际需要仍可能不同。",
    "一方可能通过交谈整理思路，另一方则可能喜欢先独自思考再分享。为共同交流和各自思考都留出时间，可以让两种方式相互配合。",
    "一方可能先关注具体信息和现实条件，另一方则可能先想到各种可能性或新方向。先确认条件，再拓展选项，可以结合两种思路。",
    "一方可能先考虑逻辑和一致的标准，另一方则可能更关注人和关系受到的影响。做决定时同时看看判断标准及其对人的影响，可以兼顾双方视角。",
    "一方可能喜欢提前确定计划和日程，另一方则可能倾向于保留选择空间。先确定重要安排，同时让细节保留调整余地，可以照顾两种偏好。",
    "你们的关注方向有所不同，例如{tags}。视具体情况而定，一方的做法可能帮助另一方拓宽视角。",
    "由于看待情况的方式不同，你们有机会发现其中一方原本没有想到的角度。",
    "创意与现实考量可以结合起来，帮助把新想法逐步落实为可行方向。",
    "逻辑与体贴可以结合起来，在考虑明确标准的同时，也顾及对人的影响。",
    "结构与灵活性可以结合起来，在制定必要计划的同时，为根据情况调整留出空间。",
    "关系与行动可以结合起来，把关注彼此需要的交流转化为具体行动。",
    "即使四个偏好相同，每个人感到自在的方式也可能不同。安排共同时间或计划时，可以先确认彼此的需要。",
    "可以尝试同时安排一起交流的时间，以及各自整理思路的时间。",
    "先确认现实条件，再拓展可选方案，可以把两种思路连接起来。",
    "做决定时，可以同时考虑逻辑标准和决定对关系的影响。",
    "重要日程可以提前确定，细节则保留根据情况调整的空间。"
  ],
  "zh-TW": [
    "你們在交流方式以及如何分配相處和獨處時間上可能相似，因此容易形成熟悉的節奏。",
    "你們在關注具體細節或探索更廣泛的可能性方面，可能有相似的出發點。",
    "你們做決定時重視的標準可能相似，因此更容易找到共同點。",
    "你們對計畫和彈性的偏好可能相似，因此在日常安排上更容易找到共識。",
    "你們都重視關係與交流，可以透過分享彼此的興趣建立共鳴。",
    "你們都傾向體貼他人，留意對方需要的協助有助於維持溫暖的互動。",
    "你們都傾向重視創意，一起討論新主題、拓展可能性，可能成為彼此的共鳴點。",
    "你們都傾向關注實際資訊，因此可以圍繞具體經驗和條件交流。",
    "你們都傾向重視邏輯，一起整理理由和標準有助於讓決定更加清楚。",
    "你們都傾向喜歡架構和計畫，一起整理目標與行程可能會讓你們感到熟悉。",
    "你們都傾向靈活應對，因此可以依情況調整選擇。",
    "你們都傾向重視行動，在把想法轉化為具體步驟時可能配合默契。",
    "你們在四個偏好面向上都相同，共同的出發點可能較多；不過，彼此舒適的表達方式和實際需求仍可能不同。",
    "一方可能透過交談整理思緒，另一方則可能喜歡先獨自思考再分享。為共同交流和各自思考都留出時間，可以讓兩種方式互相配合。",
    "一方可能先關注具體資訊和現實條件，另一方則可能先想到各種可能性或新方向。先確認條件，再拓展選項，可以結合兩種思路。",
    "一方可能先考慮邏輯和一致的標準，另一方則可能更關注人和關係受到的影響。做決定時同時看看判斷標準及其對人的影響，可以兼顧雙方觀點。",
    "一方可能喜歡提前確定計畫和行程，另一方則可能傾向保留選擇空間。先確定重要安排，同時讓細節保留調整餘地，可以照顧兩種偏好。",
    "你們的關注方向有所不同，例如{tags}。視具體情況而定，一方的做法可能幫助另一方拓展觀點。",
    "由於看待情況的方式不同，你們有機會發現其中一方原本沒有想到的角度。",
    "創意與現實考量可以結合，幫助把新想法逐步落實為可行方向。",
    "邏輯與體貼可以結合，在考量明確標準的同時，也顧及對人的影響。",
    "架構與彈性可以結合，在制定必要計畫的同時，為依情況調整保留空間。",
    "關係與行動可以結合，把關注彼此需求的交流轉化為具體行動。",
    "即使四個偏好相同，每個人感到自在的方式也可能不同。安排共同時間或計畫時，可以先確認彼此的需求。",
    "可以嘗試同時安排一起交流的時間，以及各自整理思緒的時間。",
    "先確認現實條件，再拓展可選方案，可以把兩種思路連結起來。",
    "做決定時，可以同時考慮邏輯標準和決定對關係的影響。",
    "重要行程可以提前確定，細節則保留依情況調整的空間。"
  ],
  es: [
    "Pueden compartir una forma parecida de conversar y de equilibrar el tiempo juntos con el tiempo a solas, creando un ritmo familiar.",
    "Pueden partir de una perspectiva parecida al fijarse en detalles concretos o explorar posibilidades más amplias.",
    "Pueden valorar criterios similares al tomar decisiones, lo que facilita encontrar puntos en común.",
    "Pueden tener preferencias parecidas sobre planificación y flexibilidad, y encontrar afinidad en sus rutinas.",
    "Ambos valoran los vínculos y el intercambio; compartir sus intereses puede ayudarles a crear afinidad.",
    "Ambos tienden a ser considerados. Observar qué apoyo necesita la otra persona puede favorecer un trato cálido.",
    "Ambos tienden a valorar las ideas; explorar juntos nuevos temas y posibilidades puede crear puntos en común.",
    "Ambos tienden a prestar atención a la información práctica, por lo que pueden conversar a partir de experiencias y condiciones concretas.",
    "Ambos tienden a valorar el razonamiento lógico; ordenar juntos las razones y los criterios puede aclarar las decisiones.",
    "Ambos tienden a preferir la estructura y la planificación, así que organizar objetivos y horarios juntos puede resultarles familiar.",
    "Ambos tienden a preferir la flexibilidad y pueden ajustar sus opciones según cambien las circunstancias.",
    "Ambos tienden a valorar la acción y pueden coordinarse al convertir ideas en próximos pasos concretos.",
    "Comparten las cuatro preferencias y pueden tener muchos puntos de partida en común; aun así, sus formas cómodas de expresarse y sus necesidades pueden diferir.",
    "Una persona puede ordenar sus ideas conversando y la otra preferir reflexionar a solas antes de compartirlas. Reservar tiempo para hablar y para pensar individualmente puede integrar ambos estilos.",
    "Una persona puede fijarse primero en datos concretos y condiciones prácticas, mientras la otra puede pensar antes en posibilidades o nuevos rumbos. Revisar las condiciones y luego ampliar las opciones permite combinar ambos enfoques.",
    "Una persona puede priorizar la lógica y criterios coherentes, mientras la otra puede considerar más a las personas y el efecto en la relación. Revisar tanto los criterios como su impacto ayuda a incluir ambas perspectivas.",
    "Una persona puede preferir fijar planes y horarios con antelación, mientras la otra puede preferir mantener opciones abiertas. Acordar las fechas importantes y dejar margen para ajustar los detalles puede dar espacio a ambas preferencias.",
    "Sus intereses pueden orientarse de forma distinta, por ejemplo hacia {tags}. Según la situación, el enfoque de una persona puede ampliar la perspectiva de la otra.",
    "Al observar una situación de maneras distintas, pueden descubrir perspectivas que quizá una de las dos personas no había considerado.",
    "Las ideas y un enfoque práctico se combinan aquí, lo que puede ayudar a convertir una propuesta nueva en un rumbo viable.",
    "La lógica y la consideración pueden complementarse, atendiendo tanto a criterios claros como al efecto en las personas.",
    "La estructura y la flexibilidad pueden combinarse: es posible planificar lo necesario y dejar margen para adaptarse.",
    "El vínculo y la acción pueden complementarse, llevando las conversaciones sobre las necesidades mutuas a pasos concretos.",
    "Aunque compartan las cuatro preferencias, cada persona puede sentirse cómoda de una manera distinta. Al planear tiempo juntos o hacer planes, conviene comprobar qué necesita cada quien.",
    "Pueden reservar tanto momentos para conversar juntos como tiempo para que cada persona ordene sus ideas por separado.",
    "Pueden conectar ambos enfoques revisando primero las condiciones prácticas y después ampliando las posibilidades.",
    "Al decidir, pueden considerar tanto los criterios lógicos como el impacto en la relación.",
    "Pueden fijar con antelación las fechas importantes y dejar los detalles abiertos a ajustes."
  ],
  fr: [
    "Vous pouvez avoir une façon similaire d'échanger et d'équilibrer les moments ensemble et les moments seuls, créant un rythme familier.",
    "Vous pouvez partir d'un point de vue similaire en prêtant attention aux détails concrets ou en explorant des possibilités plus larges.",
    "Vous pouvez accorder de l'importance à des critères similaires pour décider, ce qui facilite la recherche de points communs.",
    "Vos préférences en matière de planification et de flexibilité peuvent se ressembler, créant des repères communs au quotidien.",
    "Vous accordez tous deux de l'importance aux relations et aux échanges ; partager vos centres d'intérêt peut créer une complicité.",
    "Vous avez tous deux tendance à être attentionnés. Repérer l'aide dont l'autre a besoin peut nourrir des échanges chaleureux.",
    "Vous avez tous deux tendance à valoriser les idées ; explorer ensemble de nouveaux sujets et possibilités peut créer des points communs.",
    "Vous avez tous deux tendance à regarder les informations pratiques, ce qui offre une base commune pour parler d'expériences et de conditions concrètes.",
    "Vous avez tous deux tendance à valoriser la logique ; clarifier ensemble les raisons et les critères peut rendre les décisions plus précises.",
    "Vous avez tous deux tendance à préférer la structure et la planification ; organiser ensemble objectifs et horaires peut vous sembler naturel.",
    "Vous avez tous deux tendance à préférer la flexibilité et pouvez ajuster vos options selon les circonstances.",
    "Vous avez tous deux tendance à valoriser l'action et pouvez avancer ensemble en transformant des idées en étapes concrètes.",
    "Vous partagez les quatre préférences et pouvez avoir de nombreux points de départ communs ; vos façons de vous exprimer et vos besoins peuvent toutefois différer.",
    "L'un peut clarifier ses idées en parlant, tandis que l'autre peut préférer réfléchir seul avant d'en parler. Prévoir du temps pour échanger et pour réfléchir chacun de son côté peut réunir ces deux façons de faire.",
    "L'un peut d'abord regarder les faits et conditions concrètes, tandis que l'autre peut penser aux possibilités ou à de nouvelles directions. Vérifier les conditions puis élargir les options permet de combiner les approches.",
    "L'un peut d'abord privilégier la logique et des critères cohérents, tandis que l'autre peut davantage considérer les personnes et l'effet sur la relation. Examiner à la fois les critères et leurs conséquences permet d'inclure les deux points de vue.",
    "L'un peut préférer fixer les plans et les horaires à l'avance, tandis que l'autre peut vouloir garder des options ouvertes. Définir les dates importantes tout en gardant une marge pour les détails peut respecter les deux préférences.",
    "Vos centres d'intérêt peuvent prendre des directions différentes, comme {tags}. Selon la situation, l'approche de l'un peut élargir la perspective de l'autre.",
    "En regardant une situation de façons différentes, vous pouvez découvrir un point de vue que l'un de vous n'avait pas envisagé.",
    "Les idées et le sens pratique se rejoignent ici, ce qui peut aider à transformer une idée nouvelle en piste réalisable.",
    "La logique et l'attention à l'autre se rejoignent : vous pouvez considérer des critères clairs tout en tenant compte de leur effet sur les personnes.",
    "La structure et la flexibilité peuvent se compléter : vous pouvez prévoir ce qui est nécessaire tout en gardant une marge d'adaptation.",
    "Le lien et l'action peuvent se compléter, en transformant les échanges sur vos besoins en gestes concrets.",
    "Même avec les quatre préférences en commun, chacun peut avoir sa propre façon de se sentir à l'aise. Lorsque vous planifiez du temps ensemble, vérifiez les besoins de chacun.",
    "Vous pouvez prévoir à la fois des moments pour parler ensemble et du temps pour réfléchir chacun de votre côté.",
    "Vous pouvez relier les deux approches en vérifiant d'abord les conditions pratiques, puis en explorant les possibilités.",
    "Pour décider, vous pouvez examiner à la fois les critères logiques et l'effet de la décision sur votre relation.",
    "Vous pouvez fixer les dates importantes à l'avance et garder les détails ajustables selon les circonstances."
  ],
  de: [
    "Ihr könnt Gespräche und die Balance zwischen gemeinsamer Zeit und Zeit für euch allein ähnlich gestalten, sodass ein vertrauter Rhythmus entsteht.",
    "Ihr könnt von einer ähnlichen Perspektive ausgehen, wenn ihr konkrete Details betrachtet oder umfassendere Möglichkeiten erkundet.",
    "Bei Entscheidungen könnt ihr ähnliche Kriterien wichtig finden und dadurch leichter Gemeinsamkeiten entdecken.",
    "Eure Vorlieben für Planung und Flexibilität können sich ähneln und im Alltag gemeinsame Orientierung geben.",
    "Ihr legt beide Wert auf Beziehungen und Austausch. Gemeinsame Interessen können dabei Verbundenheit schaffen.",
    "Ihr seid tendenziell beide rücksichtsvoll. Wenn ihr wahrnehmt, welche Unterstützung der andere braucht, kann das einen warmen Umgang fördern.",
    "Ihr legt tendenziell beide Wert auf Ideen. Gemeinsam neue Themen und Möglichkeiten zu erkunden, kann Gemeinsamkeiten schaffen.",
    "Ihr achtet tendenziell beide auf praktische Informationen und könnt euch über konkrete Erfahrungen und Bedingungen austauschen.",
    "Ihr schätzt tendenziell beide logisches Vorgehen. Gründe und Kriterien gemeinsam zu ordnen, kann Entscheidungen klarer machen.",
    "Ihr bevorzugt tendenziell beide Struktur und Planung. Ziele und Termine gemeinsam zu ordnen, kann sich vertraut anfühlen.",
    "Ihr bevorzugt tendenziell beide Flexibilität und könnt Möglichkeiten an veränderte Umstände anpassen.",
    "Ihr legt tendenziell beide Wert auf Umsetzung und könnt euch dabei abstimmen, Ideen in konkrete nächste Schritte zu verwandeln.",
    "Ihr teilt alle vier Präferenzen und habt möglicherweise viele gemeinsame Ausgangspunkte. Dennoch können sich eure bevorzugten Ausdrucksweisen und Bedürfnisse unterscheiden.",
    "Eine Person kann Gedanken im Gespräch ordnen, während die andere lieber erst allein nachdenkt. Zeit für gemeinsamen Austausch und individuelle Reflexion kann beide Vorgehensweisen verbinden.",
    "Eine Person achtet vielleicht zuerst auf konkrete Informationen und praktische Bedingungen, die andere eher auf Möglichkeiten oder neue Richtungen. Erst Bedingungen zu prüfen und dann Optionen zu erweitern, verbindet beide Ansätze.",
    "Eine Person berücksichtigt vielleicht zuerst Logik und einheitliche Maßstäbe, die andere stärker die Menschen und die Auswirkungen auf die Beziehung. Kriterien und ihre Wirkung gemeinsam zu betrachten, bezieht beide Perspektiven ein.",
    "Eine Person plant Termine vielleicht gern im Voraus, während die andere Optionen lieber offenhält. Wichtige Termine festzulegen und bei Details Spielraum zu lassen, kann beiden Präferenzen gerecht werden.",
    "Eure Interessen können unterschiedliche Richtungen haben, etwa {tags}. Je nach Situation kann der Ansatz der einen Person den Blick der anderen erweitern.",
    "Weil ihr Situationen unterschiedlich betrachtet, könnt ihr Perspektiven entdecken, an die eine Person vielleicht noch nicht gedacht hat.",
    "Ideen und ein praktischer Blick kommen hier zusammen und können helfen, einen neuen Gedanken in eine umsetzbare Richtung zu bringen.",
    "Logik und Rücksicht können zusammenwirken: klare Kriterien lassen sich berücksichtigen, ohne die Auswirkungen auf Menschen aus dem Blick zu verlieren.",
    "Struktur und Flexibilität können zusammenwirken: Ihr könnt Nötiges planen und zugleich Raum für Anpassungen lassen.",
    "Beziehung und Umsetzung können zusammenwirken, indem Gespräche über gegenseitige Bedürfnisse zu konkreten Schritten führen.",
    "Auch bei gleichen Präferenzen kann sich jede Person auf andere Weise wohlfühlen. Sprecht darüber, was ihr braucht, wenn ihr gemeinsame Zeit oder Pläne festlegt.",
    "Ihr könnt sowohl gemeinsame Gespräche als auch Zeit zum individuellen Nachdenken einplanen.",
    "Ihr könnt beide Ansätze verbinden, indem ihr zunächst praktische Bedingungen prüft und anschließend Möglichkeiten erweitert.",
    "Bei Entscheidungen könnt ihr sowohl logische Kriterien als auch die Auswirkungen auf eure Beziehung berücksichtigen.",
    "Legt wichtige Termine im Voraus fest und lasst bei Einzelheiten Raum für Anpassungen."
  ],
  "pt-BR": [
    "Vocês podem ter formas parecidas de conversar e equilibrar o tempo juntos e o tempo individual, criando um ritmo familiar.",
    "Vocês podem partir de uma perspectiva semelhante ao observar detalhes concretos ou explorar possibilidades mais amplas.",
    "Vocês podem valorizar critérios semelhantes ao tomar decisões, o que facilita encontrar pontos em comum.",
    "As preferências de vocês sobre planejamento e flexibilidade podem ser parecidas, criando afinidade na rotina.",
    "Ambos valorizam vínculos e troca; compartilhar interesses pode ajudar a criar afinidade.",
    "Ambos tendem a ser atenciosos. Perceber de que apoio a outra pessoa precisa pode favorecer uma convivência acolhedora.",
    "Ambos tendem a valorizar ideias; explorar juntos novos assuntos e possibilidades pode criar pontos em comum.",
    "Ambos tendem a observar informações práticas, criando uma base compartilhada para conversar sobre experiências e condições concretas.",
    "Ambos tendem a valorizar a lógica; organizar juntos motivos e critérios pode deixar as decisões mais claras.",
    "Ambos tendem a preferir estrutura e planejamento, e organizar objetivos e horários juntos pode parecer natural.",
    "Ambos tendem a preferir flexibilidade e podem ajustar as opções conforme as circunstâncias.",
    "Ambos tendem a valorizar a ação e podem se coordenar para transformar ideias em próximos passos concretos.",
    "Vocês compartilham as quatro preferências e podem ter muitos pontos de partida em comum; ainda assim, as formas de expressão e necessidades de cada um podem ser diferentes.",
    "Uma pessoa pode organizar as ideias conversando, enquanto a outra pode preferir refletir sozinha antes de compartilhar. Reservar tempo para conversar e para pensar individualmente pode integrar os dois estilos.",
    "Uma pessoa pode olhar primeiro para informações concretas e condições práticas, enquanto a outra pode pensar antes em possibilidades ou novos caminhos. Verificar as condições e depois ampliar as opções combina as duas abordagens.",
    "Uma pessoa pode priorizar lógica e critérios consistentes, enquanto a outra pode considerar mais as pessoas e o impacto na relação. Avaliar os critérios e seus efeitos nas pessoas ajuda a incluir as duas perspectivas.",
    "Uma pessoa pode preferir definir planos e horários com antecedência, enquanto a outra pode preferir manter opções abertas. Combinar datas importantes e deixar espaço para ajustar detalhes pode contemplar as duas preferências.",
    "Os interesses de vocês podem seguir direções diferentes, como {tags}. Dependendo da situação, a abordagem de uma pessoa pode ampliar a perspectiva da outra.",
    "Como vocês podem olhar para uma situação de maneiras diferentes, talvez descubram perspectivas que uma das pessoas ainda não havia considerado.",
    "Ideias e uma abordagem prática se encontram aqui, o que pode ajudar a transformar um pensamento novo em um caminho possível.",
    "Lógica e consideração podem caminhar juntas, levando em conta critérios claros e também o impacto nas pessoas.",
    "Estrutura e flexibilidade podem se combinar: é possível planejar o necessário e deixar espaço para adaptações.",
    "Vínculo e ação podem se complementar, transformando conversas sobre as necessidades de cada um em atitudes concretas.",
    "Mesmo compartilhando as quatro preferências, cada pessoa pode se sentir confortável de um jeito. Ao planejar o tempo juntos, vale conferir as necessidades de ambos.",
    "Vocês podem reservar tanto momentos para conversar juntos quanto tempo para cada um organizar as próprias ideias.",
    "Vocês podem conectar as duas abordagens verificando primeiro as condições práticas e depois ampliando as possibilidades.",
    "Ao tomar uma decisão, procurem considerar tanto os critérios lógicos quanto o impacto na relação.",
    "Vocês podem definir as datas importantes com antecedência e deixar os detalhes abertos a ajustes."
  ],
  hi: [
    "बातचीत करने और साथ तथा अकेले बिताए समय का संतुलन बनाने के आपके तरीके मिलते-जुलते हो सकते हैं, जिससे एक परिचित लय बन सकती है।",
    "ठोस विवरण देखने या व्यापक संभावनाएँ खोजने में आप समान नज़रिए से शुरुआत कर सकते हैं।",
    "निर्णय लेते समय आप समान मानदंडों को महत्व दे सकते हैं, जिससे साझा आधार ढूँढ़ना आसान हो सकता है।",
    "योजना और लचीलेपन के प्रति आपकी पसंद मिलती-जुलती हो सकती है, जिससे रोज़मर्रा के कामों में तालमेल बन सकता है।",
    "आप दोनों रिश्तों और आपसी संवाद को महत्व देते हैं; रुचियाँ साझा करने से आपसी जुड़ाव बन सकता है।",
    "आप दोनों में ध्यान रखने की प्रवृत्ति है। दूसरे को किस सहायता की ज़रूरत है, यह समझना गर्मजोशी भरे संवाद को बढ़ावा दे सकता है।",
    "आप दोनों विचारों को महत्व देने की प्रवृत्ति रखते हैं; नए विषयों और संभावनाओं को साथ तलाशना साझा रुचि बना सकता है।",
    "आप दोनों व्यावहारिक जानकारी पर ध्यान देने की प्रवृत्ति रखते हैं, इसलिए ठोस अनुभवों और परिस्थितियों के आधार पर बात कर सकते हैं।",
    "आप दोनों तर्कपूर्ण दृष्टिकोण को महत्व देने की प्रवृत्ति रखते हैं; कारणों और मानदंडों को साथ व्यवस्थित करने से निर्णय स्पष्ट हो सकते हैं।",
    "आप दोनों संरचना और योजना पसंद करने की प्रवृत्ति रखते हैं, इसलिए लक्ष्य और समय-सारणी साथ तय करना सहज लग सकता है।",
    "आप दोनों लचीलेपन को पसंद करने की प्रवृत्ति रखते हैं और परिस्थितियों के अनुसार विकल्प बदल सकते हैं।",
    "आप दोनों कार्रवाई को महत्व देने की प्रवृत्ति रखते हैं, इसलिए विचारों को ठोस अगले कदमों में बदलने में तालमेल बना सकते हैं।",
    "आप चारों प्राथमिकताएँ साझा करते हैं और आपके शुरुआती बिंदु कई मामलों में समान हो सकते हैं; फिर भी, सहज अभिव्यक्ति और ज़रूरतें अलग हो सकती हैं।",
    "एक व्यक्ति बातचीत करके विचार व्यवस्थित कर सकता है, जबकि दूसरा साझा करने से पहले अकेले सोचने को पसंद कर सकता है। साथ बात करने और व्यक्तिगत रूप से सोचने—दोनों के लिए समय रखने से दोनों तरीके साथ चल सकते हैं।",
    "एक व्यक्ति पहले ठोस जानकारी और व्यावहारिक परिस्थितियाँ देख सकता है, जबकि दूसरा संभावनाओं या नई दिशाओं पर पहले विचार कर सकता है। पहले परिस्थितियाँ जाँचकर फिर विकल्प बढ़ाने से दोनों दृष्टिकोण जुड़ सकते हैं।",
    "एक व्यक्ति पहले तर्क और सुसंगत मानदंड देख सकता है, जबकि दूसरा लोगों और रिश्ते पर पड़ने वाले प्रभाव को अधिक महत्व दे सकता है। निर्णय में मानदंड और लोगों पर प्रभाव दोनों देखना, दोनों नज़रियों को शामिल कर सकता है।",
    "एक व्यक्ति योजनाएँ और समय-सारणी पहले तय करना पसंद कर सकता है, जबकि दूसरा विकल्प खुले रखना पसंद कर सकता है। महत्वपूर्ण तारीखें तय करके विवरण में बदलाव की गुंजाइश रखने से दोनों प्राथमिकताओं का ध्यान रखा जा सकता है।",
    "आपकी रुचियों की दिशाएँ अलग हो सकती हैं, जैसे {tags}। परिस्थिति के अनुसार एक व्यक्ति का तरीका दूसरे का नज़रिया व्यापक कर सकता है।",
    "परिस्थितियों को अलग तरीकों से देखने के कारण आप ऐसा दृष्टिकोण खोज सकते हैं जिस पर किसी एक ने पहले ध्यान न दिया हो।",
    "विचार और व्यावहारिक नज़रिया यहाँ साथ आते हैं, जिससे नए विचार को लागू करने योग्य दिशा में स्पष्ट किया जा सकता है।",
    "तर्क और संवेदनशीलता साथ आ सकते हैं, जिससे स्पष्ट मानदंडों के साथ लोगों पर पड़ने वाले प्रभाव को भी देखा जा सकता है।",
    "संरचना और लचीलापन साथ काम कर सकते हैं: ज़रूरी योजना बनाते हुए परिस्थिति के अनुसार बदलाव की जगह रखी जा सकती है।",
    "रिश्ते और कार्रवाई साथ आ सकते हैं, जिससे एक-दूसरे की ज़रूरतों पर बातचीत ठोस कदमों में बदल सकती है।",
    "चारों प्राथमिकताएँ समान होने पर भी सहज महसूस करने के तरीके अलग हो सकते हैं। साथ समय बिताने या योजना बनाने से पहले एक-दूसरे की ज़रूरतें जानें।",
    "साथ बातचीत करने और अलग-अलग अपने विचार व्यवस्थित करने—दोनों के लिए समय रखने की कोशिश करें।",
    "पहले व्यावहारिक परिस्थितियाँ देखकर और फिर संभावनाएँ बढ़ाकर दोनों तरीकों को जोड़ा जा सकता है।",
    "निर्णय लेते समय तार्किक मानदंडों और रिश्ते पर पड़ने वाले प्रभाव—दोनों पर विचार करें।",
    "महत्वपूर्ण तारीखें पहले तय करके विवरण में ज़रूरत के अनुसार बदलाव की गुंजाइश रखी जा सकती है।"
  ],
  id: [
    "Cara kalian berbincang dan menyeimbangkan waktu bersama maupun sendiri mungkin serupa, sehingga tercipta ritme yang terasa akrab.",
    "Kalian mungkin memulai dari sudut pandang serupa saat memperhatikan detail konkret atau menjelajahi kemungkinan yang lebih luas.",
    "Kalian mungkin menghargai kriteria yang serupa saat mengambil keputusan, sehingga lebih mudah menemukan titik temu.",
    "Preferensi kalian terhadap perencanaan dan fleksibilitas mungkin serupa, sehingga rutinitas sehari-hari terasa selaras.",
    "Kalian sama-sama menghargai hubungan dan interaksi; berbagi minat dapat membantu membangun kedekatan.",
    "Kalian berdua cenderung penuh perhatian. Memahami dukungan yang dibutuhkan satu sama lain dapat menjaga interaksi tetap hangat.",
    "Kalian berdua cenderung menghargai ide; menjelajahi topik dan kemungkinan baru bersama dapat menjadi titik temu.",
    "Kalian berdua cenderung memperhatikan informasi praktis, sehingga dapat berbincang berdasarkan pengalaman dan kondisi konkret.",
    "Kalian berdua cenderung menghargai pendekatan logis; menyusun alasan dan kriteria bersama dapat memperjelas keputusan.",
    "Kalian berdua cenderung menyukai struktur dan perencanaan, sehingga mengatur tujuan dan jadwal bersama mungkin terasa akrab.",
    "Kalian berdua cenderung menyukai fleksibilitas dan dapat menyesuaikan pilihan saat keadaan berubah.",
    "Kalian berdua cenderung menghargai tindakan, sehingga dapat bekerja selaras saat mengubah ide menjadi langkah nyata.",
    "Kalian memiliki kesamaan pada keempat preferensi dan mungkin memiliki banyak titik awal yang sama; meski begitu, cara mengekspresikan diri dan kebutuhan masing-masing tetap bisa berbeda.",
    "Satu orang mungkin merapikan pikiran lewat percakapan, sementara yang lain lebih suka berpikir sendiri sebelum berbagi. Menyediakan waktu untuk berbicara bersama dan merenung sendiri dapat menyatukan kedua cara.",
    "Satu orang mungkin lebih dulu melihat informasi konkret dan kondisi praktis, sementara yang lain terlebih dahulu memikirkan kemungkinan atau arah baru. Memeriksa kondisi lalu memperluas pilihan dapat menggabungkan keduanya.",
    "Satu orang mungkin lebih dulu mempertimbangkan logika dan kriteria yang konsisten, sementara yang lain lebih memperhatikan orang dan dampaknya pada hubungan. Memeriksa kriteria sekaligus dampaknya dapat mencakup kedua sudut pandang.",
    "Satu orang mungkin suka menetapkan rencana dan jadwal lebih awal, sementara yang lain lebih suka membiarkan pilihan tetap terbuka. Menentukan tanggal penting sambil memberi ruang untuk menyesuaikan detail dapat mengakomodasi keduanya.",
    "Minat kalian dapat mengarah ke hal yang berbeda, seperti {tags}. Bergantung pada situasinya, pendekatan satu orang dapat memperluas sudut pandang yang lain.",
    "Karena kalian melihat situasi dengan cara berbeda, kalian dapat menemukan sudut pandang yang mungkin belum terpikir oleh salah satu pihak.",
    "Ide dan pendekatan praktis berpadu di sini, sehingga gagasan baru dapat dijabarkan menjadi arah yang lebih mungkin dijalankan.",
    "Logika dan kepedulian dapat berjalan bersama, dengan mempertimbangkan kriteria yang jelas sekaligus dampaknya terhadap orang lain.",
    "Struktur dan fleksibilitas dapat berpadu: rencana penting dapat dibuat sambil tetap menyediakan ruang untuk penyesuaian.",
    "Hubungan dan tindakan dapat saling melengkapi, mengubah percakapan tentang kebutuhan masing-masing menjadi langkah nyata.",
    "Meski keempat preferensi sama, setiap orang bisa merasa nyaman dengan cara yang berbeda. Saat merencanakan waktu bersama, pastikan kebutuhan masing-masing dibicarakan.",
    "Cobalah menyediakan waktu untuk berbincang bersama sekaligus waktu bagi setiap orang untuk merapikan pikirannya sendiri.",
    "Kedua pendekatan dapat dihubungkan dengan memeriksa kondisi praktis terlebih dahulu, lalu memperluas pilihan yang tersedia.",
    "Saat mengambil keputusan, pertimbangkan kriteria logis sekaligus dampaknya terhadap hubungan.",
    "Tanggal penting dapat ditetapkan lebih awal, sementara detailnya tetap terbuka untuk disesuaikan."
  ],
  vi: [
    "Cách trò chuyện và cân bằng thời gian bên nhau với thời gian riêng của hai bạn có thể khá giống nhau, tạo nên một nhịp điệu quen thuộc.",
    "Hai bạn có thể có điểm xuất phát tương tự khi chú ý đến chi tiết cụ thể hoặc khám phá những khả năng rộng hơn.",
    "Hai bạn có thể coi trọng những tiêu chí tương tự khi đưa ra quyết định, nhờ đó dễ tìm được điểm chung.",
    "Sở thích của hai bạn về việc lên kế hoạch và linh hoạt có thể tương tự, tạo sự đồng điệu trong sinh hoạt hằng ngày.",
    "Cả hai đều coi trọng sự gắn kết và tương tác; chia sẻ sở thích có thể giúp tạo sự đồng cảm.",
    "Cả hai đều có xu hướng quan tâm đến người khác. Nhận ra đối phương cần được hỗ trợ thế nào có thể nuôi dưỡng sự giao tiếp ấm áp.",
    "Cả hai đều có xu hướng coi trọng ý tưởng; cùng khám phá chủ đề mới và những khả năng khác nhau có thể tạo điểm chung.",
    "Cả hai đều có xu hướng chú ý đến thông tin thực tế, nhờ đó có thể trò chuyện dựa trên trải nghiệm và điều kiện cụ thể.",
    "Cả hai đều có xu hướng coi trọng cách tiếp cận logic; cùng sắp xếp lý do và tiêu chí có thể giúp quyết định rõ ràng hơn.",
    "Cả hai đều có xu hướng thích cấu trúc và kế hoạch, nên việc cùng sắp xếp mục tiêu và lịch trình có thể tạo cảm giác quen thuộc.",
    "Cả hai đều có xu hướng thích sự linh hoạt và có thể điều chỉnh lựa chọn theo hoàn cảnh.",
    "Cả hai đều có xu hướng coi trọng hành động, nhờ đó có thể phối hợp khi biến ý tưởng thành những bước cụ thể tiếp theo.",
    "Hai bạn có chung cả bốn sở thích và có thể có nhiều điểm xuất phát giống nhau; tuy vậy, cách thể hiện thoải mái và nhu cầu của mỗi người vẫn có thể khác.",
    "Một người có thể sắp xếp suy nghĩ bằng cách trò chuyện, còn người kia có thể thích suy nghĩ một mình trước khi chia sẻ. Dành thời gian cho cả trò chuyện chung và suy ngẫm riêng có thể kết nối hai cách này.",
    "Một người có thể chú ý trước đến thông tin cụ thể và điều kiện thực tế, trong khi người kia nghĩ trước về khả năng hoặc hướng đi mới. Kiểm tra điều kiện rồi mở rộng lựa chọn giúp kết hợp cả hai cách.",
    "Một người có thể ưu tiên logic và tiêu chí nhất quán, còn người kia quan tâm nhiều hơn đến con người và ảnh hưởng đến mối quan hệ. Cân nhắc cả tiêu chí lẫn tác động đến mọi người giúp đưa cả hai góc nhìn vào quyết định.",
    "Một người có thể thích xác định kế hoạch và lịch trình trước, còn người kia muốn để ngỏ các lựa chọn. Chốt những lịch trình quan trọng nhưng linh hoạt ở chi tiết có thể dung hòa hai sở thích.",
    "Mối quan tâm của hai bạn có thể đi theo những hướng khác nhau, chẳng hạn {tags}. Tùy tình huống, cách tiếp cận của người này có thể mở rộng góc nhìn của người kia.",
    "Nhìn tình huống theo những cách khác nhau có thể giúp hai bạn nhận ra góc nhìn mà một người chưa từng nghĩ đến.",
    "Ý tưởng và cách tiếp cận thực tế có thể kết hợp, giúp cụ thể hóa suy nghĩ mới thành hướng có thể thực hiện.",
    "Logic và sự quan tâm có thể song hành, vừa cân nhắc tiêu chí rõ ràng vừa để ý đến ảnh hưởng đối với mọi người.",
    "Cấu trúc và linh hoạt có thể kết hợp: lập kế hoạch cần thiết đồng thời chừa khoảng trống để điều chỉnh theo tình hình.",
    "Sự gắn kết và hành động có thể bổ trợ nhau, biến cuộc trò chuyện về nhu cầu của mỗi người thành những bước cụ thể.",
    "Ngay cả khi có chung cả bốn sở thích, mỗi người vẫn có thể cảm thấy thoải mái theo cách khác nhau. Khi lên kế hoạch hoặc dành thời gian bên nhau, hãy trao đổi về nhu cầu của cả hai.",
    "Hãy thử dành thời gian để cùng trò chuyện và cả thời gian để mỗi người tự sắp xếp suy nghĩ.",
    "Hai cách tiếp cận có thể được kết nối bằng cách kiểm tra điều kiện thực tế trước, rồi mở rộng các lựa chọn có thể.",
    "Khi đưa ra quyết định, hãy cân nhắc cả tiêu chí logic lẫn ảnh hưởng của quyết định đối với mối quan hệ.",
    "Có thể xác định trước những lịch trình quan trọng và để các chi tiết linh hoạt điều chỉnh khi cần."
  ],
  tr: [
    "Sohbet etme ve birlikte geçirilen zamanla kişisel zamanı dengeleme biçimleriniz benzer olabilir; bu da tanıdık bir ritim yaratabilir.",
    "Somut ayrıntılara bakarken veya daha geniş olasılıkları araştırırken benzer bir başlangıç noktasına sahip olabilirsiniz.",
    "Karar verirken benzer ölçütlere değer verebilir, böylece ortak noktalar bulmayı kolaylaştırabilirsiniz.",
    "Planlama ve esneklik konusundaki tercihleriniz benzer olabilir ve günlük rutinde uyum sağlayabilir.",
    "İkiniz de ilişkileri ve etkileşimi önemsiyorsunuz; ilgi alanlarınızı paylaşmak yakınlık kurmanıza yardımcı olabilir.",
    "İkiniz de düşünceli davranma eğilimindesiniz. Diğer kişinin hangi desteğe ihtiyaç duyduğunu fark etmek sıcak bir iletişimi destekleyebilir.",
    "İkiniz de fikirlere değer verme eğilimindesiniz; yeni konuları ve olasılıkları birlikte keşfetmek ortaklık yaratabilir.",
    "İkiniz de pratik bilgilere dikkat etme eğilimindesiniz; somut deneyimler ve koşullar üzerinden konuşabilirsiniz.",
    "İkiniz de mantıklı yaklaşımlara değer verme eğilimindesiniz; gerekçeleri ve ölçütleri birlikte düzenlemek kararları netleştirebilir.",
    "İkiniz de düzeni ve planlamayı tercih etme eğilimindesiniz; hedefleri ve programları birlikte belirlemek tanıdık gelebilir.",
    "İkiniz de esnekliği tercih etme eğilimindesiniz; koşullar değiştikçe seçenekleri uyarlayabilirsiniz.",
    "İkiniz de harekete geçmeye önem verme eğilimindesiniz; fikirleri somut adımlara dönüştürürken uyum sağlayabilirsiniz.",
    "Dört tercihiniz de aynı ve ortak başlangıç noktalarınız çok olabilir; yine de rahat ifade biçimleriniz ve ihtiyaçlarınız farklılaşabilir.",
    "Biriniz konuşarak düşüncelerini toparlayabilir, diğeriniz paylaşmadan önce yalnız düşünmeyi tercih edebilir. Hem birlikte konuşmaya hem de bireysel düşünmeye zaman ayırmak iki yaklaşımı buluşturabilir.",
    "Biriniz önce somut bilgileri ve pratik koşulları değerlendirebilir, diğeriniz olasılıkları veya yeni yönleri önce düşünebilir. Önce koşulları kontrol edip sonra seçenekleri genişletmek iki yaklaşımı birleştirebilir.",
    "Biriniz önce mantığı ve tutarlı ölçütleri, diğeriniz ise insanları ve ilişkinin nasıl etkileneceğini daha fazla önemseyebilir. Karar verirken hem ölçütleri hem de insanlar üzerindeki etkisini değerlendirmek iki bakışı da kapsar.",
    "Biriniz planları ve programı önceden kesinleştirmeyi, diğeriniz seçenekleri açık tutmayı tercih edebilir. Önemli tarihleri belirleyip ayrıntılarda esneklik bırakmak iki tercihe de yer açabilir.",
    "İlgi alanlarınız {tags} gibi farklı yönlere uzanabilir. Duruma göre birinizin yaklaşımı diğerinin bakış açısını genişletebilir.",
    "Durumlara farklı biçimlerde bakmanız, birinizin daha önce düşünmediği bir bakış açısını keşfetmenizi sağlayabilir.",
    "Fikirler ve pratik yaklaşım bir araya gelerek yeni bir düşüncenin uygulanabilir bir yöne dönüşmesine yardımcı olabilir.",
    "Mantık ve düşüncelilik bir arada bulunabilir; net ölçütleri değerlendirirken insanlar üzerindeki etkiyi de hesaba katabilirsiniz.",
    "Düzen ve esneklik birlikte kullanılabilir: gerekli planları yaparken koşullara göre uyarlama payı bırakabilirsiniz.",
    "İlişki ve eylem bir araya gelerek birbirinizin ihtiyaçlarına dair konuşmaları somut adımlara dönüştürebilir.",
    "Dört tercihiniz aynı olsa bile her biriniz farklı şekillerde rahat hissedebilirsiniz. Birlikte zaman veya plan belirlerken ikinizin de ihtiyaçlarını konuşun.",
    "Birlikte sohbet etmeye ve her birinizin kendi başına düşüncelerini toparlamasına ayrı ayrı zaman ayırmayı deneyebilirsiniz.",
    "Önce pratik koşulları kontrol edip ardından olasılıkları genişleterek iki yaklaşımı birleştirebilirsiniz.",
    "Karar verirken mantıksal ölçütleri ve ilişkiniz üzerindeki etkileri birlikte değerlendirebilirsiniz.",
    "Önemli tarihleri önceden belirleyip ayrıntılarda gerektiğinde değişiklik yapma esnekliği bırakabilirsiniz."
  ],
  it: [
    "Potreste avere modi simili di dialogare e di bilanciare il tempo insieme e quello da soli, creando un ritmo familiare.",
    "Potreste partire da una prospettiva simile quando osservate dettagli concreti o esplorate possibilità più ampie.",
    "Potreste valorizzare criteri simili nel prendere decisioni, trovando più facilmente un terreno comune.",
    "Le vostre preferenze per la pianificazione e la flessibilità possono assomigliarsi e creare sintonia nella routine.",
    "Entrambi date valore ai legami e allo scambio; condividere i vostri interessi può creare sintonia.",
    "Entrambi tendete a essere premurosi. Accorgervi del sostegno di cui l'altra persona ha bisogno può favorire uno scambio caloroso.",
    "Entrambi tendete a valorizzare le idee; esplorare insieme nuovi argomenti e possibilità può creare un terreno comune.",
    "Entrambi tendete a considerare le informazioni pratiche, così potete dialogare partendo da esperienze e condizioni concrete.",
    "Entrambi tendete a valorizzare la logica; mettere in ordine insieme ragioni e criteri può rendere più chiare le decisioni.",
    "Entrambi tendete a preferire struttura e pianificazione; organizzare insieme obiettivi e orari può risultare familiare.",
    "Entrambi tendete a preferire la flessibilità e potete adattare le opzioni al cambiare delle circostanze.",
    "Entrambi tendete a valorizzare l'azione e potete coordinarvi nel trasformare le idee in passi concreti.",
    "Condividete tutte e quattro le preferenze e potreste avere molti punti di partenza comuni; le vostre modalità di espressione e necessità possono comunque differire.",
    "Una persona può chiarirsi le idee parlando, mentre l'altra può preferire riflettere da sola prima di condividere. Lasciare spazio sia al dialogo sia alla riflessione individuale può unire i due modi.",
    "Una persona può guardare prima ai dati concreti e alle condizioni pratiche, mentre l'altra può pensare prima alle possibilità o a nuove direzioni. Verificare le condizioni e poi ampliare le opzioni permette di combinare gli approcci.",
    "Una persona può dare priorità alla logica e a criteri coerenti, mentre l'altra può considerare maggiormente le persone e l'effetto sulla relazione. Valutare sia i criteri sia il loro impatto sulle persone include entrambi i punti di vista.",
    "Una persona può preferire definire in anticipo piani e orari, mentre l'altra può voler mantenere aperte le opzioni. Stabilire le date importanti lasciando flessibili i dettagli può rispettare entrambe le preferenze.",
    "I vostri interessi possono andare in direzioni diverse, come {tags}. A seconda della situazione, l'approccio di una persona può ampliare la prospettiva dell'altra.",
    "Guardare una situazione in modi diversi può farvi scoprire prospettive a cui uno di voi non aveva pensato.",
    "Idee e concretezza si incontrano e possono aiutare a trasformare un nuovo pensiero in una direzione realizzabile.",
    "Logica e attenzione possono convivere, considerando criteri chiari insieme all'impatto sulle persone.",
    "Struttura e flessibilità possono integrarsi: potete pianificare ciò che serve lasciando spazio agli adattamenti.",
    "Relazione e azione possono integrarsi, trasformando il dialogo sui bisogni reciproci in passi concreti.",
    "Anche condividendo tutte e quattro le preferenze, ciascuno può sentirsi a proprio agio in modo diverso. Quando pianificate del tempo insieme, confrontatevi sulle necessità di entrambi.",
    "Potete riservare sia momenti per parlare insieme sia tempo perché ciascuno riordini i propri pensieri.",
    "Potete collegare i due approcci verificando prima le condizioni pratiche e poi ampliando le possibilità.",
    "Nel decidere, provate a considerare sia i criteri logici sia l'impatto sulla relazione.",
    "Potete fissare in anticipo le date importanti e lasciare i dettagli modificabili secondo necessità."
  ],
  ru: [
    "Ваши способы общения и распределения времени вместе и наедине могут быть похожи, создавая привычный ритм.",
    "Вы можете исходить из похожего взгляда, обращая внимание на конкретные детали или исследуя более широкие возможности.",
    "При принятии решений вы можете ценить схожие критерии и легче находить общий подход.",
    "Ваши предпочтения в планировании и гибкости могут быть похожи и создавать общий ритм повседневной жизни.",
    "Вы оба цените отношения и общение; обмен интересами может помочь укрепить взаимопонимание.",
    "Вы оба склонны проявлять заботу. Внимание к тому, какая поддержка нужна другому, может сделать общение теплее.",
    "Вы оба склонны ценить идеи; совместное обсуждение новых тем и возможностей может стать точкой соприкосновения.",
    "Вы оба склонны обращать внимание на практическую информацию и можете обсуждать конкретный опыт и условия.",
    "Вы оба склонны ценить логичный подход; совместное уточнение причин и критериев может сделать решения яснее.",
    "Вы оба склонны предпочитать структуру и планирование, поэтому совместное определение целей и расписания может быть привычным.",
    "Вы оба склонны ценить гибкость и можете менять варианты с учетом обстоятельств.",
    "Вы оба склонны ценить действие и можете слаженно превращать идеи в конкретные следующие шаги.",
    "У вас совпадают все четыре предпочтения, поэтому общих отправных точек может быть много; при этом способы выражения и потребности каждого могут различаться.",
    "Один может упорядочивать мысли в разговоре, а другой — предпочитать сначала подумать в одиночестве. Время и для общения, и для личных размышлений поможет объединить оба подхода.",
    "Один может сначала обратить внимание на конкретные сведения и практические условия, а другой — на возможности или новые направления. Проверка условий с последующим расширением вариантов объединяет оба подхода.",
    "Один может прежде всего учитывать логику и последовательные критерии, а другой — людей и влияние на отношения. Учет и критериев, и их воздействия на людей помогает принять во внимание обе точки зрения.",
    "Один может предпочитать заранее определять планы и расписание, а другой — оставлять варианты открытыми. Можно заранее согласовать важные даты, сохранив возможность менять детали.",
    "Ваши интересы могут быть направлены по-разному, например на {tags}. В зависимости от ситуации подход одного может расширить взгляд другого.",
    "Разный взгляд на ситуацию может помочь заметить перспективу, о которой один из вас раньше не задумывался.",
    "Идеи и практичный подход могут объединиться и помочь превратить новую мысль в осуществимое направление.",
    "Логика и забота могут дополнять друг друга: можно учитывать четкие критерии и одновременно думать о влиянии на людей.",
    "Структура и гибкость могут сочетаться: можно составить необходимый план и оставить место для изменений.",
    "Отношения и действие могут сочетаться, помогая переводить разговор о потребностях друг друга в конкретные шаги.",
    "Даже при совпадении всех четырех предпочтений каждому может быть комфортен свой подход. Обсуждайте потребности обоих, планируя совместное время.",
    "Попробуйте выделять время и для совместных разговоров, и для того, чтобы каждый мог спокойно обдумать свои мысли.",
    "Можно связать оба подхода: сначала проверить практические условия, а затем расширить круг возможностей.",
    "При принятии решения учитывайте и логические критерии, и влияние решения на ваши отношения.",
    "Важные даты можно определить заранее, оставив детали гибкими для необходимых изменений."
  ],
  nl: [
    "Jullie kunnen op een vergelijkbare manier praten en tijd samen en alleen verdelen, waardoor een vertrouwd ritme kan ontstaan.",
    "Jullie kunnen vanuit een vergelijkbaar vertrekpunt naar concrete details kijken of bredere mogelijkheden verkennen.",
    "Jullie kunnen bij beslissingen vergelijkbare criteria belangrijk vinden, waardoor gezamenlijke uitgangspunten makkelijker te vinden zijn.",
    "Jullie voorkeuren voor planning en flexibiliteit kunnen op elkaar lijken en overeenkomsten geven in dagelijkse routines.",
    "Jullie hechten allebei waarde aan relaties en uitwisseling; interesses delen kan voor onderlinge verbondenheid zorgen.",
    "Jullie zijn allebei vaak attent. Oog hebben voor de steun die de ander nodig heeft, kan bijdragen aan warme interacties.",
    "Jullie hechten allebei vaak waarde aan ideeën; samen nieuwe onderwerpen en mogelijkheden verkennen kan een raakvlak bieden.",
    "Jullie letten allebei vaak op praktische informatie en kunnen ervaringen en concrete omstandigheden als uitgangspunt nemen.",
    "Jullie waarderen allebei vaak een logische aanpak; redenen en criteria samen ordenen kan beslissingen verduidelijken.",
    "Jullie geven allebei vaak de voorkeur aan structuur en planning, waardoor doelen en agenda's samen ordenen vertrouwd kan voelen.",
    "Jullie geven allebei vaak de voorkeur aan flexibiliteit en kunnen opties aanpassen wanneer omstandigheden veranderen.",
    "Jullie hechten allebei vaak waarde aan actie en kunnen ideeën samen omzetten in concrete vervolgstappen.",
    "Jullie delen alle vier de voorkeuren en hebben mogelijk veel gemeenschappelijke uitgangspunten; toch kunnen jullie behoeften en prettige manieren van uitdrukken verschillen.",
    "De een kan gedachten ordenen door te praten, terwijl de ander liever eerst alleen nadenkt. Tijd maken voor zowel samen praten als individueel nadenken kan beide manieren verbinden.",
    "De een kijkt misschien eerst naar concrete informatie en praktische voorwaarden, terwijl de ander eerder mogelijkheden of nieuwe richtingen ziet. Eerst voorwaarden bekijken en daarna opties verbreden brengt beide aanpakken samen.",
    "De een kijkt misschien eerst naar logica en consequente criteria, terwijl de ander meer rekening houdt met mensen en de invloed op de relatie. Zowel criteria als hun effect op mensen meenemen kan beide perspectieven recht doen.",
    "De een legt plannen en afspraken misschien graag vooraf vast, terwijl de ander opties liever openhoudt. Belangrijke momenten vastleggen en details flexibel houden kan ruimte bieden aan beide voorkeuren.",
    "Jullie interesses kunnen verschillende kanten opgaan, zoals {tags}. Afhankelijk van de situatie kan de aanpak van de een het perspectief van de ander verbreden.",
    "Doordat jullie situaties anders bekijken, kunnen jullie perspectieven ontdekken waar een van beiden nog niet aan had gedacht.",
    "Ideeën en een praktische aanpak komen hier samen en kunnen helpen een nieuw idee om te zetten in een haalbare richting.",
    "Logica en aandacht voor anderen kunnen samengaan: duidelijke criteria wegen mee, evenals het effect op mensen.",
    "Structuur en flexibiliteit kunnen samengaan: maak de nodige plannen en laat ruimte om ze aan te passen.",
    "Relatie en actie kunnen samengaan door gesprekken over elkaars behoeften om te zetten in concrete stappen.",
    "Ook wanneer alle vier de voorkeuren overeenkomen, voelt ieder zich mogelijk op een andere manier prettig. Bespreek elkaars behoeften bij het plannen van tijd samen.",
    "Probeer zowel tijd vrij te maken om samen te praten als tijd waarin ieder afzonderlijk gedachten kan ordenen.",
    "Jullie kunnen beide aanpakken verbinden door eerst praktische voorwaarden te bekijken en daarna de mogelijkheden te verkennen.",
    "Neem bij een beslissing zowel logische criteria als de invloed op jullie relatie mee.",
    "Leg belangrijke afspraken vooraf vast en laat details open voor aanpassingen wanneer dat nodig is."
  ],
  pl: [
    "Możecie podobnie prowadzić rozmowy i równoważyć wspólny czas z czasem dla siebie, tworząc znajomy rytm.",
    "Możecie podobnie rozpoczynać przyglądanie się sytuacji, zwracając uwagę na konkrety lub szersze możliwości.",
    "Przy podejmowaniu decyzji możecie cenić podobne kryteria, dzięki czemu łatwiej znaleźć wspólny punkt odniesienia.",
    "Wasze preferencje dotyczące planowania i elastyczności mogą być podobne i ułatwiać organizację codziennych spraw.",
    "Oboje cenicie relacje i kontakt; dzielenie się zainteresowaniami może budować porozumienie.",
    "Oboje możecie być uważni na potrzeby innych. Dostrzeganie potrzebnego wsparcia może sprzyjać ciepłej wymianie.",
    "Oboje możecie cenić pomysły; wspólne odkrywanie nowych tematów i możliwości może stać się wspólnym punktem.",
    "Oboje możecie zwracać uwagę na praktyczne informacje i rozmawiać na podstawie konkretnych doświadczeń oraz warunków.",
    "Oboje możecie cenić logiczne podejście; wspólne uporządkowanie powodów i kryteriów może pomóc doprecyzować decyzje.",
    "Oboje możecie preferować strukturę i planowanie, dlatego wspólne porządkowanie celów i harmonogramu może być naturalne.",
    "Oboje możecie preferować elastyczność i dostosowywać wybory do zmieniających się okoliczności.",
    "Oboje możecie cenić działanie i współpracować przy przekładaniu pomysłów na konkretne kolejne kroki.",
    "Dzielicie wszystkie cztery preferencje i możecie mieć wiele wspólnych punktów wyjścia; mimo to wasze potrzeby i wygodne sposoby wyrażania siebie mogą się różnić.",
    "Jedna osoba może porządkować myśli w rozmowie, a druga woli najpierw pomyśleć samodzielnie. Czas na wspólną rozmowę i indywidualną refleksję może połączyć oba sposoby.",
    "Jedna osoba może najpierw zwracać uwagę na konkretne informacje i praktyczne warunki, a druga na możliwości lub nowe kierunki. Sprawdzenie warunków, a następnie poszerzenie opcji łączy oba podejścia.",
    "Jedna osoba może najpierw brać pod uwagę logikę i spójne kryteria, a druga bardziej ludzi i wpływ na relację. Uwzględnienie kryteriów oraz ich wpływu na ludzi pozwala wziąć pod uwagę obie perspektywy.",
    "Jedna osoba może woleć ustalać plany i terminy z wyprzedzeniem, a druga zostawiać sobie otwarte możliwości. Ustalenie ważnych dat i pozostawienie elastyczności w szczegółach może uwzględnić oba podejścia.",
    "Wasze zainteresowania mogą iść w różnych kierunkach, na przykład {tags}. Zależnie od sytuacji podejście jednej osoby może poszerzyć perspektywę drugiej.",
    "Różne spojrzenie na sytuację może pomóc odkryć perspektywę, której jedna osoba wcześniej nie brała pod uwagę.",
    "Pomysły i praktyczne podejście mogą się połączyć, pomagając przełożyć nową myśl na możliwy do realizacji kierunek.",
    "Logika i troska mogą współgrać: można uwzględnić jasne kryteria i jednocześnie wpływ na ludzi.",
    "Struktura i elastyczność mogą się uzupełniać: można zaplanować to, co potrzebne, i zostawić miejsce na zmiany.",
    "Relacja i działanie mogą współgrać, przekładając rozmowy o wzajemnych potrzebach na konkretne kroki.",
    "Nawet przy zgodności wszystkich czterech preferencji każda osoba może czuć się komfortowo w inny sposób. Planując wspólny czas, warto omówić potrzeby obu stron.",
    "Warto znaleźć czas zarówno na wspólną rozmowę, jak i na samodzielne uporządkowanie myśli.",
    "Możecie połączyć oba podejścia: najpierw sprawdzić praktyczne warunki, a potem poszerzyć dostępne możliwości.",
    "Podejmując decyzję, uwzględnijcie zarówno logiczne kryteria, jak i wpływ na relację.",
    "Ważne terminy można ustalić wcześniej, pozostawiając szczegóły otwarte na potrzebne zmiany."
  ],
  ar: [
    "قد تتشابه طريقتكما في الحوار والموازنة بين الوقت المشترك والوقت الخاص، مما يساعد على إيجاد إيقاع مألوف.",
    "قد تنطلقان من منظور متقارب عند ملاحظة التفاصيل الملموسة أو استكشاف إمكانات أوسع.",
    "قد تقدّران معايير متشابهة عند اتخاذ القرارات، مما يسهل العثور على أرضية مشتركة.",
    "قد تتشابه تفضيلاتكما في التخطيط والمرونة، مما يساعد على تحقيق انسجام في الروتين اليومي.",
    "يقدّر كلاكما العلاقات والتواصل؛ وقد تساعد مشاركة الاهتمامات على بناء التقارب.",
    "يميل كلاكما إلى مراعاة الآخرين. والانتباه إلى نوع الدعم الذي يحتاجه الطرف الآخر قد يعزز تواصلًا دافئًا.",
    "يميل كلاكما إلى تقدير الأفكار؛ وقد يخلق استكشاف موضوعات وإمكانات جديدة معًا أرضية مشتركة.",
    "يميل كلاكما إلى الاهتمام بالمعلومات العملية، مما يتيح الحوار انطلاقًا من تجارب وظروف ملموسة.",
    "يميل كلاكما إلى تقدير التفكير المنطقي؛ وقد يساعد ترتيب الأسباب والمعايير معًا على توضيح القرارات.",
    "يميل كلاكما إلى تفضيل التنظيم والتخطيط، وقد يبدو ترتيب الأهداف والمواعيد معًا أمرًا مألوفًا.",
    "يميل كلاكما إلى تفضيل المرونة، ويمكنكما تعديل الخيارات وفقًا للظروف.",
    "يميل كلاكما إلى تقدير المبادرة، وقد تنسجمان عند تحويل الأفكار إلى خطوات عملية تالية.",
    "تتشاركان التفضيلات الأربعة كلها، وقد تكون لديكما نقاط انطلاق مشتركة كثيرة؛ ومع ذلك قد تختلف احتياجات كل منكما وطريقته المريحة في التعبير.",
    "قد يرتب أحدكما أفكاره من خلال الحوار، بينما يفضل الآخر التفكير منفردًا قبل المشاركة. وإتاحة وقت للحوار المشترك والتأمل الفردي تساعد على الجمع بين الأسلوبين.",
    "قد يهتم أحدكما أولًا بالمعلومات المحددة والظروف العملية، بينما يفكر الآخر أولًا في الإمكانات أو الاتجاهات الجديدة. والتحقق من الظروف ثم توسيع الخيارات يجمع بين النهجين.",
    "قد يعطي أحدكما الأولوية للمنطق والمعايير المتسقة، بينما يهتم الآخر أكثر بالأشخاص وأثر القرار على العلاقة. والنظر إلى المعايير وأثرها على الأشخاص يتيح مراعاة وجهتي النظر.",
    "قد يفضل أحدكما تحديد الخطط والمواعيد مسبقًا، بينما يفضل الآخر إبقاء الخيارات مفتوحة. ويمكن تحديد المواعيد المهمة مع ترك مساحة لتعديل التفاصيل بما يراعي التفضيلين.",
    "قد تتجه اهتماماتكما إلى مسارات مختلفة مثل {tags}. وبحسب الموقف، قد يوسع نهج أحدكما منظور الآخر.",
    "قد يساعد اختلاف طريقة النظر إلى المواقف على اكتشاف زاوية لم يفكر فيها أحدكما من قبل.",
    "يجتمع التفكير بالأفكار مع النهج العملي، مما قد يساعد على تحويل فكرة جديدة إلى اتجاه قابل للتنفيذ.",
    "يمكن أن يجتمع المنطق مع مراعاة الآخرين، بحيث تؤخذ المعايير الواضحة وأثرها على الأشخاص في الحسبان.",
    "يمكن الجمع بين التنظيم والمرونة: وضع الخطط اللازمة مع ترك مجال للتكيف مع الظروف.",
    "يمكن أن يجتمع الاهتمام بالعلاقة مع المبادرة، فتحول الأحاديث عن احتياجات كل منكما إلى خطوات ملموسة.",
    "حتى مع تشارك التفضيلات الأربعة، قد يشعر كل منكما بالراحة بطريقة مختلفة. تحققا من احتياجاتكما عند التخطيط للوقت المشترك أو وضع الخطط.",
    "يمكنكما تخصيص وقت للحوار معًا ووقت آخر لكل منكما لترتيب أفكاره على حدة.",
    "يمكن وصل النهجين بالتحقق أولًا من الظروف العملية ثم توسيع الخيارات الممكنة.",
    "عند اتخاذ قرار، حاولا مراعاة المعايير المنطقية وأثر القرار على العلاقة معًا.",
    "يمكن تحديد المواعيد المهمة مسبقًا مع إبقاء التفاصيل قابلة للتعديل عند الحاجة."
  ]
};

Object.entries(relationshipAnalysisTranslations).forEach(
  ([language, translationsForLanguage]) => {
    relationshipAnalysisKeys.forEach((key, index) => {
      translations[language][key] = translationsForLanguage[index];
    });
  }
);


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

  "zh-CN": {
    ISTJ:["认真负责并坚持完成任务。","重视事实和具体信息。","喜欢计划和秩序。","寻找逻辑且现实的解决方案。","信任稳定且经过验证的方法。"],
    ISFJ:["细心关注身边人的需要。","认真负责地处理任务。","重视具体事实和细节。","喜欢稳定有序的环境。","对亲近的人持续而忠诚。"],
    INFJ:["深入思考人与情况的意义和联系。","努力理解他人的情绪和动机。","重视自己的价值观和意义。","思考未来方向和可能性。","持续追求自己认为重要的目标。"],
    INTJ:["思考长期方向和可能性。","寻找复杂问题中的结构和规律。","喜欢独立思考和判断。","寻找实现目标的系统方法。","追求更好的方法和高质量结果。"],
    ISTP:["用逻辑分析问题并寻找解决方案。","通过直接经验理解事物如何运作。","实际地应对现实问题。","根据情况灵活行动。","愿意尝试新体验和活动。"],
    ISFP:["重视自己的价值观和情感。","安静而温暖地关心身边的人。","细心观察当下的体验。","根据情况灵活行动。","自然表达自己的方式和个性。"],
    INFP:["重视自己的价值观和意义。","努力理解他人的可能性和情感。","探索新的想法和可能性。","喜欢创造性思考和表达。","深入投入对自己有意义的事情。"],
    INTP:["逻辑分析想法和概念。","深入研究问题的原理和结构。","质疑现有方法并探索其他可能。","喜欢独立思考。","享受理解复杂问题的过程。"],
    ESTP:["快速理解眼前情况并采取行动。","喜欢直接体验和行动。","实际解决现实问题。","灵活应对意外情况。","享受新体验和刺激。"],
    ESFP:["享受与他人一起体验生活。","生动地体验当下。","快速察觉他人的情绪和需要。","喜欢通过直接体验学习。","积极参与新的有趣活动。"],
    ENFP:["探索新的可能性。","喜欢连接和扩展想法。","重视关系中的温暖交流。","比起固定方式更喜欢灵活应对。","对新体验和变化保持开放。"],
    ENTP:["为新问题提出多种可能性。","喜欢逻辑分析和发展想法。","会质疑现有方式。","喜欢新的挑战和变化。","自由探索各种兴趣。"],
    ESTJ:["设定目标并积极执行。","系统地组织人员和工作。","重视现实结果和效率。","喜欢明确的标准和流程。","负责任地推进任务。"],
    ESFJ:["重视与周围人的和谐关系。","细心关注他人的需要。","喜欢合作完成事情。","重视承诺和责任。","愿意提供实际帮助。"],
    ENFJ:["快速察觉他人的情绪和需要。","喜欢发现并支持他人的潜力。","喜欢与他人共同实现目标。","重视关系中的和谐与合作。","带领他人走向重要的方向。"],
    ENTJ:["设定目标并积极推进。","思考长期方向和战略。","发现低效方式时会尝试改进。","重视逻辑和效率。","系统地组织人员和资源。"]
  }

};


/* Fallback:
   Korean uses the original Korean traits; other languages without
   a dedicated table use English localized traits.
*/

const traitFallback = localizedTraits.en;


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

  const language = translations[currentLanguage] || translations.ko;

  return language[key] !== undefined
    ? language[key]
    : translations.ko[key] || key;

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

  return translations.ko.tags[tag] || tag;

}


function getLocalizedTraits(type) {

  if (currentLanguage === "ko") {
    return mbtiData[type].traits;
  }

  if (
    localizedTraits[currentLanguage] &&
    localizedTraits[currentLanguage][type]
  ) {
    return localizedTraits[currentLanguage][type];
  }

  if (traitFallback[type]) {
    return traitFallback[type];
  }

  return mbtiData[type].traits;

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

    ja: "MBTI相性テスト | 無料MBTI相性スコア | MBTI MATCH",

    "zh-CN": "MBTI匹配测试 | 免费MBTI匹配分数 | MBTI MATCH",

    "zh-TW": "MBTI配對測試 | 免費MBTI配對分數 | MBTI MATCH",

    es: "Test de compatibilidad MBTI | Puntuación gratuita | MBTI MATCH",

    fr: "Test de compatibilité MBTI | Score gratuit | MBTI MATCH",

    de: "MBTI-Kompatibilitätstest | Kostenloser Score | MBTI MATCH",

    "pt-BR": "Teste de Compatibilidade MBTI | Pontuação Grátis | MBTI MATCH",

    hi: "MBTI अनुकूलता टेस्ट | मुफ्त MBTI स्कोर | MBTI MATCH",

    id: "Tes Kecocokan MBTI | Skor Gratis | MBTI MATCH",

    vi: "Bài kiểm tra tương hợp MBTI | Điểm miễn phí | MBTI MATCH",

    tr: "MBTI Uyumluluk Testi | Ücretsiz Uyumluluk Puanı | MBTI MATCH",

    it: "Test di compatibilità MBTI | Punteggio gratuito | MBTI MATCH",

    ru: "Тест на совместимость MBTI | Бесплатная оценка | MBTI MATCH",

    nl: "MBTI-compatibiliteitstest | Gratis score | MBTI MATCH",

    pl: "Test zgodności MBTI | Darmowy wynik | MBTI MATCH",

    ar: "اختبار توافق MBTI | نتيجة توافق مجانية | MBTI MATCH"

  };

  return titles[currentLanguage] || titles.ko;

}


function updateMetaTags() {

  const descriptions = {

    ko: "내 MBTI와 상대방의 MBTI를 선택해 궁합 점수를 확인해보세요.",

    en: "Choose two MBTI types and explore their compatibility score.",

    ja: "二人のMBTIを選択して相性スコアを確認しましょう。",

    "zh-CN": "选择两人的MBTI，查看匹配分数。",

    "zh-TW": "選擇兩人的MBTI，查看配對分數。",

    es: "Selecciona dos tipos MBTI y explora su puntuación de compatibilidad.",

    fr: "Choisissez deux types MBTI et découvrez leur score de compatibilité.",

    de: "Wählen Sie zwei MBTI-Typen und entdecken Sie ihren Kompatibilitätswert.",

    "pt-BR": "Escolha dois tipos MBTI e veja sua pontuação de compatibilidade.",

    hi: "दो MBTI प्रकार चुनें और उनकी अनुकूलता का स्कोर देखें।",

    id: "Pilih dua tipe MBTI dan lihat skor kecocokannya.",

    vi: "Chọn hai loại MBTI và xem điểm tương hợp của họ.",

    tr: "İki MBTI tipi seçin ve uyumluluk puanını görün.",

    it: "Scegli due tipi MBTI e scopri il loro punteggio di compatibilità.",

    ru: "Выберите два типа MBTI и узнайте их оценку совместимости.",

    nl: "Kies twee MBTI-types en bekijk hun compatibiliteitsscore.",

    pl: "Wybierz dwa typy MBTI i sprawdź ich wynik zgodności.",

    ar: "اختر نمطي MBTI لمعرفة درجة التوافق بينهما."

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

}


/* =========================================================
   STATIC TEXT
========================================================= */

function updateStaticText() {

  document.querySelectorAll("[data-i18n]").forEach(element => {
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
    },

    "zh-CN": {
      privacy: "隐私政策",
      terms: "使用条款"
    },

    "zh-TW": {
      privacy: "隱私權政策",
      terms: "使用條款"
    },

    es: {
      privacy: "Política de privacidad",
      terms: "Términos de uso"
    },

    fr: {
      privacy: "Politique de confidentialité",
      terms: "Conditions d'utilisation"
    },

    de: {
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen"
    },

    "pt-BR": {
      privacy: "Política de Privacidade",
      terms: "Termos de Uso"
    },

    hi: {
      privacy: "गोपनीयता नीति",
      terms: "उपयोग की शर्तें"
    },

    id: {
      privacy: "Kebijakan Privasi",
      terms: "Ketentuan Penggunaan"
    },

    vi: {
      privacy: "Chính sách bảo mật",
      terms: "Điều khoản sử dụng"
    },

    tr: {
      privacy: "Gizlilik Politikası",
      terms: "Kullanım Şartları"
    },

    it: {
      privacy: "Privacy",
      terms: "Termini di utilizzo"
    },

    ru: {
      privacy: "Политика конфиденциальности",
      terms: "Условия использования"
    },

    nl: {
      privacy: "Privacybeleid",
      terms: "Gebruiksvoorwaarden"
    },

    pl: {
      privacy: "Polityka prywatności",
      terms: "Warunki korzystania"
    },

    ar: {
      privacy: "سياسة الخصوصية",
      terms: "شروط الاستخدام"
    }

  };

  return (
    labels[currentLanguage] ||
    labels.ko
  )[type];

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
        axisPreferenceNames[axis][first.axes[axis]]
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

    ja: "二人のMBTIを両方選択してください。",

    "zh-CN": "请选择两人的MBTI。",

    "zh-TW": "請選擇兩人的MBTI。",

    es: "Selecciona los dos tipos MBTI.",

    fr: "Veuillez sélectionner les deux types MBTI.",

    de: "Bitte wählen Sie beide MBTI-Typen aus.",

    "pt-BR": "Selecione os dois tipos MBTI.",

    hi: "कृपया दोनों MBTI प्रकार चुनें।",

    id: "Silakan pilih kedua tipe MBTI.",

    vi: "Vui lòng chọn cả hai loại MBTI.",

    tr: "Lütfen iki MBTI tipini de seçin.",

    it: "Seleziona entrambi i tipi MBTI.",

    ru: "Пожалуйста, выберите оба типа MBTI.",

    nl: "Selecteer beide MBTI-types.",

    pl: "Wybierz oba typy MBTI.",

    ar: "يرجى اختيار نمطي MBTI."

  };

  return (
    messages[currentLanguage] ||
    messages.ko
  );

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

  const content = {

    ko: `
      <p class="modal-eyebrow">HOW IT IS CALCULATED</p>
      <h2>궁합 점수는<br>어떻게 계산하나요?</h2>
      <p>MBTI MATCH의 궁합 점수는 두 사람의 MBTI 네 가지 선호 지표와 관계에서 참고할 수 있는 몇 가지 성향을 바탕으로 만든 자체적인 참고 지표입니다.</p>
      <h3>01. 성향 조화 — 40점</h3>
      <p>E/I, S/N, T/F, J/P 네 가지 선호 지표를 각각 비교합니다. 같은 선호와 다른 선호를 구분해 기본적인 성향 차이를 살펴봅니다.</p>
      <h3>02. 관계 조율 — 30점</h3>
      <p>소통 방식, 감정 표현, 생활 리듬, 의사결정 네 가지 영역을 살펴봅니다.</p>
      <h3>03. 관계 케미 — 30점</h3>
      <p>두 사람에게 공통적으로 나타나는 성향과 서로 다른 성향이 만들어낼 수 있는 보완 가능성을 함께 살펴봅니다.</p>
      <p>점수는 두 사람의 성향을 살펴보기 위한 하나의 참고값이며 관계의 성공 여부를 의미하지 않습니다.</p>
    `,

    en: `
      <p class="modal-eyebrow">HOW IT IS CALCULATED</p>
      <h2>How is the compatibility<br>score calculated?</h2>
      <p>The MBTI MATCH score is a reference indicator based on four MBTI preference dimensions and several relationship-related characteristics.</p>
      <h3>01. Preference Harmony — 40 pts</h3>
      <p>We compare E/I, S/N, T/F and J/P to explore basic preference differences.</p>
      <h3>02. Relationship Coordination — 30 pts</h3>
      <p>We examine communication, emotional expression, daily rhythm and decision-making.</p>
      <h3>03. Relationship Chemistry — 30 pts</h3>
      <p>We consider shared tendencies and the possibility of complementing each other through different tendencies.</p>
      <p>The score is a reference value for exploring preferences, not a prediction of relationship success.</p>
    `,

    ja: `
      <p class="modal-eyebrow">HOW IT IS CALCULATED</p>
      <h2>相性スコアは<br>どう計算されますか？</h2>
      <p>MBTI MATCHのスコアは、4つのMBTI指標と関係で参考にできる特徴をもとに作った独自の参考指標です。</p>
      <h3>01. 性向の調和 — 40点</h3>
      <p>E/I、S/N、T/F、J/Pを比較して基本的な違いを見ます。</p>
      <h3>02. 関係の調整 — 30点</h3>
      <p>コミュニケーション、感情表現、生活リズム、意思決定を見ます。</p>
      <h3>03. 関係のケミストリー — 30点</h3>
      <p>共通する傾向と異なる傾向から生まれる補完の可能性を見ます。</p>
      <p>スコアは関係の成功を予測するものではなく、二人の傾向を見るための参考値です。</p>
    `,

    "zh-CN": `
      <p class="modal-eyebrow">HOW IT IS CALCULATED</p>
      <h2>匹配分数<br>是如何计算的？</h2>
      <p>MBTI MATCH分数是根据四个MBTI偏好指标以及关系中的相关倾向制作的参考指标。</p>
      <h3>01. 性格协调 — 40分</h3>
      <p>比较E/I、S/N、T/F、J/P，观察基本性格差异。</p>
      <h3>02. 关系协调 — 30分</h3>
      <p>观察沟通方式、情感表达、生活节奏和决策方式。</p>
      <h3>03. 关系默契 — 30分</h3>
      <p>同时观察共同倾向和不同倾向可能形成的互补性。</p>
      <p>该分数只是了解两人倾向的参考值，并不是对关系成功与否的预测。</p>
    `

  };

  return content[currentLanguage] ||
    content.en;

}


/* =========================================================
   OTHER MODALS
========================================================= */

function getMbtiContent() {

  const content = {

    ko: `
      <p class="modal-eyebrow">ABOUT MBTI</p>
      <h2>MBTI란 무엇인가요?</h2>
      <p>MBTI는 사람들이 정보를 받아들이고 판단하며 생활하는 방식에서 나타나는 선호를 이해하기 위한 성격 유형 도구입니다.</p>
      <p>네 가지 선호 지표의 조합으로 16가지 유형을 구성합니다.</p>
      <h3>E / I — 에너지 방향</h3>
      <p>E와 I는 에너지를 사용하는 방식과 외부 세계와 상호작용하는 선호를 살펴봅니다.</p>
      <h3>S / N — 정보 인식</h3>
      <p>S와 N은 정보를 받아들이고 바라보는 방식의 선호를 살펴봅니다.</p>
      <h3>T / F — 판단 기준</h3>
      <p>T와 F는 결정을 내릴 때 고려하는 기준과 관점을 살펴봅니다.</p>
      <h3>J / P — 생활 방식</h3>
      <p>J와 P는 외부 환경에 대응하고 생활을 구성하는 방식의 선호를 살펴봅니다.</p>
      <h3>MBTI를 관계에 사용할 때</h3>
      <p>MBTI 유형은 사람을 완전히 설명하는 고정된 규칙이 아닙니다. 같은 유형 안에서도 사람마다 경험과 가치관이 다를 수 있습니다.</p>
    `,

    en: `
      <p class="modal-eyebrow">ABOUT MBTI</p>
      <h2>What is MBTI?</h2>
      <p>MBTI is a personality type tool used to understand preferences in how people take in information, make judgments and approach life.</p>
      <p>Four preference dimensions combine to form 16 types.</p>
      <h3>E / I — Energy Direction</h3>
      <p>E and I describe preferences related to energy and interaction with the outside world.</p>
      <h3>S / N — Information</h3>
      <p>S and N describe preferences in how information is noticed and interpreted.</p>
      <h3>T / F — Decision Criteria</h3>
      <p>T and F describe preferences in the criteria people consider when making decisions.</p>
      <h3>J / P — Lifestyle</h3>
      <p>J and P describe preferences in how people organize and respond to their external environment.</p>
      <h3>Using MBTI in relationships</h3>
      <p>MBTI is not a fixed rule that completely describes a person. People of the same type can have different experiences and values.</p>
    `,

    ja: `
      <p class="modal-eyebrow">ABOUT MBTI</p>
      <h2>MBTIとは？</h2>
      <p>MBTIは情報の受け取り方、判断、生活の仕方に表れる好みを理解するための性格タイプツールです。</p>
      <p>4つの指標の組み合わせから16タイプが構成されます。</p>
      <h3>E / I — エネルギーの方向</h3>
      <p>EとIはエネルギーの使い方や外界との関わり方の好みを見ます。</p>
      <h3>S / N — 情報の受け取り方</h3>
      <p>SとNは情報を受け取り捉える方法の好みを見ます。</p>
      <h3>T / F — 判断基準</h3>
      <p>TとFは意思決定で重視する基準や視点を見ます。</p>
      <h3>J / P — 生活スタイル</h3>
      <p>JとPは外部環境への対応や生活の組み立て方の好みを見ます。</p>
      <h3>関係でMBTIを使うとき</h3>
      <p>MBTIは人を完全に説明する固定的なルールではありません。同じタイプでも経験や価値観は異なります。</p>
    `

  };

  return content[currentLanguage] ||
    content.en;

}


function getNoticeContent() {

  const content = {

    ko: `
      <p class="modal-eyebrow">A NOTE ABOUT COMPATIBILITY</p>
      <h2>MBTI 궁합에서<br>알아둘 점</h2>
      <h3>차이가 반드시 나쁜 것은 아닙니다.</h3>
      <p>서로 다른 성향은 관계에서 불편함을 만들 수도 있지만, 서로에게 없는 관점이나 강점을 보완하는 계기가 될 수도 있습니다.</p>
      <h3>같다고 반드시 잘 맞는 것도 아닙니다.</h3>
      <p>비슷한 성향은 서로를 이해하기 쉽게 만들 수 있지만 특정 상황에서는 비슷한 한계를 경험할 수도 있습니다.</p>
      <h3>점수보다 중요한 것은 이해와 조율입니다.</h3>
      <p>MBTI MATCH의 점수는 관계의 성공 여부를 판단하는 기준이 아닙니다.</p>
      <h3>개인차가 존재합니다.</h3>
      <p>같은 MBTI 유형이라도 성장 환경과 경험, 가치관과 관계 방식은 다를 수 있습니다.</p>
    `,

    en: `
      <p class="modal-eyebrow">A NOTE ABOUT COMPATIBILITY</p>
      <h2>Things to know about<br>MBTI compatibility</h2>
      <h3>Differences are not necessarily bad.</h3>
      <p>Different preferences can create friction, but they can also introduce perspectives and strengths that complement each other.</p>
      <h3>Being similar does not guarantee compatibility.</h3>
      <p>Similar preferences can make understanding easier, but people may also share similar limitations in certain situations.</p>
      <h3>Understanding matters more than the score.</h3>
      <p>The MBTI MATCH score is not a measure of relationship success.</p>
      <h3>Individual differences exist.</h3>
      <p>Even people with the same MBTI type can have different experiences, values and relationship styles.</p>
    `,

    ja: `
      <p class="modal-eyebrow">A NOTE ABOUT COMPATIBILITY</p>
      <h2>MBTI相性で<br>知っておきたいこと</h2>
      <h3>違いが必ず悪いわけではありません。</h3>
      <p>異なる性向は不便さを生むこともありますが、お互いにない視点や強みを補うきっかけにもなります。</p>
      <h3>同じだから必ず合うわけでもありません。</h3>
      <p>似た性向は理解しやすくしますが、特定の状況では似た弱点を経験することもあります。</p>
      <h3>スコアより理解と調整が大切です。</h3>
      <p>MBTI MATCHのスコアは関係の成功を判断する基準ではありません。</p>
      <h3>個人差があります。</h3>
      <p>同じタイプでも経験、価値観、関係の築き方は異なる場合があります。</p>
    `

  };

  return content[currentLanguage] ||
    content.en;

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


  const headings = {

    ko: "16가지 MBTI 유형",
    en: "16 MBTI Personality Types",
    ja: "16のMBTIタイプ",
    "zh-CN": "16种MBTI类型",
    "zh-TW": "16種MBTI類型",
    es: "16 tipos de MBTI",
    fr: "16 types MBTI",
    de: "16 MBTI-Typen",
    "pt-BR": "16 tipos de MBTI",
    hi: "16 MBTI प्रकार",
    id: "16 Tipe MBTI",
    vi: "16 loại MBTI",
    tr: "16 MBTI Tipi",
    it: "16 tipi MBTI",
    ru: "16 типов MBTI",
    nl: "16 MBTI-types",
    pl: "16 typów MBTI",
    ar: "الأنواع الـ16 من MBTI"

  };


  const descriptions = {

    ko: "각 MBTI 유형에서 참고할 수 있는 주요 성향을 간단하게 정리한 것입니다.",
    en: "A brief overview of characteristics that may be associated with each MBTI type.",
    ja: "各MBTIタイプで参考にできる主な傾向を簡単にまとめています。",
    "zh-CN": "简要整理各MBTI类型中可以参考的主要倾向。",
    "zh-TW": "簡要整理各MBTI類型中可以參考的主要傾向。",
    es: "Un breve resumen de características asociadas a cada tipo MBTI.",
    fr: "Un bref aperçu des caractéristiques associées à chaque type MBTI.",
    de: "Eine kurze Übersicht über mögliche Merkmale jedes MBTI-Typs.",
    "pt-BR": "Uma breve visão das características associadas a cada tipo MBTI.",
    hi: "प्रत्येक MBTI प्रकार से जुड़ी प्रमुख विशेषताओं का संक्षिप्त परिचय।",
    id: "Ringkasan singkat karakteristik yang dapat dikaitkan dengan setiap tipe MBTI.",
    vi: "Tổng quan ngắn về những đặc điểm có thể liên quan đến từng loại MBTI.",
    tr: "Her MBTI tipiyle ilişkilendirilebilecek özelliklerin kısa özeti.",
    it: "Una breve panoramica delle caratteristiche associate a ciascun tipo MBTI.",
    ru: "Краткий обзор характеристик, связанных с каждым типом MBTI.",
    nl: "Een kort overzicht van kenmerken die bij elk MBTI-type kunnen horen.",
    pl: "Krótki przegląd cech związanych z każdym typem MBTI.",
    ar: "نظرة مختصرة على السمات المرتبطة بكل نوع من أنواع MBTI."

  };


  return `
    <p class="modal-eyebrow">16 PERSONALITY TYPES</p>

    <h2>
      ${headings[currentLanguage] || headings.en}
    </h2>

    <p>
      ${descriptions[currentLanguage] || descriptions.en}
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

  const content = {

    ko: `
      <p class="modal-eyebrow">PRIVACY POLICY</p>
      <h2>개인정보처리방침</h2>
      <h3>1. 개인정보 수집</h3>
      <p>MBTI MATCH는 서비스 이용 과정에서 불필요한 개인정보를 직접 수집하지 않는 것을 원칙으로 합니다.</p>
      <h3>2. 개인정보 이용 목적</h3>
      <p>서비스 기능을 제공하고 궁합 결과를 표시하기 위한 목적으로만 사용합니다.</p>
      <h3>3. 쿠키 및 광고 서비스</h3>
      <p>서비스 운영 과정에서 Google AdSense 등 광고 서비스를 이용할 수 있습니다. 광고 서비스 제공 과정에서 쿠키가 사용될 수 있습니다.</p>
      <h3>4. 제3자 제공</h3>
      <p>법령에 따른 경우를 제외하고 이용자의 개인정보를 임의로 제3자에게 판매하거나 제공하지 않습니다.</p>
    `,

    en: `
      <p class="modal-eyebrow">PRIVACY POLICY</p>
      <h2>Privacy Policy</h2>
      <h3>1. Personal Information</h3>
      <p>MBTI MATCH aims not to directly collect unnecessary personal information during normal use.</p>
      <h3>2. Use of Information</h3>
      <p>Information selected during the test is used to provide the service and display compatibility results.</p>
      <h3>3. Cookies and Advertising</h3>
      <p>The service may use advertising services such as Google AdSense. Cookies may be used as part of advertising services.</p>
      <h3>4. Third-Party Sharing</h3>
      <p>Personal information is not sold or provided to third parties except where required by law.</p>
    `,

    ja: `
      <p class="modal-eyebrow">PRIVACY POLICY</p>
      <h2>プライバシーポリシー</h2>
      <h3>1. 個人情報の収集</h3>
      <p>MBTI MATCHはサービス利用中に不要な個人情報を直接収集しないことを原則とします。</p>
      <h3>2. 情報の利用</h3>
      <p>選択された情報はサービス提供と相性結果の表示のために使用されます。</p>
      <h3>3. Cookieと広告</h3>
      <p>Google AdSenseなどの広告サービスを利用する場合があります。広告サービスの過程でCookieが使用される場合があります。</p>
      <h3>4. 第三者提供</h3>
      <p>法令に基づく場合を除き、個人情報を第三者へ販売または提供しません。</p>
    `

  };

  return content[currentLanguage] ||
    content.en;

}


function getTermsContent() {

  const content = {

    ko: `
      <p class="modal-eyebrow">TERMS OF USE</p>
      <h2>이용약관</h2>
      <h3>1. 서비스 목적</h3>
      <p>MBTI MATCH는 두 사람의 MBTI 성향을 바탕으로 관계에서 나타날 수 있는 특징을 살펴볼 수 있도록 참고용 콘텐츠와 궁합 계산 기능을 제공합니다.</p>
      <h3>2. 서비스 이용</h3>
      <p>이용자는 본 서비스를 개인적인 참고 및 정보 확인의 목적으로 이용할 수 있습니다.</p>
      <h3>3. 궁합 점수에 관한 안내</h3>
      <p>궁합 점수는 서비스 자체 기준에 따라 계산되는 참고용 지표이며 실제 관계의 성공 여부를 보장하거나 예측하지 않습니다.</p>
      <h3>4. 콘텐츠 저작권</h3>
      <p>사이트의 디자인, 문구, 서비스 구성 및 자체 제작 콘텐츠는 별도의 표시가 없는 한 MBTI MATCH에 권리가 있습니다.</p>
      <h3>5. 서비스 변경 및 중단</h3>
      <p>서비스 운영상 필요한 경우 일부 기능이나 콘텐츠가 변경되거나 중단될 수 있습니다.</p>
    `,

    en: `
      <p class="modal-eyebrow">TERMS OF USE</p>
      <h2>Terms of Use</h2>
      <h3>1. Service Purpose</h3>
      <p>MBTI MATCH provides reference content and a compatibility calculator based on the MBTI preferences of two people.</p>
      <h3>2. Use of the Service</h3>
      <p>The service may be used for personal reference and informational purposes.</p>
      <h3>3. Compatibility Scores</h3>
      <p>Scores are reference indicators calculated according to the service's own criteria and do not guarantee or predict relationship outcomes.</p>
      <h3>4. Copyright</h3>
      <p>The site's design, wording, service structure and original content belong to MBTI MATCH unless otherwise stated.</p>
      <h3>5. Changes to the Service</h3>
      <p>Features or content may be changed or discontinued when necessary for service operation.</p>
    `,

    ja: `
      <p class="modal-eyebrow">TERMS OF USE</p>
      <h2>利用規約</h2>
      <h3>1. サービス目的</h3>
      <p>MBTI MATCHは二人のMBTI傾向をもとに関係の特徴を確認できる参考コンテンツと相性計算機能を提供します。</p>
      <h3>2. サービス利用</h3>
      <p>個人的な参考や情報確認の目的で利用できます。</p>
      <h3>3. 相性スコア</h3>
      <p>スコアはサービス独自の基準による参考指標であり、関係の結果を保証または予測するものではありません。</p>
      <h3>4. 著作権</h3>
      <p>サイトのデザイン、文章、サービス構成、オリジナルコンテンツは別途記載がない限りMBTI MATCHに帰属します。</p>
      <h3>5. サービス変更</h3>
      <p>サービス運営上必要な場合、機能やコンテンツが変更または停止される場合があります。</p>
    `

  };

  return content[currentLanguage] ||
    content.en;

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

  contentModal.classList.remove(
    "hidden"
  );

  document.body.style.overflow =
    "hidden";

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
