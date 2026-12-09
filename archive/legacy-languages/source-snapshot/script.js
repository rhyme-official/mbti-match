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
    relationshipEmotionTitle: "differences in emotional expression",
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
    preferencesEyebrow: "首选指标",
    preferencesTitle: "MBTI 4 偏好差异",
    preferencesDescription: "每个偏好并不是确定一个人的标准，而是一种审视关系中可能出现的不同倾向的视角。",
    preferenceEIName: "外向 ↔ 内向",
    preferenceEIDescription: "喜欢外向的人可能倾向于通过谈话来组织自己的思想并获得能量，而喜欢内向的人可能倾向于在说话前花时间独处思考。差异可能会出现在你们在一起交谈的时间以及你们各自留出时间休息的方式上。",
    preferenceSNName: "感觉 ↔ 直觉",
    preferenceSNDescription: "喜欢感觉的人可能倾向于关注具体的事实和当前的经历，而喜欢直觉的人可能倾向于谈论可能性、想法和未来的意义。即使在同一次对话中，我们关注的信息也可能有所不同。",
    preferenceTFName: "思考 ↔ 感觉",
    preferenceTFDescription: "喜欢思考的人在做决定或在冲突情况下可能倾向于优先考虑逻辑和一致的标准。喜欢情绪的人可能会认为对人的影响或人际关系的背景很重要，并且他们认为重要的标准可能有所不同。",
    preferenceJPName: "判断↔感知",
    preferenceJPDescription: "喜欢判断的人可能对计划和时间表感到满意，而喜欢意识的人可能更有可能根据情况保留选择余地。生活方式和日程安排可能会出现不同的偏好。",
    typesEyebrow: "16 MBTI 类型",
    typesTitle: "16 MBTI 类型",
    typesDescription: "扩展类型并查看每种类型的趋势。下面的句子不是完全描述或定义一个人，而是介绍可能出现的偏好趋势。",
    relationshipEyebrow: "关系视角",
    relationshipTitle: "关系中可能出现的 MBTI 差异",
    relationshipDescription: "偏好的差异并不是决定关系的答案，但可以成为询问和理解彼此经历的起点。",
    relationshipConversationTitle: "谈话风格的差异",
    relationshipConversationDescription: "一个人可能能够通过继续对话来组织自己的想法，而另一个人可能更喜欢独自思考然后说话。谈话的节奏或需要一些时间思考可能会有所不同。",
    relationshipEmotionTitle: "情绪表达的差异",
    relationshipEmotionDescription: "通过言语或面部表情表达情绪的方式和频率可能因人而异。不要仅仅因为你表达得越少，你的情绪就越少，你可以找出双方都觉得舒服的表达方式。",
    relationshipRhythmTitle: "生活节奏的差异",
    relationshipRhythmDescription: "您提前计划和管理日程的方式以及您对自发选择的感觉可能会有所不同。您可以找到方法来划分共同决定的内容和单独选择的内容。",
    relationshipDecisionTitle: "决策风格的差异",
    relationshipDecisionDescription: "一个人可能会优先考虑逻辑或一致的标准，而另一个人可能更关心情感及其对关系的影响。也可以将两种观点放在一起并做出决定。",
    relationshipCommonTitle: "来自相似倾向的共同点",
    relationshipCommonDescription: "分享相似的喜好可以帮助你们适应熟悉的谈话风格或生活节奏，让你们更容易理解对方。然而，即使偏好相同，个人的经历和需求也可能不同。",
    relationshipComplementTitle: "不同倾向互补的可能性",
    relationshipComplementDescription: "不同的偏好可以提供不熟悉的观点或新的选择。差异不会自动成为优势，但当你们了解彼此的方法时，就有可能发现互补性。",

    methodDetail1: "我们比较外向或内向、感觉或直觉、思考或感觉、判断或感知的偏好。该分数可作为参考，用于了解您在这四种偏好上的相似或不同程度。",
    methodDetail2: "我们考虑沟通、情感表达、日常节奏和决策方面可能存在的差异。分数并不表明一段关系是成功还是失败。",
    methodDetail3: "相似的偏好可以创造舒适的共同点，而不同的偏好可能提供新的视角或相互补充的机会。",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>匹配分数<br>是如何计算的？</h2>\n      <p>MBTI MATCH分数是根据四个MBTI偏好指标以及关系中的相关倾向制作的参考指标。</p>\n      <h3>01. 性格协调 — 40分</h3>\n      <p>比较E/I、S/N、T/F、J/P，观察基本性格差异。</p>\n      <h3>02. 关系协调 — 30分</h3>\n      <p>观察沟通方式、情感表达、生活节奏和决策方式。</p>\n      <h3>03. 关系默契 — 30分</h3>\n      <p>同时观察共同倾向和不同倾向可能形成的互补性。</p>\n      <p>该分数只是了解两人倾向的参考值，并不是对关系成功与否的预测。</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>什么是 MBTI？</h2>\n      <p>MBTI 是一种性格类型工具，用于了解人们如何接受信息、做出判断和对待生活的偏好。</p>\n      <p>四个偏好维度组合起来形成 16 种类型。</p>\n      <h3>E / I - 能量方向</h3>\n      <p>E 和 I 描述了与能量和与外界互动相关的偏好。</p>\n      <h3>序列号 — 信息</h3>\n      <p>S 和 N 描述了如何关注和解释信息的偏好。</p>\n      <h3>T/F——决策标准</h3>\n      <p>T 和 F 描述了人们在做出决策时考虑的标准中的偏好。</p>\n      <h3>J / P — 生活方式</h3>\n      <p>J 和 P 描述了人们如何组织和响应外部环境的偏好。</p>\n      <h3>在人际关系中运用 MBTI</h3>\n      <p>MBTI并不是一个完整描述一个人的固定规则。同一类型的人可能有不同的经历和价值观。</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>有关 <br> MBTI 兼容性的须知事项</h2>\n      <h3>差异并不一定是坏事。</h3>\n      <p>不同的偏好可能会产生摩擦，但它们也可以引入相互补充的观点和优势。</p>\n      <h3>相似并不能保证兼容性。</h3>\n      <p>相似的偏好可以使理解更容易，但在某些情况下人们也可能有相似的限制。</p>\n      <h3>理解比分数更重要。</h3>\n      <p>MBTI MATCH 分数并不是衡量关系成功与否的标准。</p>\n      <h3>存在个体差异。</h3>\n      <p>即使具有相同 MBTI 类型的人也可能有不同的经历、价值观和关系风格。</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>隐私政策</h2>\n      <h3>1. 个人信息收集</h3>\n      <p>MBTI MATCH 的原则是在服务使用过程中不直接收集不必要的个人信息。</p>\n      <h3>2. 信息使用目的</h3>\n      <p>所选信息仅用于提供服务功能和显示匹配结果。</p>\n      <h3>3. Cookie 与广告服务</h3>\n      <p>服务运营过程中可能会使用 Google AdSense 等广告服务。广告服务可能会使用 Cookie。</p>\n      <h3>4. 向第三方提供信息</h3>\n      <p>除法律法规要求的情况外，我们不会擅自向第三方出售或提供用户的个人信息。</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>使用条款</h2>\n      <h3>一、服务宗旨</h3>\n      <p>MBTI MATCH 提供参考内容和基于两个人的 MBTI 偏好的兼容性计算器。</p>\n      <h3>2. 服务的使用</h3>\n      <p>该服务可用于个人参考和信息目的。</p>\n      <h3>3. 兼容性分数</h3>\n      <p>分数是根据服务自身标准计算的参考指标，并不保证或预测关系结果。</p>\n      <h3>4. 版权</h3>\n      <p>除非另有说明，本网站的设计、措辞、服务结构和原创内容均属于MBTI MATCH。</p>\n      <h3>5. 服务变更</h3>\n      <p>服务运营需要时，功能或内容可能会更改或停止。</p>\n    ",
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
    preferencesEyebrow: "首選指標",
    preferencesTitle: "MBTI 4 偏好差異",
    preferencesDescription: "每個偏好並不是確定一個人的標準，而是一種檢視關係中可能出現的不同傾向的觀點。",
    preferenceEIName: "外向 ↔ 內向",
    preferenceEIDescription: "喜歡外向的人可能傾向於透過談話來組織自己的思想並獲得能量，而喜歡內向的人可能傾向於在說話前花時間獨處思考。差異可能會出現在你們在一起交談的時間以及你們各自留出時間休息的方式上。",
    preferenceSNName: "感覺 ↔ 直覺",
    preferenceSNDescription: "喜歡感覺的人可能傾向於專注於具體的事實和當前的經歷，而喜歡直覺的人可能傾向於談論可能性、想法和未來的意義。即使在同一次對話中，我們關注的訊息也可能有所不同。",
    preferenceTFName: "思考 ↔ 感覺",
    preferenceTFDescription: "喜歡思考的人在做決定或在衝突情況下可能傾向於優先考慮邏輯和一致的標準。喜歡情緒的人可能會認為對人的影響或人際關係的背景很重要，並且他們認為重要的標準可能有所不同。",
    preferenceJPName: "判斷↔感知",
    preferenceJPDescription: "喜歡判斷的人可能會對計劃和時間表感到滿意，而喜歡意識的人可能更有可能根據情況保留選擇餘地。生活方式和日程安排可能會出現不同的偏好。",
    typesEyebrow: "16 MBTI 類型",
    typesTitle: "16 MBTI 類型",
    typesDescription: "擴展類型並查看每種類型的趨勢。下面的句子不是完全描述或定義一個人，而是介紹可能出現的偏好趨勢。",
    relationshipEyebrow: "關係視角",
    relationshipTitle: "關係中可能出現的 MBTI 差異",
    relationshipDescription: "偏好的差異並不是決定關係的答案，但可以成為詢問和理解彼此經驗的起點。",
    relationshipConversationTitle: "談話風格的差異",
    relationshipConversationDescription: "一個人可能能夠透過繼續對話來組織自己的想法，而另一個人可能更喜歡獨自思考然後說話。談話的節奏或需要一些時間思考可能會有所不同。",
    relationshipEmotionTitle: "情緒表達的差異",
    relationshipEmotionDescription: "透過言語或臉部表情表達情緒的方式和頻率可能因人而異。不要因為你表達得越少，你的情緒就越少，你可以找出雙方都覺得舒服的表達方式。",
    relationshipRhythmTitle: "生活節奏的差異",
    relationshipRhythmDescription: "您提前規劃和管理日程的方式以及您對自發性選擇的感覺可能會有所不同。您可以找到方法來劃分共同決定的內容和單獨選擇的內容。",
    relationshipDecisionTitle: "決策風格的差異",
    relationshipDecisionDescription: "一個人可能會優先考慮邏輯或一致的標準，而另一個人可能更關心情感及其對關係的影響。也可以將兩種觀點放在一起並做出決定。",
    relationshipCommonTitle: "來自相似傾向的共同點",
    relationshipCommonDescription: "分享相似的喜好可以幫助你們適應熟悉的談話風格或生活節奏，讓你們更容易理解對方。然而，即使偏好相同，個人的經驗和需求也可能不同。",
    relationshipComplementTitle: "不同傾向互補的可能性",
    relationshipComplementDescription: "不同的偏好可以提供不熟悉的觀點或新的選擇。差異不會自動成為優勢，但當你們了解彼此的方法時，就有可能發現互補性。",

    methodDetail1: "我們比較外向或內向、感覺或直覺、思考或感覺、判斷或感知的偏好。此分數可作為參考，用於了解您在這四種偏好上的相似或不同程度。",
    methodDetail2: "我們考慮溝通、情緒表達、日常節奏和決策方面可能存在的差異。分數並不表示一段關係是成功還是失敗。",
    methodDetail3: "相似的偏好可以創造舒適的共同點，而不同的偏好可能提供新的視角或相互補充的機會。",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>相容性分數如何計算？</h2>\n      <p>MBTI MATCH分數是基於四個MBTI偏好維度和幾個關係相關特徵的參考指標。</p>\n      <h3>01.偏好和諧－40分</h3>\n      <p>我們比較 E/I、S/N、T/F 和 J/P，以探索基本的偏好差異。</p>\n      <h3>02. 關係協調－30分</h3>\n      <p>我們檢視溝通、情緒表達、日常節奏和決策。</p>\n      <h3>03. 關係化學 — 30 分</h3>\n      <p>我們考慮共同的傾向以及透過不同傾向互相補充的可能性。</p>\n      <p>此分數是探索偏好的參考值，而不是關係成功的預測。</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>什麼是 MBTI？</h2>\n      <p>MBTI 是一種性格類型工具，用於了解人們如何接受資訊、做出判斷和對待生活的偏好。</p>\n      <p>四個偏好維度組合起來形成 16 種類型。</p>\n      <h3>E / I - 能量方向</h3>\n      <p>E 和 I 描述了與能量和與外界互動相關的偏好。</p>\n      <h3>序號 — 訊息</h3>\n      <p>S 和 N 描述如何關注和解釋訊息的偏好。</p>\n      <h3>T/F——決策標準</h3>\n      <p>T 和 F 描述了人們在做決策時考慮的標準中的偏好。</p>\n      <h3>J / P — 生活方式</h3>\n      <p>J 和 P 描述了人們如何組織和回應外部環境的偏好。</p>\n      <h3>在人際關係中運用 MBTI</h3>\n      <p>MBTI並不是一個完整描述一個人的固定規則。同一類型的人可能有不同的經驗和價值觀。</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>有關 <br> MBTI 相容性的須知事項</h2>\n      <h3>差異不一定是壞事。</h3>\n      <p>不同的偏好可能會產生摩擦，但它們也可以引入相互補充的觀點和優勢。</p>\n      <h3>相似並不能保證相容性。</h3>\n      <p>相似的偏好可以使理解更容易，但在某些情況下人們也可能有相似的限制。</p>\n      <h3>理解比分數更重要。</h3>\n      <p>MBTI MATCH 分數並不是衡量關係成功與否的標準。</p>\n      <h3>存在個體差異。</h3>\n      <p>即使具有相同 MBTI 類型的人也可能有不同的經驗、價值觀和關係風格。</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>隱私權政策</h2>\n      <h3>1. 個人資料蒐集</h3>\n      <p>MBTI MATCH 的原則是在使用服務的過程中，不直接蒐集不必要的個人資料。</p>\n      <h3>2. 個人資料使用目的</h3>\n      <p>所選資訊僅用於提供服務功能及顯示配對結果。</p>\n      <h3>3. Cookie 與廣告服務</h3>\n      <p>服務營運過程中可能使用 Google AdSense 等廣告服務，廣告服務也可能使用 Cookie。</p>\n      <h3>4. 提供資料予第三方</h3>\n      <p>除法律規定的情況外，不會擅自向第三方出售或提供使用者的個人資料。</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>使用條款</h2>\n      <h3>一、服務宗旨</h3>\n      <p>MBTI MATCH 提供參考內容和基於兩個人的 MBTI 偏好的兼容性計算器。</p>\n      <h3>2. 服務的使用</h3>\n      <p>該服務可用於個人參考和資訊目的。</p>\n      <h3>3. 相容性分數</h3>\n      <p>分數是根據服務自身標準計算的參考指標，並不保證或預測關係結果。</p>\n      <h3>4. 版權</h3>\n      <p>除非另有說明，本網站的設計、措詞、服務架構及原創內容均屬於MBTI MATCH。</p>\n      <h3>5. 服務變更</h3>\n      <p>服務運作需要時，功能或內容可能會變更或停止。</p>\n    ",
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
    myMbti: "Mi MBTI",
    partnerMbti: "MBTI de mi pareja",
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
    preferencesEyebrow: "indicador preferido",
    preferencesTitle: "Diferencias de preferencias de MBTI 4",
    preferencesDescription: "Cada preferencia no es un estándar para determinar a una persona, sino más bien una perspectiva que examina tendencias que pueden aparecer de manera diferente en una relación.",
    preferenceEIName: "Extroversión ↔ Introversión",
    preferenceEIDescription: "Las personas que prefieren la extroversión pueden tender a organizar sus pensamientos y ganar energía hablando, mientras que las personas que prefieren la introversión pueden tender a pasar tiempo a solas para pensar antes de hablar. Pueden aparecer diferencias en la cantidad de tiempo que pasan hablando juntos y en cómo cada uno reserva tiempo para tomar descansos.",
    preferenceSNName: "Sensación ↔ Intuición",
    preferenceSNDescription: "Las personas que prefieren las sensaciones pueden tender a centrarse en hechos concretos y experiencias actuales, mientras que las personas que prefieren la intuición pueden tender a hablar de posibilidades, ideas y significados futuros. Incluso en la misma conversación, la información a la que prestamos atención puede diferir.",
    preferenceTFName: "Pensamiento ↔ Sentimiento",
    preferenceTFDescription: "Las personas que prefieren pensar pueden tender a priorizar la lógica y los estándares consistentes al tomar decisiones o en situaciones de conflicto. Las personas que prefieren las emociones pueden considerar importante el impacto en las personas o en el contexto de las relaciones, y los estándares para lo que consideran importante pueden diferir.",
    preferenceJPName: "Juicio ↔ Percepción",
    preferenceJPDescription: "Las personas que prefieren el juicio pueden sentirse cómodas con los planes y horarios, mientras que las personas que prefieren la conciencia pueden tener más probabilidades de mantener abiertas sus opciones dependiendo de la situación. Pueden surgir diferentes preferencias en el estilo de vida y la programación.",
    typesEyebrow: "16 tipos de MBTI",
    typesTitle: "16 tipos de MBTI",
    typesDescription: "Amplíe los tipos y observe las tendencias de cada tipo. En lugar de describir o definir completamente a un individuo, las oraciones siguientes introducen tendencias en las preferencias que pueden surgir.",
    relationshipEyebrow: "perspectiva de la relación",
    relationshipTitle: "Diferencias de MBTI que pueden aparecer en las relaciones",
    relationshipDescription: "Las diferencias en preferencias no son la respuesta que determina una relación, pero pueden ser un punto de partida para preguntar y comprender las experiencias de cada uno.",
    relationshipConversationTitle: "Diferencias en el estilo de conversación.",
    relationshipConversationDescription: "Una persona puede ser capaz de organizar sus pensamientos continuando la conversación, mientras que la otra persona puede preferir pensar sola y luego hablar. El ritmo de la conversación o la necesidad de unos momentos para pensar pueden variar.",
    relationshipEmotionTitle: "diferencias en la expresión emocional",
    relationshipEmotionDescription: "La forma y frecuencia con la que se expresan las emociones a través de palabras o expresiones faciales puede variar de persona a persona. En lugar de asumir que sólo porque expresas menos tienes menos emociones, puedes descubrir con qué forma de expresión se sienten cómodos ambos.",
    relationshipRhythmTitle: "Diferencias en el ritmo de vida",
    relationshipRhythmDescription: "Puede haber diferencias en la forma en que planifica con anticipación y administra su agenda, y en qué tan cómodo se siente con las decisiones espontáneas. Puede encontrar formas de dividir lo que decidirán juntos y lo que elegirán individualmente.",
    relationshipDecisionTitle: "Diferencias en el estilo de toma de decisiones.",
    relationshipDecisionDescription: "Una persona puede priorizar la lógica o los estándares consistentes, mientras que la otra puede estar más preocupada por las emociones y el impacto en la relación. También es posible juntar ambas perspectivas y tomar una decisión.",
    relationshipCommonTitle: "Puntos en común que provienen de tendencias similares",
    relationshipCommonDescription: "Compartir preferencias similares puede ayudarlos a sentirse cómodos con un estilo de conversación o ritmo de vida familiar, lo que les facilitará entenderse. Sin embargo, incluso si las preferencias son las mismas, las experiencias y necesidades individuales pueden diferir.",
    relationshipComplementTitle: "Posibilidad de complementación desde diferentes tendencias.",
    relationshipComplementDescription: "Diferentes preferencias pueden brindar perspectivas desconocidas o nuevas opciones. Las diferencias no se convierten automáticamente en ventajas, pero a medida que van conociendo los métodos de cada uno, existe la posibilidad de que descubran complementariedades.",

    methodDetail1: "Comparamos preferencias por extraversión o introversión, sensación o intuición, pensamiento o sentimiento, y juicio o percepción. Esta puntuación es una referencia para ver qué tan similar o diferente es usted en estas cuatro preferencias.",
    methodDetail2: "Consideramos posibles diferencias en comunicación, expresión emocional, ritmos diarios y toma de decisiones. La puntuación no indica si una relación tendrá éxito o fracasará.",
    methodDetail3: "Preferencias similares pueden crear un terreno común cómodo, mientras que preferencias diferentes pueden ofrecer nuevas perspectivas u oportunidades para complementarse entre sí.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>¿Cómo se calcula la puntuación <br> de compatibilidad?</h2>\n      <p>La puntuación MBTI MATCH es un indicador de referencia basado en cuatro dimensiones de preferencia MBTI y varias características relacionadas con las relaciones.</p>\n      <h3>01. Armonía de preferencia - 40 puntos</h3>\n      <p>Comparamos E/I, S/N, T/F y J/P para explorar diferencias de preferencias básicas.</p>\n      <h3>02. Coordinación de relaciones - 30 puntos</h3>\n      <p>Examinamos la comunicación, la expresión emocional, el ritmo diario y la toma de decisiones.</p>\n      <h3>03. Química de las relaciones - 30 puntos</h3>\n      <p>Consideramos tendencias compartidas y la posibilidad de complementarnos a través de diferentes tendencias.</p>\n      <p>La puntuación es un valor de referencia para explorar preferencias, no una predicción del éxito de la relación.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>¿Qué es MBTI?</h2>\n      <p>MBTI es una herramienta de tipo de personalidad que se utiliza para comprender las preferencias sobre cómo las personas asimilan información, emiten juicios y abordan la vida.</p>\n      <p>Cuatro dimensiones de preferencia se combinan para formar 16 tipos.</p>\n      <h3>E / I — Dirección de energía</h3>\n      <p>E y yo describimos preferencias relacionadas con la energía y la interacción con el mundo exterior.</p>\n      <h3>S/N — Información</h3>\n      <p>S y N describen preferencias sobre cómo se percibe e interpreta la información.</p>\n      <h3>V/F — Criterios de decisión</h3>\n      <p>T y F describen preferencias en los criterios que las personas consideran al tomar decisiones.</p>\n      <h3>J/P — Estilo de vida</h3>\n      <p>J y P describen preferencias sobre cómo las personas se organizan y responden a su entorno externo.</p>\n      <h3>Usando MBTI en las relaciones</h3>\n      <p>MBTI no es una regla fija que describa completamente a una persona. Personas del mismo tipo pueden tener diferentes experiencias y valores.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Cosas que debe saber sobre la compatibilidad <br> MBTI</h2>\n      <h3>Las diferencias no son necesariamente malas.</h3>\n      <p>Las diferentes preferencias pueden crear fricciones, pero también pueden introducir perspectivas y fortalezas que se complementan entre sí.</p>\n      <h3>Ser similar no garantiza compatibilidad.</h3>\n      <p>Preferencias similares pueden facilitar la comprensión, pero las personas también pueden compartir limitaciones similares en determinadas situaciones.</p>\n      <h3>La comprensión importa más que la puntuación.</h3>\n      <p>La puntuación MBTI MATCH no es una medida del éxito de una relación.</p>\n      <h3>Existen diferencias individuales.</h3>\n      <p>Incluso las personas con el mismo tipo de MBTI pueden tener diferentes experiencias, valores y estilos de relación.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Política de privacidad</h2>\n      <h3>1. Recopilación de información personal</h3>\n      <p>MBTI MATCH procura no recopilar directamente información personal innecesaria durante el uso del servicio.</p>\n      <h3>2. Uso de la información</h3>\n      <p>La información seleccionada se utiliza únicamente para prestar el servicio y mostrar los resultados de compatibilidad.</p>\n      <h3>3. Cookies y publicidad</h3>\n      <p>El servicio puede utilizar plataformas publicitarias como Google AdSense. Estas plataformas pueden usar cookies.</p>\n      <h3>4. Comunicación a terceros</h3>\n      <p>No vendemos ni facilitamos información personal a terceros, salvo cuando lo exija la ley.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Términos de uso</h2>\n      <h3>1. Propósito del Servicio</h3>\n      <p>MBTI MATCH proporciona contenido de referencia y una calculadora de compatibilidad basada en las preferencias MBTI de dos personas.</p>\n      <h3>2. Uso del Servicio</h3>\n      <p>El servicio puede utilizarse con fines informativos y de referencia personal.</p>\n      <h3>3. Puntuaciones de compatibilidad</h3>\n      <p>Las puntuaciones son indicadores de referencia calculados según criterios propios del servicio y no garantizan ni predicen los resultados de las relaciones.</p>\n      <h3>4. Derechos de autor</h3>\n      <p>El diseño, la redacción, la estructura del servicio y el contenido original del sitio pertenecen a MBTI MATCH a menos que se indique lo contrario.</p>\n      <h3>5. Cambios en el Servicio</h3>\n      <p>Las características o el contenido pueden cambiarse o suspenderse cuando sea necesario para la operación del servicio.</p>\n    ",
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
    myMbti: "Mon MBTI",
    partnerMbti: "MBTI de mon partenaire",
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
    preferencesEyebrow: "indicateur préféré",
    preferencesTitle: "Différences de préférences MBTI 4",
    preferencesDescription: "Chaque préférence n’est pas une norme pour déterminer une personne, mais plutôt une perspective qui examine les tendances qui peuvent apparaître différemment dans une relation.",
    preferenceEIName: "Extraversion ↔ Introversion",
    preferenceEIDescription: "Les personnes qui préfèrent l'extraversion peuvent avoir tendance à organiser leurs pensées et à gagner de l'énergie en parlant, tandis que les personnes qui préfèrent l'introversion peuvent avoir tendance à passer du temps seules pour réfléchir avant de parler. Des différences peuvent apparaître dans le temps que vous passez à discuter ensemble et dans la manière dont vous réservez du temps pour prendre des pauses.",
    preferenceSNName: "Sensation ↔ Intuition",
    preferenceSNDescription: "Les personnes qui préfèrent la sensation peuvent avoir tendance à se concentrer sur des faits concrets et des expériences actuelles, tandis que celles qui préfèrent l'intuition peuvent avoir tendance à parler de possibilités, d'idées et de significations futures. Même au cours d’une même conversation, les informations auxquelles nous prêtons attention peuvent différer.",
    preferenceTFName: "Penser ↔ Sentiment",
    preferenceTFDescription: "Les personnes qui préfèrent penser peuvent avoir tendance à donner la priorité à la logique et à des normes cohérentes lorsqu’elles prennent des décisions ou dans des situations de conflit. Les personnes qui préfèrent les émotions peuvent considérer l’impact sur les autres ou le contexte des relations comme important, et les normes concernant ce qu’elles considèrent comme important peuvent différer.",
    preferenceJPName: "Jugement ↔ Perception",
    preferenceJPDescription: "Les personnes qui préfèrent le jugement peuvent être à l’aise avec les plans et les calendriers, tandis que celles qui préfèrent être conscientes peuvent être plus susceptibles de garder leurs options ouvertes en fonction de la situation. Différentes préférences peuvent surgir en matière de style de vie et d’horaire.",
    typesEyebrow: "16 types de MBTI",
    typesTitle: "16 types de MBTI",
    typesDescription: "Développez les types et examinez les tendances de chaque type. Plutôt que de décrire ou de définir entièrement un individu, les phrases ci-dessous introduisent les tendances des préférences qui peuvent émerger.",
    relationshipEyebrow: "perspective relationnelle",
    relationshipTitle: "Différences MBTI pouvant apparaître dans les relations",
    relationshipDescription: "Les différences de préférences ne sont pas la réponse qui détermine une relation, mais peuvent être un point de départ pour interroger et comprendre les expériences de chacun.",
    relationshipConversationTitle: "Différences de style de conversation",
    relationshipConversationDescription: "Une personne peut être capable d’organiser ses pensées en poursuivant la conversation, tandis que l’autre peut préférer réfléchir seule puis parler. Le rythme de la conversation ou le besoin de quelques instants de réflexion peuvent varier.",
    relationshipEmotionTitle: "différences dans l'expression émotionnelle",
    relationshipEmotionDescription: "La manière et la fréquence avec lesquelles les émotions sont exprimées par des mots ou des expressions faciales peuvent varier d'une personne à l'autre. Plutôt que de supposer que simplement parce que vous exprimez moins, vous ressentez moins d'émotions, vous pouvez découvrir avec quel mode d'expression vous vous sentez tous les deux à l'aise.",
    relationshipRhythmTitle: "Différences de rythme de vie",
    relationshipRhythmDescription: "Il peut y avoir des différences dans la façon dont vous planifiez et gérez votre emploi du temps, et dans votre degré de confort face aux choix spontanés. Vous pouvez trouver des moyens de répartir ce qu’il faut décider ensemble et ce qu’il faut choisir individuellement.",
    relationshipDecisionTitle: "Différences dans le style de prise de décision",
    relationshipDecisionDescription: "Une personne peut donner la priorité à la logique ou à des normes cohérentes, tandis que l’autre peut être plus préoccupée par les émotions et leur impact sur la relation. Il est également possible de mettre les deux points de vue ensemble et de prendre une décision.",
    relationshipCommonTitle: "Points communs issus de tendances similaires",
    relationshipCommonDescription: "Partager des préférences similaires peut vous aider à vous sentir à l’aise avec un style de conversation ou un rythme de vie familier, ce qui vous permettra de vous comprendre plus facilement. Cependant, même si les préférences sont les mêmes, les expériences et les besoins individuels peuvent différer.",
    relationshipComplementTitle: "Possibilité de complémentarité avec différentes tendances",
    relationshipComplementDescription: "Différentes préférences peuvent offrir des perspectives inconnues ou de nouvelles options. Les différences ne deviennent pas automatiquement des avantages, mais à mesure que vous apprenez à connaître les méthodes de chacun, il est possible que vous découvriez des complémentarités.",

    methodDetail1: "Nous comparons les préférences en matière d'extraversion ou d'introversion, de détection ou d'intuition, de pensée ou de sentiment, et de jugement ou de perception. Ce score est une référence pour voir à quel point vous êtes similaire ou différent entre ces quatre préférences.",
    methodDetail2: "Nous considérons les différences possibles dans la communication, l'expression émotionnelle, les rythmes quotidiens et la prise de décision. Le score n’indique pas si une relation réussira ou échouera.",
    methodDetail3: "Des préférences similaires peuvent créer un terrain d’entente confortable, tandis que des préférences différentes peuvent offrir de nouvelles perspectives ou opportunités de se compléter.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Comment est calculé le score de compatibilité <br> ?</h2>\n      <p>Le score MBTI MATCH est un indicateur de référence basé sur quatre dimensions de préférence MBTI et plusieurs caractéristiques liées aux relations.</p>\n      <h3>01. Préférence Harmonie — 40 pts</h3>\n      <p>Nous comparons E/I, S/N, T/F et J/P pour explorer les différences de préférences fondamentales.</p>\n      <h3>02. Coordination relationnelle — 30 pts</h3>\n      <p>Nous examinons la communication, l'expression émotionnelle, le rythme quotidien et la prise de décision.</p>\n      <h3>03. Chimie relationnelle — 30 pts</h3>\n      <p>Nous considérons les tendances partagées et la possibilité de se compléter à travers des tendances différentes.</p>\n      <p>Le score est une valeur de référence pour explorer les préférences, et non une prédiction du succès d’une relation.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>Qu’est-ce que le<br>MBTI ?</h2>\n      <p>Le MBTI est un outil de type de personnalité utilisé pour comprendre les préférences dans la façon dont les gens acceptent les informations, portent des jugements et abordent la vie.</p>\n      <p>Quatre dimensions de préférence se combinent pour former 16 types.</p>\n      <h3>E/I — Direction de l’énergie</h3>\n      <p>E et moi décrivons les préférences liées à l’énergie et à l’interaction avec le monde extérieur.</p>\n      <h3>S/N — Informations</h3>\n      <p>S et N décrivent les préférences dans la manière dont les informations sont remarquées et interprétées.</p>\n      <h3>V/F — Critères de décision</h3>\n      <p>T et F décrivent les préférences dans les critères pris en compte par les gens lorsqu'ils prennent des décisions.</p>\n      <h3>J/P — Style de vie</h3>\n      <p>J et P décrivent les préférences dans la manière dont les gens s'organisent et réagissent à leur environnement externe.</p>\n      <h3>Utiliser le MBTI dans les relations</h3>\n      <p>Le MBTI n’est pas une règle fixe qui décrit complètement une personne. Les personnes du même type peuvent avoir des expériences et des valeurs différentes.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Ce qu'il faut savoir sur la compatibilité <br> MBTI</h2>\n      <h3>Les différences ne sont pas nécessairement mauvaises.</h3>\n      <p>Des préférences différentes peuvent créer des frictions, mais elles peuvent également introduire des perspectives et des atouts qui se complètent.</p>\n      <h3>Être similaire ne garantit pas la compatibilité.</h3>\n      <p>Des préférences similaires peuvent faciliter la compréhension, mais les gens peuvent également partager des limitations similaires dans certaines situations.</p>\n      <h3>La compréhension compte plus que le score.</h3>\n      <p>Le score MBTI MATCH n’est pas une mesure du succès relationnel.</p>\n      <h3>Des différences individuelles existent.</h3>\n      <p>Même les personnes ayant le même type de MBTI peuvent avoir des expériences, des valeurs et des styles relationnels différents.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Politique de confidentialité</h2>\n      <h3>1. Collecte des données personnelles</h3>\n      <p>MBTI MATCH s'engage à ne pas collecter directement de données personnelles inutiles lors de l'utilisation normale du service.</p>\n      <h3>2. Utilisation des données</h3>\n      <p>Les informations sélectionnées servent uniquement à fournir le service et à afficher les résultats de compatibilité.</p>\n      <h3>3. Cookies et publicité</h3>\n      <p>Le service peut faire appel à des régies publicitaires telles que Google AdSense. Des cookies peuvent être utilisés dans ce cadre.</p>\n      <h3>4. Communication à des tiers</h3>\n      <p>Les données personnelles ne sont ni vendues ni communiquées à des tiers, sauf obligation légale.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Conditions d'utilisation</h2>\n      <h3>1. Objectif du service</h3>\n      <p>MBTI MATCH fournit un contenu de référence et un calculateur de compatibilité basé sur les préférences MBTI de deux personnes.</p>\n      <h3>2. Utilisation du Service</h3>\n      <p>Le service peut être utilisé à des fins de référence personnelle et d’information.</p>\n      <h3>3. Scores de compatibilité</h3>\n      <p>Les scores sont des indicateurs de référence calculés selon les critères propres au service et ne garantissent ni ne prédisent l'issue de la relation.</p>\n      <h3>4. Droits d'auteur</h3>\n      <p>La conception, la rédaction, la structure du service et le contenu original du site appartiennent à MBTI MATCH, sauf indication contraire.</p>\n      <h3>5. Modifications apportées au Service</h3>\n      <p>Les fonctionnalités ou le contenu peuvent être modifiés ou interrompus lorsque cela est nécessaire au fonctionnement du service.</p>\n    ",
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
    myMbti: "Mein MBTI",
    partnerMbti: "MBTI der anderen Person",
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
    preferencesEyebrow: "bevorzugter Indikator",
    preferencesTitle: "MBTI 4-Präferenzunterschiede",
    preferencesDescription: "Jede Präferenz ist kein Maßstab zur Bestimmung einer Person, sondern vielmehr eine Perspektive, die Tendenzen untersucht, die in einer Beziehung unterschiedlich auftreten können.",
    preferenceEIName: "Extroversion ↔ Introversion",
    preferenceEIDescription: "Menschen, die Extroversion bevorzugen, neigen möglicherweise dazu, ihre Gedanken zu ordnen und durch Reden Energie zu gewinnen, während Menschen, die Introvertiertheit bevorzugen, dazu neigen, Zeit allein zum Nachdenken zu verbringen, bevor sie sprechen. Es kann Unterschiede darin geben, wie viel Zeit Sie miteinander verbringen und wie Sie sich jeweils Zeit für Pausen nehmen.",
    preferenceSNName: "Sinneswahrnehmung ↔ Intuition",
    preferenceSNDescription: "Menschen, die das Gefühl bevorzugen, neigen dazu, sich auf konkrete Fakten und aktuelle Erfahrungen zu konzentrieren, während Menschen, die die Intuition bevorzugen, dazu neigen, über Möglichkeiten, Ideen und zukünftige Bedeutung zu sprechen. Selbst im selben Gespräch können die Informationen, auf die wir achten, unterschiedlich sein.",
    preferenceTFName: "Denken ↔ Fühlen",
    preferenceTFDescription: "Menschen, die lieber denken, neigen möglicherweise dazu, bei Entscheidungen oder in Konfliktsituationen Logik und konsistente Standards zu priorisieren. Menschen, die Emotionen bevorzugen, halten möglicherweise die Auswirkungen auf Menschen oder den Beziehungskontext für wichtig, und die Standards für das, was sie für wichtig halten, können unterschiedlich sein.",
    preferenceJPName: "Urteil ↔ Wahrnehmung",
    preferenceJPDescription: "Menschen, die Urteilsvermögen bevorzugen, sind möglicherweise mit Plänen und Zeitplänen zufrieden, während Menschen, die Achtsamkeit bevorzugen, sich je nach Situation eher Optionen offen halten. Es können unterschiedliche Vorlieben im Lebensstil und in der Terminplanung auftreten.",
    typesEyebrow: "16 MBTI-Typen",
    typesTitle: "16 MBTI-Typen",
    typesDescription: "Erweitern Sie die Typen und sehen Sie sich die Tendenzen jedes Typs an. Anstatt eine Person vollständig zu beschreiben oder zu definieren, stellen die folgenden Sätze mögliche Präferenztrends vor.",
    relationshipEyebrow: "Beziehungsperspektive",
    relationshipTitle: "MBTI-Unterschiede, die in Beziehungen auftreten können",
    relationshipDescription: "Unterschiede in den Vorlieben sind nicht die Antwort, die eine Beziehung bestimmt, sondern können ein Ausgangspunkt dafür sein, die Erfahrungen des anderen zu hinterfragen und zu verstehen.",
    relationshipConversationTitle: "Unterschiede im Gesprächsstil",
    relationshipConversationDescription: "Eine Person kann möglicherweise ihre Gedanken ordnen, indem sie das Gespräch fortsetzt, während die andere Person es vorzieht, alleine nachzudenken und dann zu reden. Das Gesprächstempo oder die Notwendigkeit, ein paar Momente zum Nachdenken einzulegen, kann variieren.",
    relationshipEmotionTitle: "Unterschiede im emotionalen Ausdruck",
    relationshipEmotionDescription: "Die Art und Häufigkeit, mit der Emotionen durch Worte oder Mimik ausgedrückt werden, kann von Person zu Person unterschiedlich sein. Anstatt davon auszugehen, dass Sie weniger Emotionen haben, nur weil Sie weniger ausdrücken, können Sie herausfinden, mit welcher Ausdrucksweise Sie sich beide wohl fühlen.",
    relationshipRhythmTitle: "Unterschiede im Lebensrhythmus",
    relationshipRhythmDescription: "Es kann Unterschiede in der Art und Weise geben, wie Sie im Voraus planen und Ihren Zeitplan verwalten und wie wohl Sie sich bei spontanen Entscheidungen fühlen. Sie können Möglichkeiten finden, aufzuteilen, was Sie gemeinsam entscheiden und was Sie individuell auswählen sollten.",
    relationshipDecisionTitle: "Unterschiede im Entscheidungsstil",
    relationshipDecisionDescription: "Eine Person mag Logik oder einheitliche Standards priorisieren, während die andere Person sich mehr mit Emotionen und deren Auswirkungen auf die Beziehung beschäftigt. Es ist auch möglich, beide Perspektiven zusammenzuführen und eine Entscheidung zu treffen.",
    relationshipCommonTitle: "Gemeinsamkeiten, die sich aus ähnlichen Tendenzen ergeben",
    relationshipCommonDescription: "Das Teilen ähnlicher Vorlieben kann dazu beitragen, dass Sie sich mit einem vertrauten Gesprächsstil oder Lebensrhythmus wohler fühlen und sich so leichter verstehen. Doch auch wenn die Vorlieben gleich sind, können sich die individuellen Erfahrungen und Bedürfnisse unterscheiden.",
    relationshipComplementTitle: "Möglichkeit der Ergänzung durch verschiedene Tendenzen",
    relationshipComplementDescription: "Unterschiedliche Vorlieben können ungewohnte Perspektiven oder neue Optionen bieten. Unterschiede werden nicht automatisch zu Vorteilen, aber wenn Sie die Methoden des anderen kennenlernen, besteht die Möglichkeit, dass Sie Komplementaritäten entdecken.",

    methodDetail1: "Wir vergleichen Präferenzen für Extraversion oder Introversion, Spüren oder Intuition, Denken oder Fühlen und Urteilen oder Wahrnehmen. Dieser Wert ist eine Referenz, um zu sehen, wie ähnlich oder unterschiedlich Sie in diesen vier Präferenzen sind.",
    methodDetail2: "Wir berücksichtigen mögliche Unterschiede in der Kommunikation, dem emotionalen Ausdruck, dem Tagesrhythmus und der Entscheidungsfindung. Der Score gibt keinen Aufschluss darüber, ob eine Beziehung erfolgreich sein wird oder nicht.",
    methodDetail3: "Ähnliche Präferenzen können eine angenehme Gemeinsamkeit schaffen, während unterschiedliche Präferenzen neue Perspektiven oder Möglichkeiten zur gegenseitigen Ergänzung bieten können.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Wie wird der<br>Kompatibilitäts-Score berechnet?</h2>\n      <p>Der MBTI MATCH-Score ist ein Referenzindikator, der auf vier MBTI-Präferenzdimensionen und mehreren beziehungsbezogenen Merkmalen basiert.</p>\n      <h3>01. Präferenzharmonie – 40 Punkte</h3>\n      <p>Wir vergleichen E/I, S/N, T/F und J/P, um grundlegende Präferenzunterschiede zu untersuchen.</p>\n      <h3>02. Beziehungskoordination – 30 Punkte</h3>\n      <p>Wir untersuchen Kommunikation, emotionalen Ausdruck, Tagesrhythmus und Entscheidungsfindung.</p>\n      <h3>03. Beziehungschemie – 30 Punkte</h3>\n      <p>Wir berücksichtigen gemeinsame Tendenzen und die Möglichkeit, sich durch unterschiedliche Tendenzen gegenseitig zu ergänzen.</p>\n      <p>Der Score ist ein Referenzwert zur Erkundung von Präferenzen, keine Vorhersage über den Beziehungserfolg.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>Was ist MBTI?</h2>\n      <p>MBTI ist ein Persönlichkeitstyp-Tool, das verwendet wird, um Präferenzen in der Art und Weise zu verstehen, wie Menschen Informationen aufnehmen, Urteile fällen und an das Leben herangehen.</p>\n      <p>Vier Präferenzdimensionen ergeben zusammen 16 Typen.</p>\n      <h3>E / I – Energierichtung</h3>\n      <p>E und ich beschreiben Präferenzen in Bezug auf Energie und Interaktion mit der Außenwelt.</p>\n      <h3>S/N – Informationen</h3>\n      <p>S und N beschreiben Präferenzen hinsichtlich der Art und Weise, wie Informationen wahrgenommen und interpretiert werden.</p>\n      <h3>T / F – Entscheidungskriterien</h3>\n      <p>T und F beschreiben Präferenzen hinsichtlich der Kriterien, die Menschen bei Entscheidungen berücksichtigen.</p>\n      <h3>J / P – Lebensstil</h3>\n      <p>J und P beschreiben Präferenzen in der Art und Weise, wie Menschen ihre äußere Umgebung organisieren und auf sie reagieren.</p>\n      <h3>Verwendung von MBTI in Beziehungen</h3>\n      <p>MBTI ist keine feste Regel, die eine Person vollständig beschreibt. Menschen des gleichen Typs können unterschiedliche Erfahrungen und Werte haben.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Wissenswertes zur <br> MBTI-Kompatibilität</h2>\n      <h3>Unterschiede sind nicht unbedingt schlecht.</h3>\n      <p>Unterschiedliche Vorlieben können zu Spannungen führen, sie können aber auch Perspektiven und Stärken hervorbringen, die sich gegenseitig ergänzen.</p>\n      <h3>Die Ähnlichkeit garantiert keine Kompatibilität.</h3>\n      <p>Ähnliche Vorlieben können das Verständnis erleichtern, aber Menschen haben in bestimmten Situationen möglicherweise auch ähnliche Einschränkungen.</p>\n      <h3>Verstehen zählt mehr als die Punktzahl.</h3>\n      <p>Der MBTI MATCH-Score ist kein Maß für den Beziehungserfolg.</p>\n      <h3>Es bestehen individuelle Unterschiede.</h3>\n      <p>Sogar Menschen mit dem gleichen MBTI-Typ können unterschiedliche Erfahrungen, Werte und Beziehungsstile haben.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Datenschutzerklärung</h2>\n      <h3>1. Erhebung personenbezogener Daten</h3>\n      <p>MBTI MATCH erhebt während der normalen Nutzung des Dienstes grundsätzlich keine unnötigen personenbezogenen Daten direkt.</p>\n      <h3>2. Verwendung der Daten</h3>\n      <p>Die ausgewählten Angaben werden ausschließlich verwendet, um den Dienst bereitzustellen und Kompatibilitätsergebnisse anzuzeigen.</p>\n      <h3>3. Cookies und Werbung</h3>\n      <p>Der Dienst kann Werbedienste wie Google AdSense nutzen. Im Rahmen dieser Dienste können Cookies verwendet werden.</p>\n      <h3>4. Weitergabe an Dritte</h3>\n      <p>Personenbezogene Daten werden nicht an Dritte verkauft oder weitergegeben, sofern dies nicht gesetzlich vorgeschrieben ist.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Nutzungsbedingungen</h2>\n      <h3>1. Servicezweck</h3>\n      <p>MBTI MATCH bietet Referenzinhalte und einen Kompatibilitätsrechner basierend auf den MBTI-Präferenzen zweier Personen.</p>\n      <h3>2. Nutzung des Dienstes</h3>\n      <p>Die Nutzung des Dienstes darf zu persönlichen Referenz- und Informationszwecken erfolgen.</p>\n      <h3>3. Kompatibilitätswerte</h3>\n      <p>Scores sind Referenzindikatoren, die nach den eigenen Kriterien des Dienstes berechnet werden und keine Garantie oder Vorhersage von Beziehungsergebnissen darstellen.</p>\n      <h3>4. Urheberrecht</h3>\n      <p>Das Design, der Wortlaut, die Servicestruktur und der Originalinhalt der Website sind Eigentum von MBTI MATCH, sofern nicht anders angegeben.</p>\n      <h3>5. Änderungen am Service</h3>\n      <p>Funktionen oder Inhalte können geändert oder eingestellt werden, wenn dies für den Betrieb des Dienstes erforderlich ist.</p>\n    ",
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
    myMbti: "Meu MBTI",
    partnerMbti: "MBTI da outra pessoa",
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
    preferencesEyebrow: "indicador preferido",
    preferencesTitle: "Diferenças de preferência MBTI 4",
    preferencesDescription: "Cada preferência não é um padrão para determinar uma pessoa, mas sim uma perspectiva que examina tendências que podem aparecer de forma diferente em um relacionamento.",
    preferenceEIName: "Extroversão ↔ Introversão",
    preferenceEIDescription: "Pessoas que preferem a extroversão tendem a organizar seus pensamentos e ganhar energia conversando, enquanto as pessoas que preferem a introversão tendem a passar algum tempo sozinhas para pensar antes de falar. Podem aparecer diferenças em quanto tempo vocês passam conversando e como cada um reserva um tempo para fazer pausas.",
    preferenceSNName: "Sensação ↔ Intuição",
    preferenceSNDescription: "As pessoas que preferem a sensação tendem a concentrar-se em factos concretos e experiências actuais, enquanto as pessoas que preferem a intuição tendem a falar sobre possibilidades, ideias e significado futuro. Mesmo na mesma conversa, as informações às quais prestamos atenção podem ser diferentes.",
    preferenceTFName: "Pensamento ↔ Sentimento",
    preferenceTFDescription: "Pessoas que preferem pensar tendem a priorizar a lógica e padrões consistentes ao tomar decisões ou em situações de conflito. As pessoas que preferem emoções podem considerar o impacto nas pessoas ou no contexto dos relacionamentos como importante, e os padrões para o que consideram importante podem ser diferentes.",
    preferenceJPName: "Julgamento ↔ Percepção",
    preferenceJPDescription: "As pessoas que preferem o julgamento podem sentir-se confortáveis com planos e horários, enquanto as pessoas que preferem a consciência podem ter maior probabilidade de manter as suas opções em aberto, dependendo da situação. Diferentes preferências podem surgir no estilo de vida e na programação.",
    typesEyebrow: "16 tipos de MBTI",
    typesTitle: "16 tipos de MBTI",
    typesDescription: "Expanda os tipos e observe as tendências de cada tipo. Em vez de descrever ou definir completamente um indivíduo, as frases abaixo apresentam tendências nas preferências que podem surgir.",
    relationshipEyebrow: "perspectiva de relacionamento",
    relationshipTitle: "Diferenças do MBTI que podem aparecer nos relacionamentos",
    relationshipDescription: "As diferenças de preferências não são a resposta que determina um relacionamento, mas podem ser um ponto de partida para perguntar e compreender as experiências um do outro.",
    relationshipConversationTitle: "Diferenças no estilo de conversa",
    relationshipConversationDescription: "Uma pessoa pode conseguir organizar seus pensamentos continuando a conversa, enquanto a outra pessoa pode preferir pensar sozinha e depois conversar. O ritmo da conversa ou a necessidade de alguns momentos para pensar podem variar.",
    relationshipEmotionTitle: "diferenças na expressão emocional",
    relationshipEmotionDescription: "A forma e a frequência com que as emoções são expressas por meio de palavras ou expressões faciais podem variar de pessoa para pessoa. Em vez de presumir que só porque você expressa menos, você tem menos emoções, você pode descobrir com qual forma de expressão vocês dois se sentem confortáveis.",
    relationshipRhythmTitle: "Diferenças no ritmo de vida",
    relationshipRhythmDescription: "Pode haver diferenças em como você planeja com antecedência e gerencia sua agenda, e em como você se sente confortável com escolhas espontâneas. Você pode encontrar maneiras de dividir o que decidir em conjunto e o que escolher individualmente.",
    relationshipDecisionTitle: "Diferenças no estilo de tomada de decisão",
    relationshipDecisionDescription: "Uma pessoa pode priorizar a lógica ou padrões consistentes, enquanto a outra pode estar mais preocupada com as emoções e o impacto no relacionamento. Também é possível juntar as duas perspectivas e tomar uma decisão.",
    relationshipCommonTitle: "Pontos em comum que vêm de tendências semelhantes",
    relationshipCommonDescription: "Compartilhar preferências semelhantes pode ajudá-lo a se sentir confortável com um estilo de conversa ou ritmo de vida familiar, facilitando o entendimento mútuo. No entanto, mesmo que as preferências sejam as mesmas, as experiências e necessidades individuais podem ser diferentes.",
    relationshipComplementTitle: "Possibilidade de complementação de diferentes tendências",
    relationshipComplementDescription: "Preferências diferentes podem fornecer perspectivas desconhecidas ou novas opções. As diferenças não se transformam automaticamente em vantagens, mas à medida que vocês vão conhecendo os métodos uns dos outros, existe a possibilidade de descobrirem complementaridades.",

    methodDetail1: "Comparamos preferências por extroversão ou introversão, sensação ou intuição, pensamento ou sentimento, e julgamento ou percepção. Essa pontuação é uma referência para ver o quão semelhante ou diferente você é nessas quatro preferências.",
    methodDetail2: "Consideramos possíveis diferenças na comunicação, expressão emocional, ritmos diários e tomada de decisões. A pontuação não indica se um relacionamento terá sucesso ou fracasso.",
    methodDetail3: "Preferências semelhantes podem criar um terreno comum confortável, enquanto preferências diferentes podem oferecer novas perspectivas ou oportunidades para se complementarem.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Como é calculada a pontuação <br> de compatibilidade?</h2>\n      <p>A pontuação MBTI MATCH é um indicador de referência baseado em quatro dimensões de preferência MBTI e diversas características relacionadas ao relacionamento.</p>\n      <h3>01. Harmonia de Preferências – 40 pontos</h3>\n      <p>Comparamos E/I, S/N, T/F e J/P para explorar diferenças básicas de preferência.</p>\n      <h3>02. Coordenação de Relacionamento – 30 pontos</h3>\n      <p>Examinamos a comunicação, a expressão emocional, o ritmo diário e a tomada de decisões.</p>\n      <h3>03. Química do Relacionamento - 30 pontos</h3>\n      <p>Consideramos tendências compartilhadas e a possibilidade de complementarmos através de diferentes tendências.</p>\n      <p>A pontuação é um valor de referência para explorar preferências, não uma previsão do sucesso do relacionamento.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>O que é MBTI?</h2>\n      <p>MBTI é uma ferramenta de tipo de personalidade usada para compreender as preferências sobre como as pessoas recebem informações, fazem julgamentos e abordam a vida.</p>\n      <p>Quatro dimensões de preferência se combinam para formar 16 tipos.</p>\n      <h3>E/I — Direção Energética</h3>\n      <p>E e eu descrevemos preferências relacionadas à energia e à interação com o mundo exterior.</p>\n      <h3>S/N — Informações</h3>\n      <p>S e N descrevem preferências sobre como a informação é percebida e interpretada.</p>\n      <h3>T/F — Critérios de Decisão</h3>\n      <p>V e F descrevem preferências nos critérios que as pessoas consideram ao tomar decisões.</p>\n      <h3>J/P – Estilo de vida</h3>\n      <p>J e P descrevem preferências na forma como as pessoas se organizam e respondem ao seu ambiente externo.</p>\n      <h3>Usando MBTI em relacionamentos</h3>\n      <p>O MBTI não é uma regra fixa que descreve completamente uma pessoa. Pessoas do mesmo tipo podem ter experiências e valores diferentes.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Coisas que você deve saber sobre a compatibilidade <br> MBTI</h2>\n      <h3>As diferenças não são necessariamente ruins.</h3>\n      <p>Preferências diferentes podem criar atritos, mas também podem introduzir perspectivas e pontos fortes que se complementam.</p>\n      <h3>Ser semelhante não garante compatibilidade.</h3>\n      <p>Preferências semelhantes podem facilitar a compreensão, mas as pessoas também podem partilhar limitações semelhantes em determinadas situações.</p>\n      <h3>A compreensão é mais importante do que a pontuação.</h3>\n      <p>A pontuação MBTI MATCH não é uma medida de sucesso de relacionamento.</p>\n      <h3>Existem diferenças individuais.</h3>\n      <p>Mesmo pessoas com o mesmo tipo de MBTI podem ter experiências, valores e estilos de relacionamento diferentes.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Política de Privacidade</h2>\n      <h3>1. Coleta de dados pessoais</h3>\n      <p>O MBTI MATCH tem como princípio não coletar diretamente dados pessoais desnecessários durante o uso do serviço.</p>\n      <h3>2. Uso dos dados</h3>\n      <p>As informações selecionadas são usadas somente para oferecer os recursos do serviço e exibir os resultados de compatibilidade.</p>\n      <h3>3. Cookies e publicidade</h3>\n      <p>O serviço pode utilizar plataformas de publicidade, como o Google AdSense. Essas plataformas podem usar cookies.</p>\n      <h3>4. Compartilhamento com terceiros</h3>\n      <p>Os dados pessoais não são vendidos nem fornecidos a terceiros, exceto quando exigido por lei.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Termos de Uso</h2>\n      <h3>1. Finalidade do serviço</h3>\n      <p>MBTI MATCH fornece conteúdo de referência e uma calculadora de compatibilidade baseada nas preferências MBTI de duas pessoas.</p>\n      <h3>2. Utilização do Serviço</h3>\n      <p>O serviço pode ser usado para referência pessoal e para fins informativos.</p>\n      <h3>3. Pontuações de compatibilidade</h3>\n      <p>As pontuações são indicadores de referência calculados de acordo com critérios próprios do serviço e não garantem nem predizem resultados de relacionamento.</p>\n      <h3>4. Direitos autorais</h3>\n      <p>O design, redação, estrutura de serviço e conteúdo original do site pertencem ao MBTI MATCH, salvo indicação em contrário.</p>\n      <h3>5. Mudanças no Serviço</h3>\n      <p>Os recursos ou conteúdos podem ser alterados ou descontinuados quando necessário para a operação do serviço.</p>\n    ",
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
    partnerMbti: "साथी का MBTI",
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
    preferencesEyebrow: "पसंदीदा सूचक",
    preferencesTitle: "एमबीटीआई 4 वरीयता अंतर",
    preferencesDescription: "प्रत्येक प्राथमिकता किसी व्यक्ति को निर्धारित करने के लिए एक मानक नहीं है, बल्कि एक परिप्रेक्ष्य है जो उन प्रवृत्तियों की जांच करता है जो किसी रिश्ते में अलग-अलग दिखाई दे सकती हैं।",
    preferenceEIName: "बहिर्मुखता ↔ अंतर्मुखता",
    preferenceEIDescription: "जो लोग बहिर्मुखता पसंद करते हैं वे अपने विचारों को व्यवस्थित कर सकते हैं और बात करके ऊर्जा प्राप्त कर सकते हैं, जबकि जो लोग अंतर्मुखता पसंद करते हैं वे बात करने से पहले सोचने के लिए अकेले समय बिता सकते हैं। अंतर इस बात में दिखाई दे सकता है कि आप एक साथ बात करने में कितना समय बिताते हैं और आप ब्रेक लेने के लिए कैसे समय निर्धारित करते हैं।",
    preferenceSNName: "संवेदन ↔ अंतर्ज्ञान",
    preferenceSNDescription: "जो लोग संवेदना पसंद करते हैं वे ठोस तथ्यों और वर्तमान अनुभवों पर ध्यान केंद्रित कर सकते हैं, जबकि जो लोग अंतर्ज्ञान पसंद करते हैं वे संभावनाओं, विचारों और भविष्य के अर्थ के बारे में बात कर सकते हैं। यहां तक ​​कि एक ही बातचीत में हम जिस जानकारी पर ध्यान देते हैं वह भिन्न हो सकती है।",
    preferenceTFName: "सोच ↔ भावना",
    preferenceTFDescription: "जो लोग सोचना पसंद करते हैं वे निर्णय लेते समय या संघर्ष की स्थितियों में तर्क और सुसंगत मानकों को प्राथमिकता दे सकते हैं। जो लोग भावनाओं को प्राथमिकता देते हैं वे लोगों पर पड़ने वाले प्रभाव या रिश्तों के संदर्भ को महत्वपूर्ण मान सकते हैं, और जिसे वे महत्वपूर्ण मानते हैं उसके मानक भिन्न हो सकते हैं।",
    preferenceJPName: "निर्णय ↔ धारणा",
    preferenceJPDescription: "जो लोग निर्णय पसंद करते हैं वे योजनाओं और शेड्यूल के साथ सहज हो सकते हैं, जबकि जो लोग जागरूकता पसंद करते हैं वे स्थिति के आधार पर अपने विकल्प खुले रखने की अधिक संभावना रखते हैं। जीवनशैली और समय-निर्धारण में भिन्न-भिन्न प्राथमिकताएँ उत्पन्न हो सकती हैं।",
    typesEyebrow: "16 एमबीटीआई प्रकार",
    typesTitle: "16 एमबीटीआई प्रकार",
    typesDescription: "प्रकारों का विस्तार करें और प्रत्येक प्रकार की प्रवृत्तियों को देखें। किसी व्यक्ति का पूरी तरह से वर्णन करने या परिभाषित करने के बजाय, नीचे दिए गए वाक्य उन प्राथमिकताओं में रुझान पेश करते हैं जो उभर सकते हैं।",
    relationshipEyebrow: "संबंध परिप्रेक्ष्य",
    relationshipTitle: "एमबीटीआई मतभेद जो रिश्तों में दिखाई दे सकते हैं",
    relationshipDescription: "प्राथमिकताओं में अंतर वह उत्तर नहीं है जो किसी रिश्ते को निर्धारित करता है, बल्कि एक-दूसरे के अनुभवों को पूछने और समझने के लिए शुरुआती बिंदु हो सकता है।",
    relationshipConversationTitle: "बातचीत की शैली में अंतर",
    relationshipConversationDescription: "एक व्यक्ति बातचीत जारी रखकर अपने विचारों को व्यवस्थित करने में सक्षम हो सकता है, जबकि दूसरा व्यक्ति अकेले सोचना और फिर बात करना पसंद कर सकता है। बातचीत की गति या कुछ क्षण सोचने की आवश्यकता अलग-अलग हो सकती है।",
    relationshipEmotionTitle: "भावनात्मक अभिव्यक्ति में अंतर",
    relationshipEmotionDescription: "भावनाओं को शब्दों या चेहरे के भावों के माध्यम से व्यक्त करने का तरीका और आवृत्ति व्यक्ति-दर-व्यक्ति भिन्न हो सकती है। यह मानने के बजाय कि सिर्फ इसलिए कि आप कम व्यक्त करते हैं, आपमें भावनाएँ कम हैं, आप यह पता लगा सकते हैं कि अभिव्यक्ति का कौन सा तरीका आप दोनों के साथ सहज महसूस करता है।",
    relationshipRhythmTitle: "जीवन लय में अंतर",
    relationshipRhythmDescription: "आप कैसे आगे की योजना बनाते हैं और अपना शेड्यूल कैसे प्रबंधित करते हैं, और सहज विकल्पों के साथ आप कितना सहज महसूस करते हैं, इसमें अंतर हो सकता है। आप यह विभाजित करने के तरीके ढूंढ सकते हैं कि एक साथ क्या निर्णय लेना है और क्या व्यक्तिगत रूप से चुनना है।",
    relationshipDecisionTitle: "निर्णय लेने की शैली में अंतर",
    relationshipDecisionDescription: "एक व्यक्ति तर्क या सुसंगत मानकों को प्राथमिकता दे सकता है, जबकि दूसरा भावनाओं और रिश्ते पर प्रभाव के बारे में अधिक चिंतित हो सकता है। दोनों दृष्टिकोणों को एक साथ रखना और निर्णय लेना भी संभव है।",
    relationshipCommonTitle: "समानताएँ जो समान प्रवृत्तियों से आती हैं",
    relationshipCommonDescription: "समान प्राथमिकताएँ साझा करने से आपको परिचित बातचीत शैली या जीवन की लय के साथ सहज महसूस करने में मदद मिल सकती है, जिससे आपके लिए एक-दूसरे को समझना आसान हो जाएगा। हालाँकि, भले ही प्राथमिकताएँ समान हों, व्यक्तिगत अनुभव और ज़रूरतें भिन्न हो सकती हैं।",
    relationshipComplementTitle: "विभिन्न प्रवृत्तियों से पूरकता की संभावना",
    relationshipComplementDescription: "विभिन्न प्राथमिकताएँ अपरिचित दृष्टिकोण या नए विकल्प प्रदान कर सकती हैं। मतभेद स्वचालित रूप से फायदे नहीं बनते हैं, लेकिन जैसे-जैसे आप एक-दूसरे के तरीकों को जानेंगे, संभावना है कि आप पूरकताओं की खोज करेंगे।",

    methodDetail1: "हम बहिर्मुखता या अंतर्मुखता, संवेदन या अंतर्ज्ञान, सोच या भावना, और निर्णय या धारणा के लिए प्राथमिकताओं की तुलना करते हैं। यह स्कोर यह देखने के लिए एक संदर्भ है कि आप इन चार प्राथमिकताओं में कितने समान या भिन्न हैं।",
    methodDetail2: "हम संचार, भावनात्मक अभिव्यक्ति, दैनिक लय और निर्णय लेने में संभावित अंतर पर विचार करते हैं। स्कोर यह नहीं दर्शाता कि कोई रिश्ता सफल होगा या विफल।",
    methodDetail3: "समान प्राथमिकताएँ आरामदायक सामान्य आधार बना सकती हैं, जबकि विभिन्न प्राथमिकताएँ एक दूसरे के पूरक के लिए नए दृष्टिकोण या अवसर प्रदान कर सकती हैं।",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>अनुकूलता <br> स्कोर की गणना कैसे की जाती है?</h2>\n      <p>एमबीटीआई मैच स्कोर चार एमबीटीआई वरीयता आयामों और कई संबंध-संबंधी विशेषताओं पर आधारित एक संदर्भ संकेतक है।</p>\n      <h3>01. वरीयता सद्भाव - 40 अंक</h3>\n      <p>हम बुनियादी प्राथमिकता अंतर का पता लगाने के लिए ई/आई, एस/एन, टी/एफ और जे/पी की तुलना करते हैं।</p>\n      <h3>02. संबंध समन्वय - 30 अंक</h3>\n      <p>हम संचार, भावनात्मक अभिव्यक्ति, दैनिक लय और निर्णय लेने की जांच करते हैं।</p>\n      <h3>03. रिलेशनशिप केमिस्ट्री - 30 अंक</h3>\n      <p>हम साझा प्रवृत्तियों और विभिन्न प्रवृत्तियों के माध्यम से एक-दूसरे के पूरक होने की संभावना पर विचार करते हैं।</p>\n      <p>स्कोर प्राथमिकताओं की खोज के लिए एक संदर्भ मूल्य है, रिश्ते की सफलता की भविष्यवाणी नहीं।</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>एमबीटीआई क्या है?</h2>\n      <p>एमबीटीआई एक व्यक्तित्व प्रकार का उपकरण है जिसका उपयोग लोगों द्वारा जानकारी लेने, निर्णय लेने और जीवन के प्रति दृष्टिकोण की प्राथमिकताओं को समझने के लिए किया जाता है।</p>\n      <p>चार प्राथमिकता आयाम मिलकर 16 प्रकार बनाते हैं।</p>\n      <h3>ई/आई - ऊर्जा दिशा</h3>\n      <p>ई और मैं ऊर्जा और बाहरी दुनिया के साथ बातचीत से संबंधित प्राथमिकताओं का वर्णन करते हैं।</p>\n      <h3>एस/एन- सूचना</h3>\n      <p>एस और एन जानकारी को कैसे देखा और व्याख्या किया जाता है, इसकी प्राथमिकताओं का वर्णन करते हैं।</p>\n      <h3>टी/एफ - निर्णय मानदंड</h3>\n      <p>टी और एफ उन मानदंडों में प्राथमिकताओं का वर्णन करते हैं जिन पर लोग निर्णय लेते समय विचार करते हैं।</p>\n      <h3>जे/पी-जीवनशैली</h3>\n      <p>जे और पी लोगों की प्राथमिकताओं का वर्णन करते हैं कि लोग अपने बाहरी वातावरण को कैसे व्यवस्थित करते हैं और उस पर प्रतिक्रिया करते हैं।</p>\n      <h3>रिश्तों में एमबीटीआई का उपयोग करना</h3>\n      <p>एमबीटीआई कोई निश्चित नियम नहीं है जो किसी व्यक्ति का पूरी तरह से वर्णन करता हो। एक ही प्रकार के लोगों के अलग-अलग अनुभव और मूल्य हो सकते हैं।</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2><br> MBTI अनुकूलता के बारे में जानने योग्य बातें</h2>\n      <h3>मतभेद जरूरी नहीं कि बुरे हों.</h3>\n      <p>विभिन्न प्राथमिकताएँ घर्षण पैदा कर सकती हैं, लेकिन वे एक-दूसरे के पूरक परिप्रेक्ष्य और ताकत भी पेश कर सकती हैं।</p>\n      <h3>समान होना अनुकूलता की गारंटी नहीं देता.</h3>\n      <p>समान प्राथमिकताएँ समझ को आसान बना सकती हैं, लेकिन कुछ स्थितियों में लोगों की सीमाएँ भी समान हो सकती हैं।</p>\n      <h3>स्कोर से ज्यादा समझ मायने रखती है.</h3>\n      <p>MBTI MATCH स्कोर रिश्ते की सफलता का पैमाना नहीं है।</p>\n      <h3>व्यक्तिगत भिन्नताएँ विद्यमान हैं।</h3>\n      <p>यहां तक ​​कि एक ही एमबीटीआई प्रकार वाले लोगों के अनुभव, मूल्य और संबंध शैली अलग-अलग हो सकते हैं।</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>गोपनीयता नीति</h2>\n      <h3>1. व्यक्तिगत जानकारी का संग्रह</h3>\n      <p>MBTI MATCH का सिद्धांत है कि सेवा के सामान्य उपयोग के दौरान अनावश्यक व्यक्तिगत जानकारी सीधे एकत्र न की जाए।</p>\n      <h3>2. जानकारी का उपयोग</h3>\n      <p>चुनी गई जानकारी का उपयोग केवल सेवा उपलब्ध कराने और अनुकूलता के परिणाम दिखाने के लिए किया जाता है।</p>\n      <h3>3. कुकी और विज्ञापन</h3>\n      <p>सेवा में Google AdSense जैसी विज्ञापन सेवाओं का उपयोग हो सकता है। विज्ञापन सेवाओं के दौरान कुकी का उपयोग किया जा सकता है।</p>\n      <h3>4. तीसरे पक्ष के साथ साझा करना</h3>\n      <p>कानून द्वारा आवश्यक होने के अलावा, व्यक्तिगत जानकारी तीसरे पक्ष को बेची या प्रदान नहीं की जाती।</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>उपयोग की शर्तें</h2>\n      <h3>1. सेवा प्रयोजन</h3>\n      <p>एमबीटीआई मैच दो लोगों की एमबीटीआई प्राथमिकताओं के आधार पर संदर्भ सामग्री और एक संगतता कैलकुलेटर प्रदान करता है।</p>\n      <h3>2. सेवा का उपयोग</h3>\n      <p>सेवा का उपयोग व्यक्तिगत संदर्भ और सूचनात्मक उद्देश्यों के लिए किया जा सकता है।</p>\n      <h3>3. अनुकूलता स्कोर</h3>\n      <p>स्कोर संदर्भ संकेतक हैं जिनकी गणना सेवा के अपने मानदंडों के अनुसार की जाती है और यह संबंध परिणामों की गारंटी या भविष्यवाणी नहीं करते हैं।</p>\n      <h3>4. कॉपीराइट</h3>\n      <p>साइट का डिज़ाइन, शब्दांकन, सेवा संरचना और मूल सामग्री MBTI MATCH से संबंधित है जब तक कि अन्यथा न कहा गया हो।</p>\n      <h3>5. सेवा में परिवर्तन</h3>\n      <p>सेवा संचालन के लिए आवश्यक होने पर सुविधाओं या सामग्री को बदला या बंद किया जा सकता है।</p>\n    ",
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
    myMbti: "MBTI Saya",
    partnerMbti: "MBTI Pasangan",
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
    preferencesEyebrow: "indikator yang disukai",
    preferencesTitle: "Perbedaan Preferensi MBTI 4",
    preferencesDescription: "Setiap preferensi bukanlah sebuah standar untuk menentukan seseorang, melainkan sebuah perspektif yang mengkaji kecenderungan yang mungkin muncul secara berbeda dalam suatu hubungan.",
    preferenceEIName: "Ekstroversi ↔ Introversi",
    preferenceEIDescription: "Orang yang lebih menyukai ekstroversi cenderung mengatur pikiran dan mendapatkan energi dengan berbicara, sedangkan orang yang lebih menyukai introversi cenderung menghabiskan waktu sendirian untuk berpikir sebelum berbicara. Perbedaan dapat terlihat pada berapa banyak waktu yang Anda habiskan untuk berbicara bersama dan bagaimana Anda masing-masing menyisihkan waktu untuk istirahat.",
    preferenceSNName: "Penginderaan ↔ Intuisi",
    preferenceSNDescription: "Orang yang lebih menyukai sensasi cenderung fokus pada fakta konkret dan pengalaman saat ini, sedangkan orang yang lebih menyukai intuisi cenderung berbicara tentang kemungkinan, ide, dan makna masa depan. Bahkan dalam percakapan yang sama, informasi yang kita perhatikan mungkin berbeda.",
    preferenceTFName: "Berpikir ↔ Perasaan",
    preferenceTFDescription: "Orang yang lebih suka berpikir mungkin cenderung mengutamakan logika dan standar yang konsisten ketika mengambil keputusan atau dalam situasi konflik. Orang yang lebih menyukai emosi mungkin menganggap dampaknya terhadap orang lain atau konteks hubungan sebagai hal yang penting, dan standar mengenai apa yang mereka anggap penting mungkin berbeda.",
    preferenceJPName: "Penilaian ↔ Persepsi",
    preferenceJPDescription: "Orang yang lebih menyukai penilaian mungkin merasa nyaman dengan rencana dan jadwal, sementara orang yang lebih menyukai kesadaran mungkin lebih cenderung membiarkan pilihannya tetap terbuka tergantung pada situasinya. Preferensi yang berbeda mungkin muncul dalam gaya hidup dan penjadwalan.",
    typesEyebrow: "16 Jenis MBTI",
    typesTitle: "16 Jenis MBTI",
    typesDescription: "Perluas jenisnya dan lihat kecenderungan masing-masing jenis. Daripada mendeskripsikan atau mendefinisikan seseorang secara lengkap, kalimat di bawah ini memperkenalkan tren preferensi yang mungkin muncul.",
    relationshipEyebrow: "perspektif hubungan",
    relationshipTitle: "Perbedaan MBTI yang mungkin muncul dalam hubungan",
    relationshipDescription: "Perbedaan kesukaan bukanlah jawaban yang menentukan suatu hubungan, namun bisa menjadi titik awal untuk saling bertanya dan memahami pengalaman masing-masing.",
    relationshipConversationTitle: "Perbedaan gaya percakapan",
    relationshipConversationDescription: "Satu orang mungkin bisa mengatur pikirannya dengan melanjutkan pembicaraan, sedangkan orang lain mungkin lebih suka berpikir sendiri lalu berbicara. Kecepatan percakapan atau kebutuhan untuk berpikir sejenak mungkin berbeda-beda.",
    relationshipEmotionTitle: "perbedaan ekspresi emosi",
    relationshipEmotionDescription: "Cara dan frekuensi ekspresi emosi melalui kata-kata atau ekspresi wajah mungkin berbeda dari orang ke orang. Daripada berasumsi bahwa hanya karena Anda lebih sedikit berekspresi, emosi Anda berkurang, Anda bisa mencari tahu cara berekspresi mana yang membuat Anda berdua merasa nyaman.",
    relationshipRhythmTitle: "Perbedaan Ritme Hidup",
    relationshipRhythmDescription: "Mungkin ada perbedaan dalam cara Anda merencanakan dan mengatur jadwal, dan seberapa nyaman perasaan Anda dengan pilihan spontan. Anda dapat menemukan cara untuk membagi apa yang harus diputuskan bersama dan apa yang harus dipilih secara individu.",
    relationshipDecisionTitle: "Perbedaan gaya pengambilan keputusan",
    relationshipDecisionDescription: "Satu orang mungkin memprioritaskan logika atau standar yang konsisten, sementara yang lain mungkin lebih mementingkan emosi dan dampaknya terhadap hubungan. Dimungkinkan juga untuk menyatukan kedua perspektif dan membuat keputusan.",
    relationshipCommonTitle: "Kesamaan yang muncul dari kecenderungan serupa",
    relationshipCommonDescription: "Berbagi preferensi serupa dapat membantu Anda merasa nyaman dengan gaya percakapan atau ritme kehidupan yang familier, sehingga memudahkan Anda untuk memahami satu sama lain. Namun, meskipun preferensinya sama, pengalaman dan kebutuhan individu mungkin berbeda.",
    relationshipComplementTitle: "Kemungkinan komplementasi dari kecenderungan yang berbeda",
    relationshipComplementDescription: "Preferensi yang berbeda dapat memberikan perspektif yang asing atau pilihan baru. Perbedaan tidak serta merta menjadi kelebihan, namun seiring dengan saling mengenal cara masing-masing, ada kemungkinan Anda akan menemukan saling melengkapi.",

    methodDetail1: "Kami membandingkan preferensi terhadap ekstraversi atau introversi, penginderaan atau intuisi, pemikiran atau perasaan, dan penilaian atau persepsi. Skor ini menjadi acuan untuk melihat seberapa mirip atau berbedanya Anda di keempat preferensi tersebut.",
    methodDetail2: "Kami mempertimbangkan kemungkinan perbedaan dalam komunikasi, ekspresi emosional, ritme harian, dan pengambilan keputusan. Skor tersebut tidak menunjukkan apakah suatu hubungan akan berhasil atau gagal.",
    methodDetail3: "Preferensi serupa dapat menciptakan kesamaan yang nyaman, sementara preferensi yang berbeda mungkin menawarkan perspektif atau peluang baru untuk saling melengkapi.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Bagaimana cara menghitung skor kompatibilitas <br>?</h2>\n      <p>Skor MBTI MATCH adalah indikator referensi berdasarkan empat dimensi preferensi MBTI dan beberapa karakteristik terkait hubungan.</p>\n      <h3>01. Preferensi Harmoni — 40 poin</h3>\n      <p>Kami membandingkan E/I, S/N, T/F dan J/P untuk mengeksplorasi perbedaan preferensi dasar.</p>\n      <h3>02. Koordinasi Hubungan — 30 poin</h3>\n      <p>Kami memeriksa komunikasi, ekspresi emosional, ritme harian, dan pengambilan keputusan.</p>\n      <h3>03. Hubungan Kimia - 30 poin</h3>\n      <p>Kami mempertimbangkan kecenderungan bersama dan kemungkinan saling melengkapi melalui kecenderungan yang berbeda.</p>\n      <p>Skor tersebut merupakan nilai referensi untuk mengeksplorasi preferensi, bukan prediksi keberhasilan hubungan.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>Apa itu MBTI?</h2>\n      <p>MBTI adalah alat tipe kepribadian yang digunakan untuk memahami preferensi cara orang menerima informasi, membuat penilaian, dan menjalani kehidupan.</p>\n      <p>Empat dimensi preferensi bergabung membentuk 16 tipe.</p>\n      <h3>E / I — Arah Energi</h3>\n      <p>E dan I menjelaskan preferensi terkait energi dan interaksi dengan dunia luar.</p>\n      <h3>S / N — Informasi</h3>\n      <p>S dan N menggambarkan preferensi dalam cara informasi diperhatikan dan ditafsirkan.</p>\n      <h3>T / F — Kriteria Keputusan</h3>\n      <p>T dan F menggambarkan preferensi dalam kriteria yang dipertimbangkan orang ketika mengambil keputusan.</p>\n      <h3>J / P — Gaya Hidup</h3>\n      <p>J dan P menggambarkan preferensi bagaimana orang mengatur dan merespons lingkungan eksternalnya.</p>\n      <h3>Menggunakan MBTI dalam hubungan</h3>\n      <p>MBTI bukanlah aturan baku yang menggambarkan seseorang secara lengkap. Orang dengan tipe yang sama dapat memiliki pengalaman dan nilai yang berbeda.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Hal yang perlu diketahui tentang kompatibilitas <br> MBTI</h2>\n      <h3>Perbedaan belum tentu buruk.</h3>\n      <p>Preferensi yang berbeda dapat menimbulkan gesekan, namun hal tersebut juga dapat menimbulkan perspektif dan kekuatan yang saling melengkapi.</p>\n      <h3>Menjadi serupa tidak menjamin kompatibilitas.</h3>\n      <p>Preferensi serupa dapat membuat pemahaman menjadi lebih mudah, namun orang mungkin juga memiliki keterbatasan serupa dalam situasi tertentu.</p>\n      <h3>Pemahaman lebih penting daripada skor.</h3>\n      <p>Skor MBTI MATCH bukanlah ukuran keberhasilan suatu hubungan.</p>\n      <h3>Perbedaan individu memang ada.</h3>\n      <p>Bahkan orang dengan tipe MBTI yang sama pun dapat memiliki pengalaman, nilai, dan gaya hubungan yang berbeda.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Kebijakan Privasi</h2>\n      <h3>1. Pengumpulan informasi pribadi</h3>\n      <p>MBTI MATCH pada prinsipnya tidak mengumpulkan secara langsung informasi pribadi yang tidak diperlukan selama penggunaan layanan.</p>\n      <h3>2. Penggunaan informasi</h3>\n      <p>Informasi yang dipilih hanya digunakan untuk menyediakan layanan dan menampilkan hasil kecocokan.</p>\n      <h3>3. Cookie dan iklan</h3>\n      <p>Layanan dapat menggunakan layanan iklan seperti Google AdSense. Cookie dapat digunakan sebagai bagian dari layanan iklan tersebut.</p>\n      <h3>4. Pemberian kepada pihak ketiga</h3>\n      <p>Informasi pribadi tidak dijual atau diberikan kepada pihak ketiga kecuali diwajibkan oleh hukum.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Ketentuan Penggunaan</h2>\n      <h3>1. Tujuan Layanan</h3>\n      <p>MBTI MATCH menyediakan konten referensi dan kalkulator kompatibilitas berdasarkan preferensi MBTI dua orang.</p>\n      <h3>2. Penggunaan Layanan</h3>\n      <p>Layanan ini dapat digunakan untuk referensi pribadi dan tujuan informasi.</p>\n      <h3>3. Skor Kompatibilitas</h3>\n      <p>Skor adalah indikator referensi yang dihitung berdasarkan kriteria layanan itu sendiri dan tidak menjamin atau memprediksi hasil hubungan.</p>\n      <h3>4. Hak Cipta</h3>\n      <p>Desain situs, susunan kata, struktur layanan, dan konten asli adalah milik MBTI MATCH kecuali dinyatakan lain.</p>\n      <h3>5. Perubahan Layanan</h3>\n      <p>Fitur atau konten dapat diubah atau dihentikan bila diperlukan untuk pengoperasian layanan.</p>\n    ",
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
    myMbti: "MBTI của tôi",
    partnerMbti: "MBTI của đối phương",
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
    preferencesEyebrow: "chỉ số ưa thích",
    preferencesTitle: "MBTI 4 Sự khác biệt về sở thích",
    preferencesDescription: "Mỗi sở thích không phải là tiêu chuẩn để xác định một con người, mà là một quan điểm xem xét các xu hướng có thể xuất hiện khác nhau trong một mối quan hệ.",
    preferenceEIName: "Hướng ngoại ↔ Hướng nội",
    preferenceEIDescription: "Những người thích hướng ngoại có thể có xu hướng sắp xếp suy nghĩ và tiếp thêm năng lượng bằng cách nói chuyện, trong khi những người thích hướng nội có thể dành thời gian một mình để suy nghĩ trước khi nói chuyện. Sự khác biệt có thể xuất hiện ở lượng thời gian các bạn dành để nói chuyện cùng nhau và cách mỗi người dành thời gian để nghỉ giải lao.",
    preferenceSNName: "Cảm nhận ↔ Trực giác",
    preferenceSNDescription: "Những người thích cảm giác có thể có xu hướng tập trung vào những sự kiện cụ thể và trải nghiệm hiện tại, trong khi những người thích trực giác có thể có xu hướng nói về những khả năng, ý tưởng và ý nghĩa trong tương lai. Ngay cả trong cùng một cuộc trò chuyện, thông tin chúng ta chú ý đến có thể khác nhau.",
    preferenceTFName: "Suy nghĩ ↔ Cảm giác",
    preferenceTFDescription: "Những người thích suy nghĩ có thể có xu hướng ưu tiên tính logic và các tiêu chuẩn nhất quán khi đưa ra quyết định hoặc trong các tình huống xung đột. Những người thích cảm xúc có thể coi tác động lên con người hoặc bối cảnh của các mối quan hệ là quan trọng và các tiêu chuẩn về những gì họ cho là quan trọng có thể khác nhau.",
    preferenceJPName: "Phán quyết ↔ Nhận thức",
    preferenceJPDescription: "Những người thích phán đoán có thể cảm thấy thoải mái với các kế hoạch và lịch trình, trong khi những người thích nhận thức có thể có nhiều khả năng để ngỏ các lựa chọn của mình tùy thuộc vào tình huống. Những sở thích khác nhau có thể phát sinh trong lối sống và lịch trình.",
    typesEyebrow: "16 loại MBTI",
    typesTitle: "16 loại MBTI",
    typesDescription: "Mở rộng các loại và xem xét xu hướng của từng loại. Thay vì mô tả hoặc định nghĩa đầy đủ về một cá nhân, các câu dưới đây giới thiệu các xu hướng sở thích có thể xuất hiện.",
    relationshipEyebrow: "quan điểm mối quan hệ",
    relationshipTitle: "Những khác biệt MBTI có thể xuất hiện trong các mối quan hệ",
    relationshipDescription: "Sự khác biệt về sở thích không phải là câu trả lời quyết định một mối quan hệ, nhưng có thể là điểm khởi đầu để hỏi thăm và tìm hiểu kinh nghiệm của nhau.",
    relationshipConversationTitle: "Sự khác biệt trong phong cách trò chuyện",
    relationshipConversationDescription: "Một người có thể sắp xếp suy nghĩ của mình bằng cách tiếp tục cuộc trò chuyện, trong khi người kia có thể thích suy nghĩ một mình rồi nói chuyện. Tốc độ của cuộc trò chuyện hoặc nhu cầu dành một chút thời gian để suy nghĩ có thể khác nhau.",
    relationshipEmotionTitle: "sự khác biệt trong biểu hiện cảm xúc",
    relationshipEmotionDescription: "Cách thức và tần suất thể hiện cảm xúc qua lời nói hoặc nét mặt có thể khác nhau ở mỗi người. Thay vì cho rằng chỉ vì bạn thể hiện ít hơn nên bạn có ít cảm xúc hơn, bạn có thể tìm ra cách thể hiện nào mà cả hai bạn đều cảm thấy thoải mái.",
    relationshipRhythmTitle: "Sự khác biệt trong nhịp sống",
    relationshipRhythmDescription: "Có thể có sự khác biệt trong cách bạn lên kế hoạch trước và quản lý lịch trình của mình cũng như mức độ bạn cảm thấy thoải mái với những lựa chọn tự phát. Bạn có thể tìm cách phân chia những gì cần quyết định cùng nhau và những gì nên chọn riêng lẻ.",
    relationshipDecisionTitle: "Sự khác biệt trong phong cách ra quyết định",
    relationshipDecisionDescription: "Một người có thể ưu tiên tính logic hoặc các tiêu chuẩn nhất quán, trong khi người kia có thể quan tâm nhiều hơn đến cảm xúc và tác động đến mối quan hệ. Cũng có thể đặt cả hai quan điểm lại với nhau và đưa ra quyết định.",
    relationshipCommonTitle: "Những điểm chung đến từ những xu hướng giống nhau",
    relationshipCommonDescription: "Việc chia sẻ những sở thích giống nhau có thể giúp các bạn cảm thấy thoải mái với phong cách trò chuyện hoặc nhịp sống quen thuộc, giúp các bạn dễ hiểu nhau hơn. Tuy nhiên, ngay cả khi sở thích giống nhau, trải nghiệm và nhu cầu của mỗi cá nhân có thể khác nhau.",
    relationshipComplementTitle: "Khả năng bổ sung từ các xu hướng khác nhau",
    relationshipComplementDescription: "Các sở thích khác nhau có thể mang lại những góc nhìn xa lạ hoặc những lựa chọn mới. Sự khác biệt không tự động trở thành lợi thế, nhưng khi bạn tìm hiểu phương pháp của nhau, có khả năng bạn sẽ phát hiện ra những điểm bổ sung cho nhau.",

    methodDetail1: "Chúng ta so sánh sở thích hướng ngoại hay hướng nội, cảm giác hay trực giác, suy nghĩ hay cảm giác, và phán xét hay nhận thức. Điểm này là một tài liệu tham khảo để xem bạn giống hay khác nhau như thế nào trong bốn sở thích này.",
    methodDetail2: "Chúng tôi xem xét những khác biệt có thể có trong giao tiếp, biểu hiện cảm xúc, nhịp điệu hàng ngày và việc ra quyết định. Điểm số không cho biết mối quan hệ sẽ thành công hay thất bại.",
    methodDetail3: "Những sở thích tương tự có thể tạo ra điểm chung thoải mái, trong khi những sở thích khác nhau có thể mang đến những quan điểm hoặc cơ hội mới để bổ sung cho nhau.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Điểm <br> tương thích được tính như thế nào?</h2>\n      <p>Điểm MBTI MATCH là một chỉ số tham chiếu dựa trên bốn khía cạnh ưu tiên của MBTI và một số đặc điểm liên quan đến mối quan hệ.</p>\n      <h3>01. Sự hài hòa ưu tiên - 40 điểm</h3>\n      <p>Chúng tôi so sánh E/I, S/N, T/F và J/P để khám phá những khác biệt cơ bản về sở thích.</p>\n      <h3>02. Điều phối mối quan hệ - 30 điểm</h3>\n      <p>Chúng tôi kiểm tra khả năng giao tiếp, biểu hiện cảm xúc, nhịp điệu hàng ngày và việc ra quyết định.</p>\n      <h3>03. Mối quan hệ Hóa học - 30 điểm</h3>\n      <p>Chúng tôi xem xét các xu hướng chung và khả năng bổ sung cho nhau thông qua các xu hướng khác nhau.</p>\n      <p>Điểm số là giá trị tham khảo để khám phá sở thích chứ không phải là dự đoán về sự thành công của mối quan hệ.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>MBTI là gì?</h2>\n      <p>MBTI là một công cụ phân loại tính cách được sử dụng để hiểu sở thích trong cách mọi người tiếp nhận thông tin, đưa ra đánh giá và tiếp cận cuộc sống.</p>\n      <p>Bốn chiều ưu tiên kết hợp lại tạo thành 16 loại.</p>\n      <h3>E/I – Hướng năng lượng</h3>\n      <p>E và tôi mô tả những sở thích liên quan đến năng lượng và sự tương tác với thế giới bên ngoài.</p>\n      <h3>S/N — Thông tin</h3>\n      <p>S và N mô tả các sở thích về cách thông tin được chú ý và diễn giải.</p>\n      <h3>T/F — Tiêu chí quyết định</h3>\n      <p>T và F mô tả sở thích trong các tiêu chí mà mọi người xem xét khi đưa ra quyết định.</p>\n      <h3>J/P — Phong Cách Sống</h3>\n      <p>J và P mô tả sở thích về cách mọi người tổ chức và phản ứng với môi trường bên ngoài của họ.</p>\n      <h3>Sử dụng MBTI trong các mối quan hệ</h3>\n      <p>MBTI không phải là một quy tắc cố định mô tả đầy đủ về một con người. Những người cùng loại có thể có những trải nghiệm và giá trị khác nhau.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Những điều cần biết về khả năng tương thích <br> MBTI</h2>\n      <h3>Sự khác biệt không hẳn là xấu.</h3>\n      <p>Những sở thích khác nhau có thể tạo ra xích mích, nhưng chúng cũng có thể đưa ra những quan điểm và điểm mạnh bổ sung cho nhau.</p>\n      <h3>Giống nhau không đảm bảo khả năng tương thích.</h3>\n      <p>Những sở thích tương tự có thể giúp hiểu nhau dễ dàng hơn, nhưng mọi người cũng có thể chia sẻ những hạn chế tương tự trong một số trường hợp nhất định.</p>\n      <h3>Sự hiểu biết quan trọng hơn điểm số.</h3>\n      <p>Điểm MBTI MATCH không phải là thước đo sự thành công của mối quan hệ.</p>\n      <h3>Sự khác biệt cá nhân tồn tại.</h3>\n      <p>Ngay cả những người có cùng kiểu MBTI cũng có thể có những trải nghiệm, giá trị và phong cách quan hệ khác nhau.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Chính sách quyền riêng tư</h2>\n      <h3>1. Thu thập thông tin cá nhân</h3>\n      <p>MBTI MATCH chủ trương không trực tiếp thu thập thông tin cá nhân không cần thiết trong quá trình sử dụng dịch vụ thông thường.</p>\n      <h3>2. Sử dụng thông tin</h3>\n      <p>Thông tin được chọn chỉ được sử dụng để cung cấp dịch vụ và hiển thị kết quả tương hợp.</p>\n      <h3>3. Cookie và quảng cáo</h3>\n      <p>Dịch vụ có thể sử dụng các dịch vụ quảng cáo như Google AdSense. Cookie có thể được sử dụng trong quá trình cung cấp quảng cáo.</p>\n      <h3>4. Cung cấp thông tin cho bên thứ ba</h3>\n      <p>Thông tin cá nhân không được bán hoặc cung cấp cho bên thứ ba, trừ trường hợp pháp luật yêu cầu.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Điều khoản sử dụng</h2>\n      <h3>1. Mục đích dịch vụ</h3>\n      <p>MBTI MATCH cung cấp nội dung tham khảo và công cụ tính toán khả năng tương thích dựa trên sở thích MBTI của hai người.</p>\n      <h3>2. Sử dụng Dịch vụ</h3>\n      <p>Dịch vụ này có thể được sử dụng cho mục đích tham khảo cá nhân và thông tin.</p>\n      <h3>3. Điểm tương thích</h3>\n      <p>Điểm số là chỉ số tham chiếu được tính toán theo tiêu chí riêng của dịch vụ và không đảm bảo hay dự đoán kết quả của mối quan hệ.</p>\n      <h3>4. Bản quyền</h3>\n      <p>Thiết kế, từ ngữ, cấu trúc dịch vụ và nội dung gốc của trang web thuộc về MBTI MATCH trừ khi có quy định khác.</p>\n      <h3>5. Thay đổi dịch vụ</h3>\n      <p>Các tính năng hoặc nội dung có thể được thay đổi hoặc ngừng sử dụng khi cần thiết cho hoạt động dịch vụ.</p>\n    ",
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
    myMbti: "Benim MBTI Tipim",
    partnerMbti: "Partnerimin MBTI Tipi",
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
    preferencesEyebrow: "tercih edilen gösterge",
    preferencesTitle: "MBTI 4 Tercih Farkları",
    preferencesDescription: "Her tercih, kişiyi belirlemeye yönelik bir standart değil, daha ziyade bir ilişkide farklı şekilde ortaya çıkabilecek eğilimleri inceleyen bir bakış açısıdır.",
    preferenceEIName: "Dışa Dönüklük ↔ İçe Dönüklük",
    preferenceEIDescription: "Dışadönüklüğü tercih eden kişiler düşüncelerini organize etme ve konuşarak enerji kazanma eğilimindeyken, içe dönük olmayı tercih eden kişiler konuşmadan önce düşünmek için yalnız vakit geçirme eğiliminde olabilirler. Birlikte konuşmaya ne kadar zaman ayırdığınız ve her birinizin mola vermek için nasıl zaman ayırdığı konusunda farklılıklar ortaya çıkabilir.",
    preferenceSNName: "Algılama ↔ Sezgi",
    preferenceSNDescription: "Duyguları tercih eden insanlar somut gerçeklere ve mevcut deneyimlere odaklanma eğilimindeyken, sezgiyi tercih eden insanlar olasılıklar, fikirler ve gelecekteki anlamlar hakkında konuşma eğiliminde olabilir. Aynı konuşmada bile dikkat ettiğimiz bilgiler farklılık gösterebilir.",
    preferenceTFName: "Düşünmek ↔ Hissetmek",
    preferenceTFDescription: "Düşünmeyi tercih eden insanlar, karar verirken veya çatışma durumlarında mantığa ve tutarlı standartlara öncelik verme eğiliminde olabilirler. Duyguları tercih eden kişiler, insanlar üzerindeki etkiyi veya ilişkilerin bağlamını önemli görebilir ve önemli gördüklerine ilişkin standartlar farklılık gösterebilir.",
    preferenceJPName: "Yargı ↔ Algı",
    preferenceJPDescription: "Yargılamayı tercih eden kişiler plan ve programlardan memnun olabilirken, farkındalığı tercih eden kişilerin duruma bağlı olarak seçeneklerini açık tutma olasılıkları daha yüksek olabilir. Yaşam tarzı ve planlamada farklı tercihler ortaya çıkabilir.",
    typesEyebrow: "16 MBTI Türü",
    typesTitle: "16 MBTI Türü",
    typesDescription: "Türleri genişletin ve her türün eğilimlerine bakın. Aşağıdaki cümleler bir kişiyi tam olarak tanımlamak veya tanımlamak yerine, ortaya çıkabilecek tercihlerdeki eğilimleri ortaya koymaktadır.",
    relationshipEyebrow: "ilişki perspektifi",
    relationshipTitle: "İlişkilerde ortaya çıkabilecek MBTI farklılıkları",
    relationshipDescription: "Tercihlerdeki farklılıklar ilişkiyi belirleyen yanıt değildir ancak birbirlerinin deneyimlerini sormak ve anlamak için bir başlangıç ​​noktası olabilir.",
    relationshipConversationTitle: "Konuşma tarzındaki farklılıklar",
    relationshipConversationDescription: "Bir kişi konuşmayı sürdürerek düşüncelerini düzenleyebilirken, diğer kişi tek başına düşünüp sonra konuşmayı tercih edebilir. Konuşmanın hızı veya düşünmek için birkaç dakikaya ihtiyaç duyulması değişebilir.",
    relationshipEmotionTitle: "duygusal ifadedeki farklılıklar",
    relationshipEmotionDescription: "Duyguların kelimelerle veya yüz ifadeleriyle ifade edilme şekli ve sıklığı kişiden kişiye farklılık gösterebilir. Daha az ifade ettiğiniz için daha az duyguya sahip olduğunuzu varsaymak yerine, ikinizin de hangi ifade tarzında kendinizi rahat hissettiğinizi öğrenebilirsiniz.",
    relationshipRhythmTitle: "Yaşam Ritimindeki Farklılıklar",
    relationshipRhythmDescription: "İleriyi nasıl planladığınız, programınızı nasıl yönettiğiniz ve spontane seçimler konusunda ne kadar rahat hissettiğiniz konusunda farklılıklar olabilir. Neye birlikte karar vereceğinizi ve neyi bireysel olarak seçeceğinizi ayırmanın yollarını bulabilirsiniz.",
    relationshipDecisionTitle: "Karar verme stilindeki farklılıklar",
    relationshipDecisionDescription: "Bir kişi mantığa veya tutarlı standartlara öncelik verirken diğeri duygularla ve bunun ilişki üzerindeki etkisiyle daha fazla ilgileniyor olabilir. Her iki bakış açısını bir araya getirip bir karar vermek de mümkündür.",
    relationshipCommonTitle: "Benzer eğilimlerden kaynaklanan ortak noktalar",
    relationshipCommonDescription: "Benzer tercihleri paylaşmak, tanıdık bir konuşma tarzı veya yaşam ritmi konusunda kendinizi rahat hissetmenize yardımcı olabilir ve birbirinizi anlamanızı kolaylaştırabilir. Ancak tercihler aynı olsa bile bireysel deneyimler ve ihtiyaçlar farklılık gösterebilir.",
    relationshipComplementTitle: "Farklı eğilimlerden tamamlama imkanı",
    relationshipComplementDescription: "Farklı tercihler, alışılmadık bakış açıları veya yeni seçenekler sağlayabilir. Farklılıklar otomatik olarak avantaja dönüşmez, ancak birbirinizin yöntemlerini tanıdıkça tamamlayıcılıkları keşfetme olasılığınız da vardır.",

    methodDetail1: "Dışa dönüklük veya içe dönüklük, algılama veya sezgi, düşünme veya hissetme ve yargılama veya algılama tercihlerini karşılaştırırız. Bu puan, bu dört tercihte ne kadar benzer veya farklı olduğunuzu görmek için bir referanstır.",
    methodDetail2: "İletişim, duygusal ifade, günlük ritimler ve karar vermedeki olası farklılıkları göz önünde bulunduruyoruz. Puan bir ilişkinin başarılı mı yoksa başarısız mı olacağını göstermez.",
    methodDetail3: "Benzer tercihler rahat bir ortak zemin oluşturabilirken, farklı tercihler birbirini tamamlayacak yeni bakış açıları veya fırsatlar sunabilir.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Uyumluluk <br> puanı nasıl hesaplanır?</h2>\n      <p>MBTI MATCH puanı, dört MBTI tercih boyutuna ve ilişkiyle ilgili çeşitli özelliklere dayanan bir referans göstergesidir.</p>\n      <h3>01. Tercih Uyumu — 40 puan</h3>\n      <p>Temel tercih farklılıklarını keşfetmek için E/I, S/N, T/F ve J/P'yi karşılaştırıyoruz.</p>\n      <h3>02. İlişki Koordinasyonu - 30 puan</h3>\n      <p>İletişimi, duygusal ifadeyi, günlük ritmi ve karar vermeyi inceliyoruz.</p>\n      <h3>03. İlişki Kimyası – 30 puan</h3>\n      <p>Ortak eğilimleri ve farklı eğilimlerle birbirini tamamlama olasılığını değerlendiriyoruz.</p>\n      <p>Puan, ilişki başarısının bir tahmini değil, tercihleri ​​keşfetmeye yönelik bir referans değeridir.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>MBTI nedir?</h2>\n      <p>MBTI, insanların bilgiyi nasıl aldıklarına, nasıl yargıda bulunduklarına ve hayata nasıl yaklaştıklarına ilişkin tercihleri ​​anlamak için kullanılan bir kişilik tipi aracıdır.</p>\n      <p>Dört tercih boyutu birleşerek 16 tür oluşturur.</p>\n      <h3>E / I — Enerji Yönü</h3>\n      <p>E ve ben enerji ve dış dünyayla etkileşimle ilgili tercihleri açıklıyoruz.</p>\n      <h3>S/N — Bilgi</h3>\n      <p>S ve N, bilginin nasıl fark edildiği ve yorumlandığına ilişkin tercihleri ​​tanımlar.</p>\n      <h3>T / F — Karar Kriterleri</h3>\n      <p>T ve F, insanların karar verirken dikkate aldıkları kriterlerdeki tercihleri tanımlar.</p>\n      <h3>J / P — Yaşam Tarzı</h3>\n      <p>J ve P, insanların dış çevrelerini nasıl organize ettikleri ve bunlara nasıl tepki verdiklerine ilişkin tercihleri tanımlar.</p>\n      <h3>MBTI'yi ilişkilerde kullanma</h3>\n      <p>MBTI, bir kişiyi tamamen tanımlayan sabit bir kural değildir. Aynı türden insanlar farklı deneyimlere ve değerlere sahip olabilir.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2><br> MBTI uyumluluğu hakkında bilinmesi gerekenler</h2>\n      <h3>Farklılıklar mutlaka kötü değildir.</h3>\n      <p>Farklı tercihler sürtüşme yaratabilir ancak aynı zamanda birbirini tamamlayan bakış açıları ve güçlü yönleri de ortaya çıkarabilir.</p>\n      <h3>Benzer olmak uyumluluğu garanti etmez.</h3>\n      <p>Benzer tercihler anlamayı kolaylaştırabilir ancak insanlar belirli durumlarda benzer sınırlamaları da paylaşabilirler.</p>\n      <h3>Anlamak puandan daha önemlidir.</h3>\n      <p>MBTI MATCH puanı ilişki başarısının bir ölçüsü değildir.</p>\n      <h3>Bireysel farklılıklar mevcuttur.</h3>\n      <p>Aynı MBTI tipine sahip kişiler bile farklı deneyimlere, değerlere ve ilişki tarzlarına sahip olabilir.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Gizlilik Politikası</h2>\n      <h3>1. Kişisel bilgilerin toplanması</h3>\n      <p>MBTI MATCH, hizmetin normal kullanımı sırasında gereksiz kişisel bilgileri doğrudan toplamamayı ilke edinir.</p>\n      <h3>2. Bilgilerin kullanımı</h3>\n      <p>Seçilen bilgiler yalnızca hizmeti sunmak ve uyumluluk sonuçlarını göstermek için kullanılır.</p>\n      <h3>3. Çerezler ve reklam</h3>\n      <p>Hizmet, Google AdSense gibi reklam hizmetlerinden yararlanabilir. Reklam hizmetleri kapsamında çerezler kullanılabilir.</p>\n      <h3>4. Üçüncü taraflarla paylaşım</h3>\n      <p>Kişisel bilgiler, yasaların gerektirdiği durumlar dışında üçüncü taraflara satılmaz veya verilmez.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Kullanım Koşulları</h2>\n      <h3>1. Hizmetin Amacı</h3>\n      <p>MBTI MATCH, iki kişinin MBTI tercihlerine göre referans içeriği ve uyumluluk hesaplayıcısı sağlar.</p>\n      <h3>2. Hizmetin Kullanımı</h3>\n      <p>Hizmet kişisel referans ve bilgilendirme amacıyla kullanılabilir.</p>\n      <h3>3. Uyumluluk Puanları</h3>\n      <p>Puanlar, hizmetin kendi kriterlerine göre hesaplanan referans göstergeleridir ve ilişki sonuçlarını garanti etmez veya tahmin etmez.</p>\n      <h3>4. Telif Hakkı</h3>\n      <p>Sitenin tasarımı, üslubu, hizmet yapısı ve özgün içeriği aksi belirtilmedikçe MBTI MATCH'e aittir.</p>\n      <h3>5. Hizmetteki Değişiklikler</h3>\n      <p>Hizmetin çalışması için gerekli olduğunda özellikler veya içerik değiştirilebilir veya durdurulabilir.</p>\n    ",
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
    myMbti: "Il mio MBTI",
    partnerMbti: "MBTI del partner",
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
    preferencesEyebrow: "indicatore preferito",
    preferencesTitle: "MBTI 4 Differenze di preferenza",
    preferencesDescription: "Ogni preferenza non è uno standard per determinare una persona, ma piuttosto una prospettiva che esamina le tendenze che possono apparire diversamente in una relazione.",
    preferenceEIName: "Estroversione ↔ Introversione",
    preferenceEIDescription: "Le persone che preferiscono l’estroversione tendono a organizzare i propri pensieri e ad acquisire energia parlando, mentre le persone che preferiscono l’introversione tendono a trascorrere del tempo da sole per pensare prima di parlare. Le differenze possono apparire nella quantità di tempo che trascorri a parlare insieme e nel modo in cui ciascuno di voi riserva il tempo per fare delle pause.",
    preferenceSNName: "Sensazione ↔ Intuizione",
    preferenceSNDescription: "Le persone che preferiscono la sensazione possono tendere a concentrarsi su fatti concreti ed esperienze attuali, mentre le persone che preferiscono l’intuizione possono tendere a parlare di possibilità, idee e significato futuro. Anche nella stessa conversazione, le informazioni a cui prestiamo attenzione possono differire.",
    preferenceTFName: "Pensare ↔ Sentire",
    preferenceTFDescription: "Le persone che preferiscono pensare possono tendere a dare priorità alla logica e agli standard coerenti quando prendono decisioni o in situazioni di conflitto. Le persone che preferiscono le emozioni possono considerare importante l’impatto sulle persone o sul contesto delle relazioni, e gli standard per ciò che considerano importante possono differire.",
    preferenceJPName: "Giudizio ↔ Percezione",
    preferenceJPDescription: "Le persone che preferiscono il giudizio potrebbero sentirsi a proprio agio con piani e programmi, mentre le persone che preferiscono la consapevolezza potrebbero essere più propense a mantenere aperte le proprie opzioni a seconda della situazione. Possono sorgere preferenze diverse nello stile di vita e nella programmazione.",
    typesEyebrow: "16 tipi di MBTI",
    typesTitle: "16 tipi di MBTI",
    typesDescription: "Espandi i tipi e osserva le tendenze di ciascun tipo. Piuttosto che descrivere o definire completamente un individuo, le frasi seguenti introducono tendenze nelle preferenze che potrebbero emergere.",
    relationshipEyebrow: "prospettiva relazionale",
    relationshipTitle: "Differenze MBTI che possono apparire nelle relazioni",
    relationshipDescription: "Le differenze di preferenze non sono la risposta che determina una relazione, ma possono essere un punto di partenza per chiedere e comprendere le reciproche esperienze.",
    relationshipConversationTitle: "Differenze nello stile di conversazione",
    relationshipConversationDescription: "Una persona potrebbe essere in grado di organizzare i propri pensieri continuando la conversazione, mentre l'altra persona potrebbe preferire pensare da sola e poi parlare. Il ritmo della conversazione o la necessità di qualche momento per pensare possono variare.",
    relationshipEmotionTitle: "differenze nell’espressione emotiva",
    relationshipEmotionDescription: "Il modo e la frequenza con cui le emozioni vengono espresse attraverso le parole o le espressioni facciali possono variare da persona a persona. Invece di dare per scontato che solo perché esprimi meno, provi meno emozioni, puoi scoprire con quale modo di espressione vi sentite entrambi a vostro agio.",
    relationshipRhythmTitle: "Differenze nel ritmo della vita",
    relationshipRhythmDescription: "Potrebbero esserci differenze nel modo in cui pianifichi in anticipo e gestisci il tuo programma e nel modo in cui ti senti a tuo agio con le scelte spontanee. Puoi trovare modi per dividere cosa decidere insieme e cosa scegliere individualmente.",
    relationshipDecisionTitle: "Differenze nello stile decisionale",
    relationshipDecisionDescription: "Una persona può dare priorità alla logica o a standard coerenti, mentre l’altra può essere più interessata alle emozioni e all’impatto sulla relazione. È anche possibile mettere insieme entrambe le prospettive e prendere una decisione.",
    relationshipCommonTitle: "Punti in comune che derivano da tendenze simili",
    relationshipCommonDescription: "Condividere preferenze simili può aiutarvi a sentirvi a vostro agio con uno stile di conversazione o un ritmo di vita familiare, rendendovi più semplice la comprensione reciproca. Tuttavia, anche se le preferenze sono le stesse, le esperienze e le esigenze individuali possono differire.",
    relationshipComplementTitle: "Possibilità di complementazione da diverse tendenze",
    relationshipComplementDescription: "Preferenze diverse possono fornire prospettive non familiari o nuove opzioni. Le differenze non diventano automaticamente vantaggi, ma man mano che conoscete i metodi degli altri, c'è la possibilità che scopriate delle complementarità.",

    methodDetail1: "Confrontiamo le preferenze per estroversione o introversione, percezione o intuizione, pensiero o sentimento, giudizio o percezione. Questo punteggio è un riferimento per vedere quanto sei simile o diverso in queste quattro preferenze.",
    methodDetail2: "Consideriamo le possibili differenze nella comunicazione, nell'espressione emotiva, nei ritmi quotidiani e nel processo decisionale. Il punteggio non indica se una relazione avrà successo o fallirà.",
    methodDetail3: "Preferenze simili possono creare un comodo terreno comune, mentre preferenze diverse possono offrire nuove prospettive o opportunità per completarsi a vicenda.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Come viene calcolato il punteggio di compatibilità <br>?</h2>\n      <p>Il punteggio MBTI MATCH è un indicatore di riferimento basato su quattro dimensioni di preferenza MBTI e diverse caratteristiche legate alle relazioni.</p>\n      <h3>01. Armonia preferenziale — 40 punti</h3>\n      <p>Confrontiamo E/I, S/N, T/F e J/P per esplorare le differenze di preferenza di base.</p>\n      <h3>02. Coordinazione delle relazioni - 30 punti</h3>\n      <p>Esaminiamo la comunicazione, l'espressione emotiva, il ritmo quotidiano e il processo decisionale.</p>\n      <h3>03. Chimica delle relazioni - 30 punti</h3>\n      <p>Consideriamo le tendenze condivise e la possibilità di completarsi a vicenda attraverso tendenze diverse.</p>\n      <p>Il punteggio è un valore di riferimento per esplorare le preferenze, non una previsione del successo della relazione.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>Cos'è l'MBTI?</h2>\n      <p>MBTI è uno strumento di tipo personalità utilizzato per comprendere le preferenze nel modo in cui le persone acquisiscono informazioni, esprimono giudizi e affrontano la vita.</p>\n      <p>Quattro dimensioni di preferenza si combinano per formare 16 tipi.</p>\n      <h3>E/I: Direzione dell'Energia</h3>\n      <p>E ed io descriviamo le preferenze legate all'energia e all'interazione con il mondo esterno.</p>\n      <h3>S/N: informazioni</h3>\n      <p>S e N descrivono le preferenze nel modo in cui le informazioni vengono notate e interpretate.</p>\n      <h3>T / F — Criteri decisionali</h3>\n      <p>T e F descrivono le preferenze nei criteri che le persone considerano quando prendono decisioni.</p>\n      <h3>J/P — Stile di vita</h3>\n      <p>J e P descrivono le preferenze nel modo in cui le persone si organizzano e rispondono al loro ambiente esterno.</p>\n      <h3>Utilizzo di MBTI nelle relazioni</h3>\n      <p>MBTI non è una regola fissa che descrive completamente una persona. Persone dello stesso tipo possono avere esperienze e valori diversi.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Cose da sapere sulla compatibilità di <br> MBTI</h2>\n      <h3>Le differenze non sono necessariamente negative.</h3>\n      <p>Preferenze diverse possono creare attriti, ma possono anche introdurre prospettive e punti di forza che si completano a vicenda.</p>\n      <h3>Essere simili non garantisce la compatibilità.</h3>\n      <p>Preferenze simili possono facilitare la comprensione, ma le persone possono anche condividere limitazioni simili in determinate situazioni.</p>\n      <h3>La comprensione conta più del punteggio.</h3>\n      <p>Il punteggio MBTI MATCH non è una misura del successo della relazione.</p>\n      <h3>Esistono differenze individuali.</h3>\n      <p>Anche le persone con lo stesso tipo MBTI possono avere esperienze, valori e stili di relazione diversi.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Informativa sulla privacy</h2>\n      <h3>1. Raccolta dei dati personali</h3>\n      <p>MBTI MATCH si impegna a non raccogliere direttamente dati personali non necessari durante il normale utilizzo del servizio.</p>\n      <h3>2. Utilizzo dei dati</h3>\n      <p>Le informazioni selezionate vengono utilizzate esclusivamente per fornire il servizio e mostrare i risultati di compatibilità.</p>\n      <h3>3. Cookie e pubblicità</h3>\n      <p>Il servizio può utilizzare piattaforme pubblicitarie come Google AdSense. Nell'ambito di tali servizi possono essere utilizzati cookie.</p>\n      <h3>4. Comunicazione a terzi</h3>\n      <p>I dati personali non vengono venduti né comunicati a terzi, salvo quando previsto dalla legge.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Condizioni d'uso</h2>\n      <h3>1. Scopo del servizio</h3>\n      <p>MBTI MATCH fornisce contenuti di riferimento e un calcolatore di compatibilità basato sulle preferenze MBTI di due persone.</p>\n      <h3>2. Utilizzo del Servizio</h3>\n      <p>Il servizio può essere utilizzato per riferimento personale e scopi informativi.</p>\n      <h3>3. Punteggi di compatibilità</h3>\n      <p>I punteggi sono indicatori di riferimento calcolati secondo i criteri propri del servizio e non garantiscono né prevedono l'esito della relazione.</p>\n      <h3>4. Diritto d'autore</h3>\n      <p>Il design, la formulazione, la struttura dei servizi e il contenuto originale del sito appartengono a MBTI MATCH se non diversamente specificato.</p>\n      <h3>5. Modifiche al Servizio</h3>\n      <p>Funzionalità o contenuti possono essere modificati o interrotti quando necessario per il funzionamento del servizio.</p>\n    ",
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
    myMbti: "Мой тип MBTI",
    partnerMbti: "Тип MBTI партнёра",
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
    preferencesEyebrow: "предпочтительный индикатор",
    preferencesTitle: "Различия в предпочтениях MBTI 4",
    preferencesDescription: "Каждое предпочтение — это не стандарт для определения человека, а скорее точка зрения, изучающая тенденции, которые могут по-разному проявляться в отношениях.",
    preferenceEIName: "Экстраверсия ↔ Интроверсия",
    preferenceEIDescription: "Люди, предпочитающие экстраверсию, склонны организовывать свои мысли и набираться энергии, разговаривая, в то время как люди, предпочитающие интроверсию, склонны проводить время в одиночестве, чтобы подумать, прежде чем говорить. Различия могут проявляться в том, сколько времени вы проводите за разговорами вместе и как каждый из вас выделяет время для перерывов.",
    preferenceSNName: "Ощущение ↔ Интуиция",
    preferenceSNDescription: "Люди, предпочитающие ощущения, могут иметь тенденцию сосредотачиваться на конкретных фактах и текущем опыте, в то время как люди, предпочитающие интуицию, могут иметь тенденцию говорить о возможностях, идеях и будущем значении. Даже в одном и том же разговоре информация, на которую мы обращаем внимание, может отличаться.",
    preferenceTFName: "Мышление ↔ Чувство",
    preferenceTFDescription: "Люди, которые предпочитают думать, могут иметь тенденцию отдавать предпочтение логике и последовательным стандартам при принятии решений или в конфликтных ситуациях. Люди, предпочитающие эмоции, могут считать важным влияние на людей или контекст отношений, а стандарты того, что они считают важным, могут различаться.",
    preferenceJPName: "Суждение ↔ Восприятие",
    preferenceJPDescription: "Людям, предпочитающим суждение, могут быть комфортны планы и графики, в то время как люди, предпочитающие осознанность, с большей вероятностью сохранят свои варианты открытыми в зависимости от ситуации. В образе жизни и графике могут возникнуть разные предпочтения.",
    typesEyebrow: "16 типов MBTI",
    typesTitle: "16 типов MBTI",
    typesDescription: "Раскройте типы и посмотрите на тенденции каждого типа. Вместо того, чтобы полностью описать или определить личность, приведенные ниже предложения представляют тенденции в предпочтениях, которые могут возникнуть.",
    relationshipEyebrow: "перспектива отношений",
    relationshipTitle: "Различия MBTI, которые могут возникнуть во взаимоотношениях",
    relationshipDescription: "Различия в предпочтениях не являются ответом, определяющим отношения, но могут стать отправной точкой для расспроса и понимания опыта друг друга.",
    relationshipConversationTitle: "Различия в стиле разговора",
    relationshipConversationDescription: "Один человек может организовать свои мысли, продолжая разговор, в то время как другой может предпочесть подумать в одиночестве, а затем поговорить. Темп разговора или потребность в нескольких моментах для размышления могут различаться.",
    relationshipEmotionTitle: "различия в эмоциональном выражении",
    relationshipEmotionDescription: "Способ и частота выражения эмоций с помощью слов или выражений лица могут варьироваться от человека к человеку. Вместо того, чтобы предполагать, что из-за того, что вы меньше выражаете, у вас меньше эмоций, вы можете выяснить, какой способ выражения вам обоим комфортен.",
    relationshipRhythmTitle: "Различия в жизненном ритме",
    relationshipRhythmDescription: "Могут быть различия в том, как вы планируете заранее и управляете своим графиком, а также в том, насколько комфортно вы себя чувствуете, делая спонтанный выбор. Вы можете найти способы разделить то, что решать вместе, а что выбирать индивидуально.",
    relationshipDecisionTitle: "Различия в стиле принятия решений",
    relationshipDecisionDescription: "Один человек может отдавать предпочтение логике или последовательным стандартам, в то время как другой может быть больше озабочен эмоциями и их влиянием на отношения. Также возможно соединить обе точки зрения и принять решение.",
    relationshipCommonTitle: "Общности, проистекающие из схожих тенденций",
    relationshipCommonDescription: "Общие предпочтения могут помочь вам чувствовать себя комфортно в знакомом стиле разговора или ритме жизни, что облегчит вам понимание друг друга. Однако даже если предпочтения одинаковы, индивидуальный опыт и потребности могут различаться.",
    relationshipComplementTitle: "Возможность дополнения из разных тенденций",
    relationshipComplementDescription: "Различные предпочтения могут открыть незнакомые перспективы или новые возможности. Различия не становятся автоматически преимуществами, но по мере того, как вы знакомитесь с методами друг друга, есть вероятность, что вы обнаружите взаимодополняемость.",

    methodDetail1: "Мы сравниваем предпочтения экстраверсии и интроверсии, ощущений и интуиции, мышления и чувств, суждения и восприятия. Этот балл позволяет увидеть, насколько вы похожи или различаетесь по этим четырем предпочтениям.",
    methodDetail2: "Мы учитываем возможные различия в общении, эмоциональном выражении, ежедневных ритмах и принятии решений. Оценка не указывает, будут ли отношения успешными или неудачными.",
    methodDetail3: "Сходные предпочтения могут создать удобную общую почву, в то время как разные предпочтения могут предлагать новые перспективы или возможности, дополняющие друг друга.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Как рассчитывается оценка совместимости <br>?</h2>\n      <p>Показатель MBTI MATCH представляет собой эталонный показатель, основанный на четырех параметрах предпочтений MBTI и нескольких характеристиках, связанных с взаимоотношениями.</p>\n      <h3>01. Предпочтение Гармония — 40 баллов</h3>\n      <p>Мы сравниваем E/I, S/N, T/F и J/P, чтобы изучить основные различия в предпочтениях.</p>\n      <h3>02. Координация взаимоотношений — 30 баллов.</h3>\n      <p>Мы изучаем общение, эмоциональное выражение, ежедневный ритм и принятие решений.</p>\n      <h3>03. Химия отношений — 30 баллов.</h3>\n      <p>Мы рассматриваем общие тенденции и возможность дополнения друг друга посредством различных тенденций.</p>\n      <p>Оценка является эталонным значением для изучения предпочтений, а не прогнозом успеха отношений.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>Что такое МБТИ?</h2>\n      <p>MBTI — это инструмент типа личности, используемый для понимания предпочтений в том, как люди воспринимают информацию, выносят суждения и подходят к жизни.</p>\n      <p>Четыре параметра предпочтений в совокупности образуют 16 типов.</p>\n      <h3>Э/И — Энергетическое направление</h3>\n      <p>Мы с Э описываем предпочтения, связанные с энергетикой и взаимодействием с внешним миром.</p>\n      <h3>С/Н — Информация</h3>\n      <p>S и N описывают предпочтения в том, как информация воспринимается и интерпретируется.</p>\n      <h3>Т/Ф — Критерии принятия решения</h3>\n      <p>T и F описывают предпочтения в критериях, которые люди учитывают при принятии решений.</p>\n      <h3>Ж/П — Образ жизни</h3>\n      <p>J и P описывают предпочтения в том, как люди организуют свою внешнюю среду и реагируют на нее.</p>\n      <h3>Использование MBTI в отношениях</h3>\n      <p>MBTI не является фиксированным правилом, полностью описывающим человека. Люди одного и того же типа могут иметь разный опыт и ценности.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Что нужно знать о совместимости <br> MBTI</h2>\n      <h3>Различия не обязательно плохи.</h3>\n      <p>Различные предпочтения могут создавать разногласия, но они также могут привнести точки зрения и сильные стороны, которые дополняют друг друга.</p>\n      <h3>Сходство не гарантирует совместимости.</h3>\n      <p>Сходные предпочтения могут облегчить понимание, но в определенных ситуациях люди также могут иметь схожие ограничения.</p>\n      <h3>Понимание важнее, чем оценка.</h3>\n      <p>Оценка MBTI MATCH не является показателем успеха отношений.</p>\n      <h3>Существуют индивидуальные различия.</h3>\n      <p>Даже люди с одним и тем же типом MBTI могут иметь разный опыт, ценности и стили отношений.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Политика конфиденциальности</h2>\n      <h3>1. Сбор персональных данных</h3>\n      <p>MBTI MATCH придерживается принципа не собирать напрямую ненужные персональные данные при обычном использовании сервиса.</p>\n      <h3>2. Использование данных</h3>\n      <p>Выбранная информация используется только для предоставления сервиса и отображения результатов совместимости.</p>\n      <h3>3. Файлы cookie и реклама</h3>\n      <p>Сервис может использовать рекламные службы, например Google AdSense. В рамках таких служб могут использоваться файлы cookie.</p>\n      <h3>4. Передача третьим лицам</h3>\n      <p>Персональные данные не продаются и не передаются третьим лицам, кроме случаев, предусмотренных законом.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Условия использования</h2>\n      <h3>1. Цель обслуживания</h3>\n      <p>MBTI MATCH предоставляет справочный контент и калькулятор совместимости, основанный на предпочтениях MBTI двух человек.</p>\n      <h3>2. Использование Сервиса</h3>\n      <p>Сервис может использоваться в личных справочных и информационных целях.</p>\n      <h3>3. Оценка совместимости</h3>\n      <p>Баллы являются эталонными показателями, рассчитываемыми в соответствии с собственными критериями службы и не гарантируют и не предсказывают результаты отношений.</p>\n      <h3>4. Авторские права</h3>\n      <p>Дизайн, формулировка, структура услуг и оригинальное содержание сайта принадлежат MBTI MATCH, если не указано иное.</p>\n      <h3>5. Изменения в Сервисе</h3>\n      <p>Функции или контент могут быть изменены или прекращены, когда это необходимо для работы службы.</p>\n    ",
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
    myMbti: "Mijn MBTI",
    partnerMbti: "MBTI van mijn partner",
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
    preferencesEyebrow: "voorkeursindicator",
    preferencesTitle: "MBTI 4 Voorkeursverschillen",
    preferencesDescription: "Elke voorkeur is geen maatstaf voor het bepalen van een persoon, maar eerder een perspectief dat tendensen onderzoekt die in een relatie anders kunnen voorkomen.",
    preferenceEIName: "Extraversie ↔ Introversie",
    preferenceEIDescription: "Mensen die de voorkeur geven aan extraversie hebben de neiging hun gedachten te ordenen en energie te krijgen door te praten, terwijl mensen die de voorkeur geven aan introversie de neiging hebben om tijd alleen door te brengen om na te denken voordat ze praten. Er kunnen verschillen optreden in de hoeveelheid tijd die u samen doorbrengt en de tijd die u vrijmaakt voor pauzes.",
    preferenceSNName: "Zintuiglijk ↔ Intuïtief",
    preferenceSNDescription: "Mensen die de voorkeur geven aan sensatie hebben de neiging zich te concentreren op concrete feiten en actuele ervaringen, terwijl mensen die de voorkeur geven aan intuïtie de neiging hebben om te praten over mogelijkheden, ideeën en toekomstige betekenis. Zelfs in hetzelfde gesprek kan de informatie waar we op letten verschillen.",
    preferenceTFName: "Denken ↔ Voelen",
    preferenceTFDescription: "Mensen die liever nadenken, kunnen de neiging hebben om logica en consistente normen voorrang te geven bij het nemen van beslissingen of in conflictsituaties. Mensen die de voorkeur geven aan emoties kunnen de impact op mensen of de context van relaties als belangrijk beschouwen, en de normen voor wat zij belangrijk vinden kunnen verschillen.",
    preferenceJPName: "Oordeel ↔ Perceptie",
    preferenceJPDescription: "Mensen die de voorkeur geven aan oordeelsvermogen, kunnen zich op hun gemak voelen met plannen en schema's, terwijl mensen die de voorkeur geven aan bewustzijn, afhankelijk van de situatie eerder geneigd zijn hun opties open te houden. Er kunnen verschillende voorkeuren ontstaan ​​op het gebied van levensstijl en planning.",
    typesEyebrow: "16 MBTI-typen",
    typesTitle: "16 MBTI-typen",
    typesDescription: "Breid de typen uit en kijk naar de tendensen van elk type. In plaats van een individu volledig te beschrijven of te definiëren, introduceren de onderstaande zinnen trends in de voorkeuren die zich kunnen voordoen.",
    relationshipEyebrow: "relatie perspectief",
    relationshipTitle: "MBTI-verschillen die in relaties kunnen voorkomen",
    relationshipDescription: "Verschillen in voorkeuren zijn niet het antwoord dat een relatie bepaalt, maar kunnen een startpunt zijn om elkaars ervaringen te vragen en te begrijpen.",
    relationshipConversationTitle: "Verschillen in gespreksstijl",
    relationshipConversationDescription: "De ene persoon kan zijn gedachten misschien ordenen door het gesprek voort te zetten, terwijl de andere persoon er misschien de voorkeur aan geeft alleen na te denken en dan te praten. Het tempo van het gesprek of de behoefte aan een paar momenten om na te denken kan variëren.",
    relationshipEmotionTitle: "verschillen in emotionele expressie",
    relationshipEmotionDescription: "De manier en frequentie waarmee emoties worden uitgedrukt door middel van woorden of gezichtsuitdrukkingen kan van persoon tot persoon verschillen. In plaats van aan te nemen dat je, alleen omdat je minder uitdrukt, minder emoties hebt, kun je erachter komen bij welke manier van uiten jullie je allebei prettig voelen.",
    relationshipRhythmTitle: "Verschillen in levensritme",
    relationshipRhythmDescription: "Er kunnen verschillen zijn in de manier waarop u vooruit plant en uw planning beheert, en in de mate waarin u zich op uw gemak voelt bij spontane keuzes. U kunt manieren vinden om te verdelen wat u samen moet beslissen en wat u individueel moet kiezen.",
    relationshipDecisionTitle: "Verschillen in besluitvormingsstijl",
    relationshipDecisionDescription: "De één geeft misschien de voorkeur aan logica of consistente normen, terwijl de ander zich meer bezighoudt met emoties en de impact op de relatie. Het is ook mogelijk om beide perspectieven samen te brengen en een beslissing te nemen.",
    relationshipCommonTitle: "Gemeenschappelijkheden die voortkomen uit vergelijkbare tendensen",
    relationshipCommonDescription: "Het delen van vergelijkbare voorkeuren kan ervoor zorgen dat u zich op uw gemak voelt bij een vertrouwde gespreksstijl of levensritme, waardoor u elkaar gemakkelijker kunt begrijpen. Maar zelfs als de voorkeuren hetzelfde zijn, kunnen individuele ervaringen en behoeften verschillen.",
    relationshipComplementTitle: "Mogelijkheid tot aanvulling vanuit verschillende tendensen",
    relationshipComplementDescription: "Verschillende voorkeuren kunnen onbekende perspectieven of nieuwe opties bieden. Verschillen worden niet automatisch voordelen, maar naarmate je elkaars werkwijze leert kennen, bestaat de mogelijkheid dat je complementariteiten ontdekt.",

    methodDetail1: "We vergelijken voorkeuren voor extraversie of introversie, voelen of intuïtie, denken of voelen, en oordelen of waarnemen. Deze score is een referentie om te zien hoe vergelijkbaar of verschillend u bent in deze vier voorkeuren.",
    methodDetail2: "We houden rekening met mogelijke verschillen in communicatie, emotionele expressie, dagelijkse ritmes en besluitvorming. De score geeft niet aan of een relatie zal slagen of mislukken.",
    methodDetail3: "Soortgelijke voorkeuren kunnen een comfortabele gemeenschappelijke basis creëren, terwijl verschillende voorkeuren nieuwe perspectieven of mogelijkheden kunnen bieden om elkaar aan te vullen.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Hoe wordt de compatibiliteits-<br>-score berekend?</h2>\n      <p>De MBTI MATCH-score is een referentie-indicator gebaseerd op vier MBTI-voorkeursdimensies en verschillende relatiegerelateerde kenmerken.</p>\n      <h3>01. Voorkeur Harmonie — 40 punten</h3>\n      <p>We vergelijken E/I, S/N, T/F en J/P om fundamentele voorkeursverschillen te onderzoeken.</p>\n      <h3>02. Relatiecoördinatie — 30 punten</h3>\n      <p>We onderzoeken communicatie, emotionele expressie, dagritme en besluitvorming.</p>\n      <h3>03. Relatiechemie — 30 ptn</h3>\n      <p>We houden rekening met gedeelde tendensen en de mogelijkheid om elkaar via verschillende tendensen aan te vullen.</p>\n      <p>De score is een referentiewaarde voor het onderzoeken van voorkeuren, en geen voorspelling van het succes van een relatie.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>Wat is MBTI?</h2>\n      <p>MBTI is een persoonlijkheidsinstrument dat wordt gebruikt om voorkeuren te begrijpen in de manier waarop mensen informatie opnemen, oordelen vellen en het leven benaderen.</p>\n      <p>Vier voorkeursdimensies vormen samen 16 typen.</p>\n      <h3>E / I — Energierichting</h3>\n      <p>E en ik beschrijven voorkeuren met betrekking tot energie en interactie met de buitenwereld.</p>\n      <h3>S / N — Informatie</h3>\n      <p>S en N beschrijven voorkeuren in de manier waarop informatie wordt opgemerkt en geïnterpreteerd.</p>\n      <h3>T/F — Beslissingscriteria</h3>\n      <p>T en F beschrijven voorkeuren in de criteria die mensen in overweging nemen bij het nemen van beslissingen.</p>\n      <h3>J / P — Levensstijl</h3>\n      <p>J en P beschrijven voorkeuren in de manier waarop mensen hun externe omgeving organiseren en erop reageren.</p>\n      <h3>MBTI gebruiken in relaties</h3>\n      <p>MBTI is geen vaste regel die een persoon volledig beschrijft. Mensen van hetzelfde type kunnen verschillende ervaringen en waarden hebben.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Dingen die u moet weten over <br> MBTI-compatibiliteit</h2>\n      <h3>Verschillen zijn niet noodzakelijk slecht.</h3>\n      <p>Verschillende voorkeuren kunnen wrijving veroorzaken, maar ze kunnen ook perspectieven en sterke punten introduceren die elkaar aanvullen.</p>\n      <h3>Gelijkaardig zijn garandeert geen compatibiliteit.</h3>\n      <p>Soortgelijke voorkeuren kunnen het begrip gemakkelijker maken, maar mensen kunnen in bepaalde situaties ook soortgelijke beperkingen delen.</p>\n      <h3>Begrip is belangrijker dan de score.</h3>\n      <p>De MBTI MATCH-score is geen maatstaf voor het succes van relaties.</p>\n      <h3>Er bestaan ​​individuele verschillen.</h3>\n      <p>Zelfs mensen met hetzelfde MBTI-type kunnen verschillende ervaringen, waarden en relatiestijlen hebben.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Privacyverklaring</h2>\n      <h3>1. Verzameling van persoonsgegevens</h3>\n      <p>MBTI MATCH verzamelt tijdens normaal gebruik van de dienst in principe niet rechtstreeks onnodige persoonsgegevens.</p>\n      <h3>2. Gebruik van gegevens</h3>\n      <p>De geselecteerde gegevens worden alleen gebruikt om de dienst aan te bieden en compatibiliteitsresultaten weer te geven.</p>\n      <h3>3. Cookies en advertenties</h3>\n      <p>De dienst kan advertentiediensten zoals Google AdSense gebruiken. Daarbij kunnen cookies worden gebruikt.</p>\n      <h3>4. Verstrekking aan derden</h3>\n      <p>Persoonsgegevens worden niet aan derden verkocht of verstrekt, behalve wanneer de wet dit vereist.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Gebruiksvoorwaarden</h2>\n      <h3>1. Dienstdoel</h3>\n      <p>MBTI MATCH biedt referentie-inhoud en een compatibiliteitscalculator op basis van de MBTI-voorkeuren van twee mensen.</p>\n      <h3>2. Gebruik van de Dienst</h3>\n      <p>De dienst kan worden gebruikt voor persoonlijke referentie en informatieve doeleinden.</p>\n      <h3>3. Compatibiliteitsscores</h3>\n      <p>Scores zijn referentie-indicatoren die worden berekend volgens de eigen criteria van de dienst en garanderen of voorspellen geen relatie-resultaten.</p>\n      <h3>4. Auteursrecht</h3>\n      <p>Het ontwerp, de tekst, de servicestructuur en de originele inhoud van de site zijn eigendom van MBTI MATCH, tenzij anders vermeld.</p>\n      <h3>5. Wijzigingen in de Dienst</h3>\n      <p>Functies of inhoud kunnen worden gewijzigd of stopgezet wanneer dit nodig is voor de werking van de service.</p>\n    ",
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
    myMbti: "Moje MBTI",
    partnerMbti: "MBTI drugiej osoby",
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
    preferencesEyebrow: "preferowany wskaźnik",
    preferencesTitle: "MBTI 4 Różnice w preferencjach",
    preferencesDescription: "Każda preferencja nie jest standardem określania osoby, ale raczej perspektywą badającą tendencje, które mogą wyglądać inaczej w związku.",
    preferenceEIName: "Ekstrawersja ↔ Introwersja",
    preferenceEIDescription: "Osoby preferujące ekstrawersję mogą mieć tendencję do porządkowania swoich myśli i zdobywania energii poprzez rozmowę, podczas gdy osoby preferujące introwersję mogą mieć tendencję do spędzania czasu samotnie, aby pomyśleć przed rozmową. Różnice mogą pojawiać się w tym, ile czasu spędzacie na wspólnych rozmowach i w jaki sposób przeznaczacie czas na przerwy.",
    preferenceSNName: "Wyczuwanie ↔ Intuicja",
    preferenceSNDescription: "Osoby preferujące doznania mogą mieć tendencję do skupiania się na konkretnych faktach i bieżących doświadczeniach, podczas gdy osoby preferujące intuicję mogą mieć tendencję do mówienia o możliwościach, pomysłach i przyszłym znaczeniu. Nawet w tej samej rozmowie informacje, na które zwracamy uwagę, mogą się różnić.",
    preferenceTFName: "Myślenie ↔ Czucie",
    preferenceTFDescription: "Osoby, które wolą myśleć, mogą mieć tendencję do priorytetowego traktowania logiki i spójnych standardów podczas podejmowania decyzji lub w sytuacjach konfliktowych. Osoby preferujące emocje mogą uważać wpływ na ludzi lub kontekst relacji za ważny, a standardy dotyczące tego, co uważają za ważne, mogą się różnić.",
    preferenceJPName: "Osąd ↔ Percepcja",
    preferenceJPDescription: "Osoby, które wolą osądzać, mogą czuć się komfortowo z planami i harmonogramami, podczas gdy osoby preferujące świadomość mogą częściej zachować otwarte opcje w zależności od sytuacji. Mogą pojawić się różne preferencje dotyczące stylu życia i harmonogramu.",
    typesEyebrow: "16 typów MBTI",
    typesTitle: "16 typów MBTI",
    typesDescription: "Rozwiń typy i przyjrzyj się tendencji każdego typu. Zamiast w pełni opisywać lub definiować osobę, poniższe zdania przedstawiają trendy w preferencjach, które mogą się pojawić.",
    relationshipEyebrow: "perspektywa relacji",
    relationshipTitle: "Różnice MBTI, które mogą pojawić się w związkach",
    relationshipDescription: "Różnice w preferencjach nie są odpowiedzią determinującą związek, ale mogą być punktem wyjścia do zadawania pytań i wzajemnego zrozumienia doświadczeń.",
    relationshipConversationTitle: "Różnice w stylu rozmowy",
    relationshipConversationDescription: "Jedna osoba może być w stanie uporządkować swoje myśli, kontynuując rozmowę, podczas gdy druga osoba może preferować myślenie samotnie, a następnie rozmowę. Tempo rozmowy lub potrzeba kilku chwil do namysłu może być różna.",
    relationshipEmotionTitle: "różnice w ekspresji emocjonalnej",
    relationshipEmotionDescription: "Sposób i częstotliwość wyrażania emocji za pomocą słów lub mimiki może być różna w zależności od osoby. Zamiast zakładać, że tylko dlatego, że wyrażasz mniej emocji, masz mniej emocji, możesz dowiedzieć się, w jakim sposobie wyrażania się oboje czujecie się komfortowo.",
    relationshipRhythmTitle: "Różnice w rytmie życia",
    relationshipRhythmDescription: "Mogą występować różnice w sposobie planowania z wyprzedzeniem i zarządzania harmonogramem oraz w tym, jak komfortowo czujesz się w przypadku spontanicznych wyborów. Możesz znaleźć sposoby na podzielenie tego, co postanowić wspólnie, a co wybrać indywidualnie.",
    relationshipDecisionTitle: "Różnice w stylu podejmowania decyzji",
    relationshipDecisionDescription: "Jedna osoba może priorytetowo traktować logikę lub spójne standardy, podczas gdy druga może bardziej skupiać się na emocjach i wpływie na związek. Możliwe jest także zestawienie obu perspektyw i podjęcie decyzji.",
    relationshipCommonTitle: "Podobieństwa, które wynikają z podobnych tendencji",
    relationshipCommonDescription: "Dzielenie się podobnymi preferencjami może pomóc wam czuć się komfortowo w znajomym stylu konwersacji lub rytmie życia, co ułatwi wam wzajemne zrozumienie. Jednak nawet jeśli preferencje są takie same, indywidualne doświadczenia i potrzeby mogą się różnić.",
    relationshipComplementTitle: "Możliwość uzupełnienia z różnych tendencji",
    relationshipComplementDescription: "Różne preferencje mogą zapewnić nieznane perspektywy lub nowe opcje. Różnice nie stają się automatycznie zaletami, ale gdy poznacie swoje metody, istnieje możliwość, że odkryjecie komplementarność.",

    methodDetail1: "Porównujemy preferencje dotyczące ekstrawersji lub introwersji, odczuwania lub intuicji, myślenia lub odczuwania oraz osądzania lub postrzegania. Ten wynik jest punktem odniesienia pozwalającym sprawdzić, jak bardzo jesteś podobny lub inny w zakresie tych czterech preferencji.",
    methodDetail2: "Rozważamy możliwe różnice w komunikacji, ekspresji emocjonalnej, rytmie dnia i podejmowaniu decyzji. Wynik nie wskazuje, czy związek zakończy się sukcesem, czy porażką.",
    methodDetail3: "Podobne preferencje mogą stworzyć wygodną wspólną płaszczyznę, podczas gdy różne preferencje mogą oferować nowe perspektywy lub możliwości wzajemnego uzupełniania się.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>Jak obliczany jest wynik zgodności <br>?</h2>\n      <p>Wynik MBTI MATCH jest wskaźnikiem referencyjnym opartym na czterech wymiarach preferencji MBTI i kilku cechach związanych z relacjami.</p>\n      <h3>01. Harmonia preferencji — 40 pkt</h3>\n      <p>Porównujemy E/I, S/N, T/F i J/P, aby zbadać podstawowe różnice preferencji.</p>\n      <h3>02. Koordynacja relacji — 30 pkt</h3>\n      <p>Badamy komunikację, ekspresję emocjonalną, rytm dnia i podejmowanie decyzji.</p>\n      <h3>03. Chemia w związku — 30 pkt</h3>\n      <p>Rozważamy wspólne tendencje i możliwość wzajemnego uzupełniania się poprzez różne tendencje.</p>\n      <p>Wynik jest wartością referencyjną do badania preferencji, a nie przewidywaniem powodzenia związku.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>Co to jest MBTI?</h2>\n      <p>MBTI to narzędzie określające typ osobowości, służące do zrozumienia preferencji dotyczących sposobu, w jaki ludzie przyswajają informacje, oceniają i podchodzą do życia.</p>\n      <p>Cztery wymiary preferencji łączą się, tworząc 16 typów.</p>\n      <h3>E/I — Kierunek Energii</h3>\n      <p>E i ja opisujemy preferencje związane z energią i interakcją ze światem zewnętrznym.</p>\n      <h3>S/N — Informacje</h3>\n      <p>S i N opisują preferencje dotyczące sposobu zauważania i interpretacji informacji.</p>\n      <h3>T/F — kryteria decyzyjne</h3>\n      <p>T i F opisują preferencje w oparciu o kryteria, które ludzie biorą pod uwagę przy podejmowaniu decyzji.</p>\n      <h3>J/P — Styl życia</h3>\n      <p>J i P opisują preferencje dotyczące sposobu, w jaki ludzie organizują się i reagują na swoje środowisko zewnętrzne.</p>\n      <h3>Stosowanie MBTI w relacjach</h3>\n      <p>MBTI nie jest stałą regułą, która całkowicie opisuje osobę. Ludzie tego samego typu mogą mieć różne doświadczenia i wartości.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>Rzeczy, które warto wiedzieć o kompatybilności <br> MBTI</h2>\n      <h3>Różnice niekoniecznie są złe.</h3>\n      <p>Różne preferencje mogą powodować tarcia, ale mogą również wprowadzać perspektywy i mocne strony, które się uzupełniają.</p>\n      <h3>Podobieństwo nie gwarantuje kompatybilności.</h3>\n      <p>Podobne preferencje mogą ułatwić zrozumienie, ale w pewnych sytuacjach ludzie mogą również mieć podobne ograniczenia.</p>\n      <h3>Zrozumienie jest ważniejsze niż wynik.</h3>\n      <p>Wynik MBTI MATCH nie jest miarą sukcesu związku.</p>\n      <h3>Istnieją różnice indywidualne.</h3>\n      <p>Nawet osoby o tym samym typie MBTI mogą mieć różne doświadczenia, wartości i style relacji.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>Polityka prywatności</h2>\n      <h3>1. Gromadzenie danych osobowych</h3>\n      <p>MBTI MATCH co do zasady nie gromadzi bezpośrednio zbędnych danych osobowych podczas zwykłego korzystania z usługi.</p>\n      <h3>2. Wykorzystanie danych</h3>\n      <p>Wybrane informacje są wykorzystywane wyłącznie do świadczenia usługi i wyświetlania wyników zgodności.</p>\n      <h3>3. Pliki cookie i reklamy</h3>\n      <p>Usługa może korzystać z usług reklamowych, takich jak Google AdSense. W ramach tych usług mogą być używane pliki cookie.</p>\n      <h3>4. Udostępnianie podmiotom trzecim</h3>\n      <p>Dane osobowe nie są sprzedawane ani przekazywane podmiotom trzecim, z wyjątkiem przypadków wymaganych przez prawo.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>Warunki użytkowania</h2>\n      <h3>1. Cel usługi</h3>\n      <p>MBTI MATCH zapewnia treść referencyjną i kalkulator kompatybilności oparty na preferencjach MBTI dwóch osób.</p>\n      <h3>2. Korzystanie z Usługi</h3>\n      <p>Usługa może być wykorzystywana do celów osobistych i informacyjnych.</p>\n      <h3>3. Wyniki zgodności</h3>\n      <p>Wyniki są wskaźnikami referencyjnymi obliczonymi według własnych kryteriów serwisu i nie gwarantują ani nie przewidują wyników relacji.</p>\n      <h3>4. Prawa autorskie</h3>\n      <p>Projekt witryny, jej treść, struktura usług i oryginalna treść stanowią własność MBTI MATCH, chyba że zaznaczono inaczej.</p>\n      <h3>5. Zmiany w Serwisie</h3>\n      <p>Funkcje lub treść mogą zostać zmienione lub wycofane, jeśli jest to konieczne do działania usługi.</p>\n    ",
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
    myMbti: "نمط MBTI الخاص بي",
    partnerMbti: "نمط MBTI للطرف الآخر",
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
    preferencesEyebrow: "المؤشر المفضل",
    preferencesTitle: "MBTI 4 اختلافات التفضيلات",
    preferencesDescription: "كل تفضيل ليس معيارًا لتحديد الشخص، بل هو منظور يفحص الميول التي قد تظهر بشكل مختلف في العلاقة.",
    preferenceEIName: "الانبساط ↔ الانطواء",
    preferenceEIDescription: "قد يميل الأشخاص الذين يفضلون الانبساط إلى تنظيم أفكارهم واكتساب الطاقة من خلال التحدث، بينما قد يميل الأشخاص الذين يفضلون الانطواء إلى قضاء الوقت بمفردهم للتفكير قبل التحدث. يمكن أن تظهر الاختلافات في مقدار الوقت الذي تقضيانه في التحدث معًا وكيف يخصص كل منكما وقتًا لأخذ فترات راحة.",
    preferenceSNName: "الاستشعار ↔ الحدس",
    preferenceSNDescription: "قد يميل الأشخاص الذين يفضلون الإحساس إلى التركيز على الحقائق الملموسة والتجارب الحالية، بينما قد يميل الأشخاص الذين يفضلون الحدس إلى الحديث عن الاحتمالات والأفكار والمعنى المستقبلي. وحتى في نفس المحادثة، قد تختلف المعلومات التي ننتبه إليها.",
    preferenceTFName: "التفكير ↔ الشعور",
    preferenceTFDescription: "قد يميل الأشخاص الذين يفضلون التفكير إلى إعطاء الأولوية للمعايير المنطقية والمتسقة عند اتخاذ القرارات أو في حالات الصراع. قد يعتبر الأشخاص الذين يفضلون العواطف أن التأثير على الأشخاص أو سياق العلاقات أمر مهم، وقد تختلف معايير ما يعتبرونه مهمًا.",
    preferenceJPName: "حكم ↔ الإدراك",
    preferenceJPDescription: "قد يكون الأشخاص الذين يفضلون الحكم مرتاحين للخطط والجداول الزمنية، في حين أن الأشخاص الذين يفضلون الوعي قد يكونون أكثر عرضة لإبقاء خياراتهم مفتوحة اعتمادًا على الموقف. قد تنشأ تفضيلات مختلفة في نمط الحياة والجدول الزمني.",
    typesEyebrow: "16 نوعًا من MBTI",
    typesTitle: "16 نوعًا من MBTI",
    typesDescription: "قم بتوسيع الأنواع وانظر إلى ميول كل نوع. بدلاً من وصف الفرد أو تعريفه بشكل كامل، تقدم الجمل أدناه اتجاهات في التفضيلات التي قد تظهر.",
    relationshipEyebrow: "منظور العلاقة",
    relationshipTitle: "اختلافات MBTI التي قد تظهر في العلاقات",
    relationshipDescription: "الاختلافات في التفضيلات ليست هي الإجابة التي تحدد العلاقة، ولكنها يمكن أن تكون نقطة بداية لطرح وفهم تجارب بعضنا البعض.",
    relationshipConversationTitle: "الاختلافات في أسلوب المحادثة",
    relationshipConversationDescription: "قد يتمكن أحد الأشخاص من تنظيم أفكاره من خلال مواصلة المحادثة، بينما قد يفضل الشخص الآخر التفكير بمفرده ثم التحدث. قد تختلف وتيرة المحادثة أو الحاجة لبضع لحظات للتفكير.",
    relationshipEmotionTitle: "الاختلافات في التعبير العاطفي",
    relationshipEmotionDescription: "قد تختلف الطريقة والتكرار الذي يتم به التعبير عن المشاعر من خلال الكلمات أو تعبيرات الوجه من شخص لآخر. بدلًا من افتراض أنه لمجرد أنك تعبر بشكل أقل، فإن مشاعرك أقل، يمكنك معرفة طريقة التعبير التي تشعر بالارتياح تجاهها.",
    relationshipRhythmTitle: "الاختلافات في إيقاع الحياة",
    relationshipRhythmDescription: "قد تكون هناك اختلافات في كيفية التخطيط للمستقبل وإدارة جدولك الزمني، ومدى شعورك بالراحة تجاه الاختيارات العفوية. يمكنك العثور على طرق لتقسيم ما يجب تحديده معًا وما يجب اختياره بشكل فردي.",
    relationshipDecisionTitle: "الاختلافات في أسلوب اتخاذ القرار",
    relationshipDecisionDescription: "قد يعطي أحد الأشخاص الأولوية للمنطق أو المعايير المتسقة، بينما قد يكون الآخر أكثر اهتمامًا بالعواطف والتأثير على العلاقة. ومن الممكن أيضًا الجمع بين وجهتي النظر معًا واتخاذ القرار.",
    relationshipCommonTitle: "القواسم المشتركة التي تأتي من اتجاهات مماثلة",
    relationshipCommonDescription: "يمكن أن تساعدك مشاركة تفضيلات مماثلة على الشعور بالراحة مع أسلوب المحادثة المألوف أو إيقاع الحياة، مما يسهل عليك فهم بعضكما البعض. ومع ذلك، حتى لو كانت التفضيلات هي نفسها، فقد تختلف الخبرات والاحتياجات الفردية.",
    relationshipComplementTitle: "إمكانية التكامل من اتجاهات مختلفة",
    relationshipComplementDescription: "يمكن أن توفر التفضيلات المختلفة وجهات نظر غير مألوفة أو خيارات جديدة. لا تتحول الاختلافات إلى مزايا تلقائيًا، ولكن عندما تتعرفان على أساليب بعضكما البعض، هناك احتمال أن تكتشفا أوجه التكامل.",

    methodDetail1: "نحن نقارن تفضيلات الانبساط أو الانطواء، والاستشعار أو الحدس، والتفكير أو الشعور، والحكم أو الإدراك. تعتبر هذه النتيجة مرجعًا لمعرفة مدى التشابه أو الاختلاف بينك وبين هذه التفضيلات الأربعة.",
    methodDetail2: "نحن نأخذ في الاعتبار الاختلافات المحتملة في التواصل والتعبير العاطفي والإيقاعات اليومية وصنع القرار. لا تشير النتيجة إلى ما إذا كانت العلاقة ستنجح أم ستفشل.",
    methodDetail3: "يمكن للتفضيلات المتشابهة أن تخلق أرضية مشتركة مريحة، في حين أن التفضيلات المختلفة قد تقدم وجهات نظر أو فرصًا جديدة لتكملة بعضها البعض.",
    modalCalculation: "\n      <p class=\"modal-eyebrow\">HOW IT IS CALCULATED</p>\n      <h2>كيف يتم حساب<br>درجة التوافق؟</h2>\n      <p>تعتبر نتيجة MBTI MATCH مؤشرًا مرجعيًا يعتمد على أربعة أبعاد تفضيلية لـ MBTI والعديد من الخصائص المرتبطة بالعلاقات.</p>\n      <h3>01. تناغم التفضيلات – 40 نقطة</h3>\n      <p>نقوم بمقارنة E/I وS/N وT/F وJ/P لاستكشاف اختلافات التفضيلات الأساسية.</p>\n      <h3>02. تنسيق العلاقات – 30 نقطة</h3>\n      <p>نحن ندرس التواصل والتعبير العاطفي والإيقاع اليومي وصنع القرار.</p>\n      <h3>03. كيمياء العلاقات – 30 نقطة</h3>\n      <p>نحن نعتبر الميول المشتركة وإمكانية تكامل بعضها البعض من خلال ميول مختلفة.</p>\n      <p>النتيجة هي قيمة مرجعية لاستكشاف التفضيلات، وليست تنبؤًا بنجاح العلاقة.</p>\n    ",
    modalMbti: "\n      <p class=\"modal-eyebrow\">ABOUT MBTI</p>\n      <h2>ما هو MBTI؟</h2>\n      <p>MBTI هي أداة لنوع الشخصية تُستخدم لفهم التفضيلات في كيفية تلقي الأشخاص للمعلومات وإصدار الأحكام والتعامل مع الحياة.</p>\n      <p>تتحد أربعة أبعاد مفضلة لتشكل 16 نوعًا.</p>\n      <h3>E / I — اتجاه الطاقة</h3>\n      <p>أصف أنا وE التفضيلات المتعلقة بالطاقة والتفاعل مع العالم الخارجي.</p>\n      <h3>س/ن — معلومات</h3>\n      <p>يصف S وN التفضيلات في كيفية ملاحظة المعلومات وتفسيرها.</p>\n      <h3>T / F — معايير القرار</h3>\n      <p>يصف T وF التفضيلات في المعايير التي يأخذها الأشخاص في الاعتبار عند اتخاذ القرارات.</p>\n      <h3>ي / ف - نمط الحياة</h3>\n      <p>يصف J وP التفضيلات في كيفية تنظيم الأشخاص لبيئتهم الخارجية والاستجابة لها.</p>\n      <h3>استخدام MBTI في العلاقات</h3>\n      <p>MBTI ليست قاعدة ثابتة تصف الشخص بشكل كامل. يمكن للأشخاص من نفس النوع أن يكون لديهم تجارب وقيم مختلفة.</p>\n    ",
    modalNotice: "\n      <p class=\"modal-eyebrow\">A NOTE ABOUT COMPATIBILITY</p>\n      <h2>أشياء يجب معرفتها حول التوافق مع <br> MBTI</h2>\n      <h3>الاختلافات ليست سيئة بالضرورة.</h3>\n      <p>يمكن أن تؤدي التفضيلات المختلفة إلى خلق احتكاك، ولكنها يمكنها أيضًا تقديم وجهات نظر ونقاط قوة تكمل بعضها البعض.</p>\n      <h3>التشابه لا يضمن التوافق.</h3>\n      <p>يمكن لتفضيلات مماثلة أن تجعل الفهم أسهل، ولكن قد يشترك الأشخاص أيضًا في قيود مماثلة في مواقف معينة.</p>\n      <h3>الفهم يهم أكثر من النتيجة.</h3>\n      <p>إن نتيجة MBTI MATCH ليست مقياسًا لنجاح العلاقة.</p>\n      <h3>الفروق الفردية موجودة.</h3>\n      <p>حتى الأشخاص الذين لديهم نفس نوع MBTI يمكن أن يكون لديهم تجارب وقيم وأنماط علاقات مختلفة.</p>\n    ",
    modalPrivacy: "\n      <p class=\"modal-eyebrow\">PRIVACY POLICY</p>\n      <h2>سياسة الخصوصية</h2>\n      <h3>1. جمع المعلومات الشخصية</h3>\n      <p>تلتزم MBTI MATCH من حيث المبدأ بعدم جمع المعلومات الشخصية غير الضرورية مباشرةً أثناء الاستخدام العادي للخدمة.</p>\n      <h3>2. استخدام المعلومات</h3>\n      <p>تُستخدم المعلومات المحددة فقط لتقديم الخدمة وعرض نتائج التوافق.</p>\n      <h3>3. ملفات تعريف الارتباط والإعلانات</h3>\n      <p>قد تستخدم الخدمة خدمات إعلانية مثل Google AdSense، وقد تُستخدم ملفات تعريف الارتباط ضمن هذه الخدمات.</p>\n      <h3>4. مشاركة المعلومات مع جهات خارجية</h3>\n      <p>لا تُباع المعلومات الشخصية لجهات خارجية ولا تُقدَّم إليها، إلا إذا أوجب القانون ذلك.</p>\n    ",
    modalTerms: "\n      <p class=\"modal-eyebrow\">TERMS OF USE</p>\n      <h2>شروط الاستخدام</h2>\n      <h3>1. الغرض من الخدمة</h3>\n      <p>يوفر MBTI MATCH محتوى مرجعيًا وآلة حاسبة للتوافق بناءً على تفضيلات MBTI لشخصين.</p>\n      <h3>2. استخدام الخدمة</h3>\n      <p>يمكن استخدام الخدمة لأغراض مرجعية شخصية وإعلامية.</p>\n      <h3>3. درجات التوافق</h3>\n      <p>النتائج هي مؤشرات مرجعية يتم حسابها وفقًا لمعايير الخدمة الخاصة ولا تضمن نتائج العلاقة أو تتنبأ بها.</p>\n      <h3>4. حقوق الطبع والنشر</h3>\n      <p>ينتمي تصميم الموقع وصياغته وهيكل الخدمة والمحتوى الأصلي إلى MBTI MATCH ما لم ينص على خلاف ذلك.</p>\n      <h3>5. التغييرات في الخدمة</h3>\n      <p>قد يتم تغيير الميزات أو المحتوى أو إيقافه عند الضرورة لتشغيل الخدمة.</p>\n    ",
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

const deepAnalysisLabels = {
  ko: ["관계 심층 분석", "한눈에 보는 관계", "💬 대화에서는", "❤️ 감정 표현에서는", "⚡ 갈등 상황에서는", "🏠 생활 방식에서는", "🤝 이 조합의 강점", "⚠️ 조율이 필요한 차이", "💡 관계를 더 좋게 만드는 방법", "💬 함께 물어볼 질문", "🧪 이번 주에 해볼 실험"],
  en: ["A Closer Look at Your Dynamic", "Your Relationship at a Glance", "💬 In Conversation", "❤️ Expressing Emotions", "⚡ When Tensions Arise", "🏠 Everyday Life", "🤝 Strengths of This Pairing", "⚠️ Differences to Navigate", "💡 Ways to Build a Better Dynamic", "💬 A Question to Ask Together", "🧪 A Small Experiment to Try"],
  ja: ["関係を深く見る", "二人の関係をひと目で", "💬 会話では", "❤️ 感情表現では", "⚡ 意見がぶつかったとき", "🏠 日々の過ごし方", "🤝 この組み合わせの強み", "⚠️ 調整したい違い", "💡 関係をよりよくする工夫", "💬 一緒に考える質問", "🧪 試してみる小さな実験"],
  "zh-CN": ["深入了解你们的关系", "关系一览", "💬 对话时", "❤️ 表达情感时", "⚡ 出现分歧时", "🏠 日常生活中", "🤝 这组搭配的优势", "⚠️ 值得协调的差异", "💡 让相处更顺畅的方法", "💬 可以一起讨论的问题", "🧪 本周可以尝试的小实验"],
  "zh-TW": ["深入了解你們的關係", "關係一覽", "💬 對話時", "❤️ 表達情感時", "⚡ 出現分歧時", "🏠 日常生活中", "🤝 這組搭配的優勢", "⚠️ 值得協調的差異", "💡 讓相處更順暢的方法", "💬 可以一起討論的問題", "🧪 本週可以嘗試的小實驗"],
  es: ["Una mirada más profunda a su relación", "La relación en pocas palabras", "💬 Al conversar", "❤️ Al expresar emociones", "⚡ Cuando surge un desacuerdo", "🏠 En la vida cotidiana", "🤝 Fortalezas de esta combinación", "⚠️ Diferencias que conviene coordinar", "💡 Ideas para mejorar la relación", "💬 Una pregunta para conversar", "🧪 Un pequeño experimento para probar"],
  fr: ["Mieux comprendre votre dynamique", "Votre relation en bref", "💬 Dans vos échanges", "❤️ Dans l'expression des émotions", "⚡ En cas de désaccord", "🏠 Au quotidien", "🤝 Les atouts de ce duo", "⚠️ Des différences à harmoniser", "💡 Des pistes pour mieux avancer ensemble", "💬 Une question à vous poser", "🧪 Une petite expérience à essayer"],
  de: ["Eure Beziehung genauer betrachtet", "Eure Dynamik auf einen Blick", "💬 Im Gespräch", "❤️ Beim Zeigen von Gefühlen", "⚡ Bei Meinungsverschiedenheiten", "🏠 Im Alltag", "🤝 Stärken dieser Kombination", "⚠️ Unterschiede, die Abstimmung brauchen", "💡 So gestaltet ihr das Miteinander besser", "💬 Eine Frage für euch", "🧪 Ein kleines Experiment zum Ausprobieren"],
  "pt-BR": ["Um olhar mais profundo sobre a relação", "A relação em poucas palavras", "💬 Nas conversas", "❤️ Ao expressar emoções", "⚡ Quando surgem divergências", "🏠 No dia a dia", "🤝 Pontos fortes desta combinação", "⚠️ Diferenças que pedem alinhamento", "💡 Maneiras de melhorar a convivência", "💬 Uma pergunta para conversarem", "🧪 Um pequeno experimento para tentar"],
  hi: ["रिश्ते की गहरी समझ", "रिश्ते की एक झलक", "💬 बातचीत में", "❤️ भावनाएँ व्यक्त करते समय", "⚡ मतभेद के समय", "🏠 रोज़मर्रा की ज़िंदगी में", "🤝 इस जोड़ी की खूबियाँ", "⚠️ तालमेल की ज़रूरत वाले अंतर", "💡 रिश्ते को बेहतर बनाने के तरीके", "💬 साथ में पूछने का सवाल", "🧪 इस हफ्ते आज़माने का छोटा प्रयोग"],
  id: ["Memahami Dinamika Hubungan Lebih Dalam", "Gambaran Singkat Hubungan", "💬 Saat Berkomunikasi", "❤️ Saat Mengungkapkan Perasaan", "⚡ Saat Terjadi Perbedaan Pendapat", "🏠 Dalam Keseharian", "🤝 Kekuatan Kombinasi Ini", "⚠️ Perbedaan yang Perlu Diselaraskan", "💡 Cara Membangun Hubungan yang Lebih Baik", "💬 Pertanyaan untuk Dibahas Bersama", "🧪 Eksperimen Kecil untuk Dicoba"],
  vi: ["Tìm hiểu sâu hơn về mối quan hệ", "Tổng quan về mối quan hệ", "💬 Khi trò chuyện", "❤️ Khi thể hiện cảm xúc", "⚡ Khi bất đồng", "🏠 Trong sinh hoạt hằng ngày", "🤝 Điểm mạnh của sự kết hợp này", "⚠️ Những khác biệt cần điều chỉnh", "💡 Cách cải thiện sự gắn kết", "💬 Câu hỏi để cùng trao đổi", "🧪 Một thử nghiệm nhỏ để cùng làm"],
  tr: ["İlişki Dinamiğine Daha Yakından Bakış", "İlişkiye Genel Bakış", "💬 Sohbet ederken", "❤️ Duyguları ifade ederken", "⚡ Fikir ayrılığı yaşandığında", "🏠 Günlük yaşamda", "🤝 Bu eşleşmenin güçlü yanları", "⚠️ Uyum gerektiren farklılıklar", "💡 İlişkiyi güçlendirecek öneriler", "💬 Birlikte sorulacak soru", "🧪 Denenecek küçük bir adım"],
  it: ["Uno sguardo più approfondito alla relazione", "La relazione in breve", "💬 Nella conversazione", "❤️ Nell'espressione delle emozioni", "⚡ Quando emerge un disaccordo", "🏠 Nella vita quotidiana", "🤝 I punti di forza di questa coppia", "⚠️ Differenze da armonizzare", "💡 Idee per stare meglio insieme", "💬 Una domanda da farvi", "🧪 Un piccolo esperimento da provare"],
  ru: ["Более глубокий взгляд на отношения", "Кратко о вашей динамике", "💬 В общении", "❤️ В выражении чувств", "⚡ При разногласиях", "🏠 В повседневной жизни", "🤝 Сильные стороны этой пары", "⚠️ Различия, требующие согласования", "💡 Как сделать отношения комфортнее", "💬 Вопрос для совместного разговора", "🧪 Небольшой эксперимент"],
  nl: ["Een diepere blik op jullie dynamiek", "Jullie relatie in het kort", "💬 In gesprekken", "❤️ Bij het uiten van gevoelens", "⚡ Bij meningsverschillen", "🏠 In het dagelijks leven", "🤝 Sterke punten van deze combinatie", "⚠️ Verschillen om op af te stemmen", "💡 Zo versterken jullie de band", "💬 Een vraag om samen te bespreken", "🧪 Een klein experiment om te proberen"],
  pl: ["Bliższe spojrzenie na waszą relację", "Wasza relacja w skrócie", "💬 W rozmowie", "❤️ W wyrażaniu emocji", "⚡ Gdy pojawia się niezgoda", "🏠 W codziennym życiu", "🤝 Mocne strony tego połączenia", "⚠️ Różnice wymagające uzgodnienia", "💡 Jak budować lepszą relację", "💬 Pytanie do wspólnej rozmowy", "🧪 Mały eksperyment do wypróbowania"],
  ar: ["نظرة أعمق إلى ديناميكية العلاقة", "لمحة عن علاقتكما", "💬 في الحوار", "❤️ في التعبير عن المشاعر", "⚡ عند الاختلاف", "🏠 في تفاصيل الحياة اليومية", "🤝 نقاط قوة هذا التوافق", "⚠️ اختلافات تحتاج إلى تنسيق", "💡 طرق لتعزيز العلاقة", "💬 سؤال يمكنكما مناقشته", "🧪 تجربة صغيرة يمكنكما اختبارها"]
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
  },
  "zh-CN": {
    ENFP_ENFP: "两人都可能充满好奇、乐于表达，容易一起延伸想法、分享兴趣。点子越来越多时，一起明确下一步和日常约定，有助于把热情转化为行动。",
    ENFP_INFP: "共同的价值观和想象力，可能让彼此更容易深入理解。尊重一方倾向于边说边整理思路、另一方需要独处消化的差异，可以兼顾亲近与个人空间。",
    ENFP_ENTJ: "两人都可能乐于发现可能性并朝目标前进，因此想法容易迅速转化为行动。讨论反馈和做决定时，协调 ENFP 对人的感受与影响的关注，以及 ENTJ 对方向和执行的重视，会更顺畅。",
    ENFP_ISTJ: "ENFP 可能先关注可能性和意义，ISTJ 则可能先确认事实和落实细节；两人因此能从不同角度补充对问题的理解。具体商量计划需要多大弹性、哪些细节需要核实，有助于把差异转化为配合。"
  },
  "zh-TW": {
    ENFP_ENFP: "兩人都可能充滿好奇、樂於表達，容易一起延伸想法、分享興趣。點子愈來愈多時，一起明確下一步和日常約定，有助於把熱情化為行動。",
    ENFP_INFP: "共同的價值觀和想像力，可能讓彼此更容易深入理解。尊重一方傾向邊說邊整理思緒、另一方需要獨處消化的差異，可以兼顧親近與個人空間。",
    ENFP_ENTJ: "兩人都可能樂於發現可能性並朝目標前進，因此想法容易迅速化為行動。討論回饋和做決定時，協調 ENFP 對人的感受與影響的關注，以及 ENTJ 對方向和執行的重視，會更順暢。",
    ENFP_ISTJ: "ENFP 可能先關注可能性和意義，ISTJ 則可能先確認事實並落實細節；兩人因此能從不同角度補充對問題的理解。具體商量計畫需要多少彈性、哪些細節需要確認，有助於把差異轉化為配合。"
  },
  es: {
    ENFP_ENFP: "Ambos pueden aportar curiosidad y facilidad para expresarse, y así ampliar ideas e intereses en común. Cuando surgen muchas posibilidades, acordar los próximos pasos y algunos compromisos cotidianos ayuda a convertir el entusiasmo en acciones.",
    ENFP_INFP: "Compartir valores e imaginación puede facilitar una comprensión profunda. Respetar que una persona piensa hablando y la otra quizá necesite silencio para procesar permite cuidar tanto la cercanía como el espacio personal.",
    ENFP_ENTJ: "A ambos puede motivarles descubrir posibilidades y avanzar hacia una meta, por lo que las ideas pueden tomar impulso rápidamente. Coordinar la atención de ENFP al impacto en las personas con el foco de ENTJ en la dirección y la ejecución ayuda al dar opiniones y decidir.",
    ENFP_ISTJ: "ENFP puede empezar por las posibilidades y el significado, mientras ISTJ puede buscar primero datos comprobables y una ejecución constante; juntos pueden ampliar la perspectiva sobre un problema. Acordar cuánta flexibilidad admite un plan y qué detalles conviene comprobar facilita la cooperación."
  },
  fr: {
    ENFP_ENFP: "Tous deux peuvent apporter curiosité et aisance d'expression, et faire grandir leurs idées et intérêts communs. Quand les possibilités se multiplient, définir les prochaines étapes et quelques repères quotidiens aide à transformer l'enthousiasme en actions.",
    ENFP_INFP: "Des valeurs et une imagination partagées peuvent favoriser une compréhension profonde. Respecter le besoin de parler pour réfléchir de l'un et le temps de recul de l'autre permet de préserver la proximité comme l'espace personnel.",
    ENFP_ENTJ: "Tous deux peuvent aimer repérer des possibilités et avancer vers un objectif, donnant rapidement de l'élan aux idées. Concilier l'attention d'ENFP aux personnes et aux effets d'une décision avec le souci d'ENTJ de la direction et de l'action facilite les retours et les choix.",
    ENFP_ISTJ: "ENFP peut partir des possibilités et du sens, tandis qu'ISTJ peut d'abord vérifier les faits et assurer le suivi; leurs angles de vue peuvent se compléter. Se mettre d'accord sur la souplesse du plan et les détails à vérifier aide à coopérer."
  },
  de: {
    ENFP_ENFP: "Beide können Neugier und viel Ausdrucksenergie einbringen und gemeinsame Ideen und Interessen weiterentwickeln. Wenn immer mehr Möglichkeiten entstehen, helfen klare nächste Schritte und alltagstaugliche Absprachen, die Begeisterung in Umsetzung zu bringen.",
    ENFP_INFP: "Gemeinsame Werte und Fantasie können ein tiefes gegenseitiges Verständnis fördern. Wenn ihr respektiert, dass eine Person beim Sprechen denkt und die andere Ruhe zum Verarbeiten braucht, bleiben Nähe und Freiraum möglich.",
    ENFP_ENTJ: "Beide entdecken gern Möglichkeiten und bewegen sich auf Ziele zu, sodass Ideen schnell Fahrt aufnehmen können. ENFPs Blick auf Menschen und Auswirkungen mit ENTJs Fokus auf Richtung und Umsetzung abzustimmen, macht Rückmeldungen und Entscheidungen oft leichter.",
    ENFP_ISTJ: "ENFP denkt vielleicht zuerst an Möglichkeiten und Bedeutung, während ISTJ zunächst verlässliche Informationen und konsequente Umsetzung sucht; so ergänzen sich verschiedene Blickwinkel. Sprecht konkret darüber, wie flexibel ein Plan sein darf und welche Details geprüft werden sollen."
  },
  "pt-BR": {
    ENFP_ENFP: "Ambos podem trazer curiosidade e muita vontade de se expressar, ampliando ideias e interesses em conjunto. Quando surgirem muitas possibilidades, combinar próximos passos e compromissos do dia a dia ajuda a transformar entusiasmo em ação.",
    ENFP_INFP: "Valores e imaginação em comum podem favorecer uma compreensão profunda. Respeitar que uma pessoa organiza as ideias conversando e a outra talvez precise de silêncio para processar ajuda a preservar proximidade e espaço pessoal.",
    ENFP_ENTJ: "Ambos podem gostar de descobrir possibilidades e avançar rumo a objetivos, dando impulso às ideias. Alinhar a atenção do ENFP às pessoas e aos impactos com o foco do ENTJ em direção e execução pode tornar conversas e decisões mais construtivas.",
    ENFP_ISTJ: "O ENFP pode começar pelas possibilidades e significados, enquanto o ISTJ pode buscar primeiro fatos confirmados e continuidade; juntos, podem ampliar a perspectiva sobre um problema. Combinar quanta flexibilidade um plano terá e quais detalhes precisam ser conferidos favorece a cooperação."
  },
  hi: {
    ENFP_ENFP: "दोनों में जिज्ञासा और खुलकर बात करने की ऊर्जा हो सकती है, जिससे विचार और रुचियाँ साथ बढ़ती हैं। जब विकल्प बहुत बढ़ जाएँ, तो अगले कदम और रोज़मर्रा की ज़िम्मेदारियाँ तय करना उत्साह को काम में बदलने में मदद करता है।",
    ENFP_INFP: "साझा मूल्य और कल्पनाशीलता गहरी आपसी समझ बना सकते हैं। एक व्यक्ति का बात करते हुए सोचना और दूसरे का अकेले समय लेकर विचार करना—इस अंतर का सम्मान करने से निकटता और निजी समय दोनों बने रहते हैं।",
    ENFP_ENTJ: "दोनों को संभावनाएँ पहचानना और लक्ष्य की ओर बढ़ना पसंद हो सकता है, इसलिए विचार जल्दी गति पकड़ते हैं। लोगों पर असर को देखने वाले ENFP और दिशा व काम पूरा करने पर ध्यान देने वाले ENTJ के तरीकों में तालमेल से निर्णय और सुझाव अधिक सहज हो सकते हैं।",
    ENFP_ISTJ: "ENFP पहले संभावनाएँ और अर्थ देख सकता है, जबकि ISTJ पहले प्रमाणित जानकारी और भरोसेमंद काम पर ध्यान दे सकता है; दोनों समस्या को अलग दृष्टि से समझते हैं। योजना में कितनी लचीलापन हो और किन बातों की पुष्टि करनी है, यह तय करने से सहयोग बढ़ता है।"
  },
  id: {
    ENFP_ENFP: "Keduanya dapat membawa rasa ingin tahu dan energi untuk berekspresi, sehingga ide dan minat bersama mudah berkembang. Saat kemungkinan makin banyak, menyepakati langkah berikutnya dan komitmen sehari-hari membantu mengubah antusiasme menjadi tindakan.",
    ENFP_INFP: "Kesamaan nilai dan imajinasi dapat membuka pemahaman yang mendalam. Menghargai satu pihak yang berpikir sambil berbicara dan pihak lain yang perlu waktu tenang untuk memproses menjaga kedekatan sekaligus ruang pribadi.",
    ENFP_ENTJ: "Keduanya mungkin senang melihat peluang dan bergerak menuju tujuan, sehingga gagasan cepat mendapat dorongan. Menyelaraskan perhatian ENFP pada orang dan dampak dengan fokus ENTJ pada arah dan pelaksanaan membantu percakapan serta keputusan terasa lebih membangun.",
    ENFP_ISTJ: "ENFP mungkin mulai dari kemungkinan dan makna, sementara ISTJ lebih dulu mencari fakta yang teruji dan tindak lanjut yang konsisten; sudut pandang mereka dapat saling melengkapi. Sepakati seberapa fleksibel rencana dan detail mana yang perlu diperiksa agar kerja sama lebih lancar."
  },
  vi: {
    ENFP_ENFP: "Cả hai có thể mang đến sự tò mò và năng lượng biểu đạt, giúp ý tưởng và sở thích chung được mở rộng. Khi có quá nhiều khả năng, thống nhất bước tiếp theo và những cam kết hằng ngày sẽ giúp biến nhiệt huyết thành hành động.",
    ENFP_INFP: "Giá trị và trí tưởng tượng chung có thể giúp hai người thấu hiểu sâu sắc. Tôn trọng việc một người suy nghĩ bằng cách trò chuyện còn người kia cần yên tĩnh để nghiền ngẫm sẽ giữ được cả sự gần gũi lẫn không gian riêng.",
    ENFP_ENTJ: "Cả hai có thể thích khám phá khả năng và tiến tới mục tiêu, giúp ý tưởng nhanh chóng có đà. Kết hợp sự quan tâm của ENFP đến con người và tác động với trọng tâm của ENTJ vào định hướng và thực hiện sẽ giúp góp ý, quyết định tích cực hơn.",
    ENFP_ISTJ: "ENFP có thể bắt đầu từ khả năng và ý nghĩa, còn ISTJ thường muốn xác nhận thông tin và bảo đảm việc thực hiện; hai góc nhìn có thể bổ sung cho nhau. Thống nhất kế hoạch linh hoạt đến đâu và chi tiết nào cần kiểm tra sẽ giúp phối hợp tốt hơn."
  },
  tr: {
    ENFP_ENFP: "İkiniz de merak ve kendini ifade etme enerjisi taşıyabilir, böylece fikirleri ve ortak ilgi alanlarını birlikte geliştirebilirsiniz. Olasılıklar çoğaldığında sonraki adımları ve günlük sorumlulukları netleştirmek heyecanı eyleme dönüştürür.",
    ENFP_INFP: "Ortak değerler ve hayal gücü derin bir karşılıklı anlayış sağlayabilir. Birinin konuşarak düşünmesine, diğerinin ise düşüncelerini toparlamak için sessiz zamana ihtiyaç duymasına saygı göstermek yakınlıkla kişisel alanı dengeler.",
    ENFP_ENTJ: "İkiniz de olasılıkları keşfetmekten ve hedefe ilerlemekten hoşlanabilirsiniz; bu yüzden fikirler hızla ivme kazanabilir. ENFP'nin insanlara ve etkilere verdiği önemle ENTJ'nin yön ve uygulama odağını uzlaştırmak, geri bildirimleri ve kararları daha yapıcı kılar.",
    ENFP_ISTJ: "ENFP önce olasılıkları ve anlamı, ISTJ ise doğrulanmış bilgileri ve güvenilir takibi önemseyebilir; böylece konuya farklı açılardan katkı sunabilirsiniz. Planın ne kadar esnek olacağını ve hangi ayrıntıların doğrulanacağını birlikte belirlemek iş birliğini kolaylaştırır."
  },
  it: {
    ENFP_ENFP: "Entrambi potete portare curiosità ed energia espressiva, sviluppando insieme idee e interessi. Quando le possibilità diventano tante, concordare i prossimi passi e gli impegni quotidiani aiuta a trasformare l'entusiasmo in azione.",
    ENFP_INFP: "Valori e immaginazione condivisi possono favorire una comprensione profonda. Rispettare chi pensa parlando e chi ha bisogno di tranquillità per elaborare permette di mantenere sia la vicinanza sia uno spazio personale.",
    ENFP_ENTJ: "Entrambi potete amare l'esplorazione delle possibilità e il raggiungimento degli obiettivi, dando rapidamente slancio alle idee. Conciliare l'attenzione di ENFP alle persone e agli effetti con il focus di ENTJ su direzione e realizzazione rende più costruttivi feedback e decisioni.",
    ENFP_ISTJ: "ENFP può partire dalle possibilità e dal significato, mentre ISTJ può cercare prima dati verificabili e continuità; gli sguardi diversi possono completarsi. Stabilire quanta flessibilità lasciare nei piani e quali dettagli controllare aiuta a collaborare."
  },
  ru: {
    ENFP_ENFP: "Оба могут привносить любознательность и открытость, вместе развивая идеи и интересы. Когда вариантов становится слишком много, договорённость о следующих шагах и повседневных обязательствах помогает перейти от энтузиазма к делу.",
    ENFP_INFP: "Общие ценности и воображение могут способствовать глубокому взаимопониманию. Если уважать потребность одного думать вслух, а другого — побыть в тишине и всё обдумать, близость будет сочетаться с личным пространством.",
    ENFP_ENTJ: "Обоим может нравиться искать возможности и двигаться к цели, поэтому идеи быстро набирают обороты. Сочетание внимания ENFP к людям и последствиям с фокусом ENTJ на направлении и реализации делает обратную связь и решения конструктивнее.",
    ENFP_ISTJ: "ENFP может сначала увидеть возможности и смысл, а ISTJ — проверить факты и продумать надёжное выполнение; так взгляды дополняют друг друга. Обсудите, насколько гибким будет план и какие детали важно проверить, чтобы легче действовать вместе."
  },
  nl: {
    ENFP_ENFP: "Beiden kunnen nieuwsgierigheid en veel expressie meebrengen, waardoor ideeën en gedeelde interesses groeien. Als de mogelijkheden zich opstapelen, helpen duidelijke vervolgstappen en afspraken in het dagelijks leven om enthousiasme om te zetten in actie.",
    ENFP_INFP: "Gedeelde waarden en verbeeldingskracht kunnen voor diep begrip zorgen. Respecteer dat de een hardop denkt en de ander stilte nodig kan hebben om dingen te verwerken; zo blijft er ruimte voor zowel nabijheid als tijd voor jezelf.",
    ENFP_ENTJ: "Beiden kunnen graag mogelijkheden ontdekken en naar een doel toewerken, waardoor ideeën snel vaart krijgen. De aandacht van ENFP voor mensen en gevolgen afstemmen op de focus van ENTJ op richting en uitvoering maakt feedback en keuzes constructiever.",
    ENFP_ISTJ: "ENFP kan beginnen bij mogelijkheden en betekenis, terwijl ISTJ eerst controleerbare feiten en betrouwbare opvolging zoekt; zo vullen perspectieven elkaar aan. Spreek af hoeveel ruimte een plan laat en welke details gecontroleerd moeten worden om beter samen te werken."
  },
  pl: {
    ENFP_ENFP: "Oboje możecie wnosić ciekawość i swobodę wyrażania siebie, wspólnie rozwijając pomysły i zainteresowania. Gdy możliwości jest coraz więcej, ustalenie kolejnych kroków i codziennych zobowiązań pomaga przekuć entuzjazm w działanie.",
    ENFP_INFP: "Wspólne wartości i wyobraźnia mogą sprzyjać głębokiemu zrozumieniu. Uszanowanie tego, że jedna osoba myśli na głos, a druga potrzebuje ciszy, by wszystko przemyśleć, pozwala zachować bliskość i własną przestrzeń.",
    ENFP_ENTJ: "Oboje możecie lubić dostrzegać możliwości i dążyć do celu, dzięki czemu pomysły szybko nabierają tempa. Połączenie wrażliwości ENFP na ludzi i skutki działań z koncentracją ENTJ na kierunku i realizacji ułatwia konstruktywną rozmowę i decyzje.",
    ENFP_ISTJ: "ENFP może zaczynać od możliwości i znaczeń, a ISTJ najpierw szukać potwierdzonych informacji i rzetelnej realizacji; różne perspektywy mogą się uzupełniać. Uzgodnienie elastyczności planu i szczegółów do sprawdzenia ułatwia współpracę."
  },
  ar: {
    ENFP_ENFP: "قد يجلب كلاكما الفضول والطاقة في التعبير، فتتسع الأفكار والاهتمامات المشتركة. وعندما تكثر الاحتمالات، يساعد تحديد الخطوات التالية والالتزامات اليومية على تحويل الحماس إلى عمل.",
    ENFP_INFP: "قد تسهم القيم والخيال المشتركان في فهم عميق متبادل. واحترام حاجة أحدكما إلى التفكير بالحوار وحاجة الآخر إلى الهدوء لمعالجة أفكاره يساعد على الحفاظ على القرب والمساحة الشخصية معًا.",
    ENFP_ENTJ: "قد يستمتع كلاكما باكتشاف الإمكانات والتقدم نحو هدف، فتكتسب الأفكار زخمًا سريعًا. ويساعد التنسيق بين اهتمام ENFP بالأشخاص والأثر واهتمام ENTJ بالاتجاه والتنفيذ على جعل الملاحظات والقرارات أكثر بنّاءة.",
    ENFP_ISTJ: "قد يبدأ ENFP بالاحتمالات والمعاني، بينما يتحقق ISTJ أولًا من المعلومات الموثوقة ويتابع التنفيذ؛ ويمكن للمنظورين أن يكمّل أحدهما الآخر. اتفقا على مقدار المرونة في الخطة والتفاصيل التي تحتاج إلى تحقق لتسهيل التعاون."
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
  },

  "zh-TW": {
    INTJ: ["我傾向於思考長期的方向和可能性。","我傾向於嘗試理解複雜問題的結構和模式。","我傾向於獨立思考和判斷。","我傾向於尋找系統化的方法來實現我的目標。","我傾向於追求更好的方法和高水準的結果。"],
    ISTP: ["我傾向於邏輯分析問題並找到解決方案。","我傾向於透過第一手經驗來了解它是如何運作的。","我傾向於對現實問題做出務實的回應。","我傾向於根據情況靈活行事。","我傾向於接受新的經驗和各種活動。"],
    INFP: ["我傾向於重視自己的價值觀和意義。","我傾向於嘗試理解別人的可能性和情緒。","我傾向於探索新的想法和可能性。","我喜歡創造性地思考和表達自己。","我傾向於深深地沉浸在我認為對我有意義的事情中。"],
    INTP: ["我傾向於邏輯地分析想法和概念。","我傾向於深入研究問題的原則和結構。","我傾向於質疑現有的方法並探索其他可能性。","我比較喜歡獨立思考。","我傾向於享受理解複雜問題的過程。"],
    ISFJ: ["我傾向於密切注意周遭人的需求。","我對待工作總是一絲不苟、真誠。","我傾向於重視具體的事實和細節。","我比較喜歡穩定、系統化的環境。","我傾向於對我身邊的人保持一致和忠誠。"],
    INFJ: ["我傾向於深入思考人與情境之間的意義與連結。","我傾向於嘗試理解別人的情緒和動機。","我傾向於重視自己的價值觀和意義。","我傾向於思考未來的方向和可能性。","我傾向於持續追求我認為重要的目標。"],
    ISTJ: ["我傾向於負責任地完成我的任務到底。","我傾向於重視事實和具體資訊。","我傾向於更喜歡計劃和秩序。","我傾向於尋找合乎邏輯且現實的解決方案。","我傾向於相信穩定且經過驗證的方法。"],
    ISFP: ["我傾向於重視自己的價值觀和感受。","我傾向於安靜、熱情、體貼周遭的人。","我傾向於仔細觀察我目前的經驗。","我傾向於根據情況靈活行動。","我傾向於自然地表達自己的風格和個性。"],
    ESTP: ["我傾向於快速了解眼前的情況並採取行動。","我比較喜歡直接的體驗和運動。","我傾向於務實地解決現實問題。","我傾向於靈活應對突發情況。","我喜歡新的體驗和刺激。"],
    ESFP: ["我喜歡與人相處的經驗。","我傾向於生動地體驗當下時刻。","我傾向於快速感知周遭人的情緒和需求。","我比較喜歡透過第一手經驗來學習。","我傾向於積極參與新的活動和愉快的經驗。"],
    ENFJ: ["我往往很快就能認出別人的感受和需求。","我喜歡發現人們的潛力並幫助他們。","我更喜歡與人一起實現目標。","我們重視關係中的和諧與合作。","我傾向於引導人們朝我認為重要的方向發展。"],
    ENTJ: ["我傾向於設定目標並積極追求它們。","我傾向於思考長期的方向和策略。","當我發現一種​​低效率的方法時，我傾向於改進它。","我重視邏輯和效率。","我傾向於有系統地組織人員和資源來實現目標。"],
    ESTJ: ["我傾向於設定目標並積極實施它們。","我傾向於組織人員並有系統地工作。","我傾向於重視現實的結果和效率。","喜歡明確的標準和程序。","我傾向於對自己的工作負責並繼續前進。"],
    ESFJ: ["我傾向於重視與周遭人的和諧關係。","我傾向於密切關注他人的需求。","我們更喜歡一起工作來完成任務。","我重視承諾和責任。","我傾向於嘗試為周圍的人提供實際幫助。"],
    ENFP: ["我傾向於探索新的可能性。","我喜歡聯繫和擴展想法。","我傾向於重視與人交往中的溫暖互動。","我傾向於靈活地應對情況，而不是以固定的方式。","我傾向於接受新的經驗和變化。"],
    ENTP: ["我傾向於思考新問題的多種可能性。","我喜歡邏輯地分析和發展想法。","我傾向於質疑現有的方法。","我更喜歡新的挑戰和變化。","我傾向於自由探索各種興趣。"]
  },

  es: {
    ISTJ: ["Tiendo a realizar mis tareas responsablemente hasta el final.","Tiendo a valorar los hechos y la información específica.","Tiendo a preferir la planificación y el orden.","Tiendo a buscar soluciones lógicas y realistas.","Tiendo a confiar en métodos estables y probados."],
    ISFJ: ["Tiendo a prestar mucha atención a las necesidades de las personas que me rodean.","Tiendo a manejar mi trabajo de manera meticulosa y sincera.","Tiendo a dar importancia a hechos y detalles específicos.","Prefiero un entorno estable y sistemático.","Tiendo a ser consistente y leal con quienes están cerca de mí."],
    INFP: ["Tiendo a valorar mis propios valores y significado.","Tiendo a tratar de comprender las posibilidades y emociones de otras personas.","Tiendo a explorar nuevas ideas y posibilidades.","Me gusta pensar y expresarme creativamente.","Tiendo a estar profundamente inmerso en cosas que siento que son significativas para mí."],
    INTP: ["Tiendo a analizar ideas y conceptos de forma lógica.","Tiendo a profundizar en los principios y la estructura de un problema.","Tiendo a cuestionar los métodos existentes y explorar otras posibilidades.","Prefiero pensar de forma independiente.","Tiendo a disfrutar el proceso de comprender problemas complejos."],
    ISTP: ["Tiendo a analizar los problemas de forma lógica y encontrar soluciones.","Tiendo a entender cómo funciona a través de la experiencia de primera mano.","Tiendo a responder pragmáticamente a problemas realistas.","Tiendo a actuar con flexibilidad dependiendo de la situación.","Tiendo a estar abierto a nuevas experiencias y diversas actividades."],
    ISFP: ["Tiendo a valorar mis propios valores y sentimientos.","Tiendo a ser tranquilo, cálido y considerado con las personas que me rodean.","Tiendo a observar cuidadosamente mi experiencia actual.","Tiendo a moverme con flexibilidad dependiendo de la situación.","Tiendo a expresar naturalmente mi propio estilo y personalidad."],
    INFJ: ["Tiendo a pensar profundamente sobre el significado y la conexión entre personas y situaciones.","Tiendo a intentar comprender las emociones y motivaciones de otras personas.","Tiendo a valorar mis propios valores y significado.","Tiendo a pensar en la dirección y las posibilidades para el futuro.","Tiendo a perseguir constantemente objetivos que creo que son importantes."],
    INTJ: ["Tiendo a pensar en la dirección y las posibilidades a largo plazo.","Tiendo a intentar comprender la estructura y los patrones de problemas complejos.","Tiendo a pensar y juzgar de forma independiente.","Tiendo a encontrar formas sistemáticas de lograr mis objetivos.","Tiendo a buscar mejores métodos y resultados de alto nivel."],
    ESTP: ["Tiendo a comprender rápidamente la situación que tengo delante y actuar.","Prefiero la experiencia directa y el movimiento.","Tiendo a resolver problemas realistas de forma pragmática.","Tiendo a responder con flexibilidad ante situaciones inesperadas.","Disfruto de nuevas experiencias y estimulación."],
    ESFP: ["Disfruto de las experiencias con la gente.","Tiendo a experimentar el momento presente vívidamente.","Tiendo a percibir rápidamente el estado de ánimo y las necesidades de las personas que me rodean.","Prefiero aprender a través de la experiencia de primera mano.","Tiendo a participar activamente en nuevas actividades y experiencias agradables."],
    ENFP: ["Tiendo a explorar nuevas posibilidades.","Me gusta conectar y ampliar ideas.","Tiendo a valorar las interacciones cálidas en las relaciones con las personas.","Tiendo a responder a las situaciones de manera flexible en lugar de de una manera establecida.","Tiendo a estar abierto a nuevas experiencias y cambios."],
    ENTP: ["Tiendo a pensar en muchas posibilidades para nuevos problemas.","Disfruto analizando y desarrollando ideas de forma lógica.","Tiendo a cuestionar los métodos existentes.","Prefiero nuevos retos y cambios.","Tiendo a explorar libremente varios intereses."],
    ESTJ: ["Tiendo a fijarme objetivos y a implementarlos activamente.","Tiendo a organizar a las personas y trabajar sistemáticamente.","Tiendo a darle importancia a los resultados realistas y a la eficiencia.","Prefiera estándares y procedimientos claros.","Tiendo a responsabilizarme de mi trabajo y seguir adelante con él."],
    ENFJ: ["Tiendo a reconocer rápidamente los sentimientos y necesidades de otras personas.","Me gusta descubrir el potencial de las personas y ayudarlas.","Prefiero alcanzar metas junto con la gente.","Valoramos la armonía y la cooperación en las relaciones.","Tiendo a guiar a las personas en la dirección que creo que es importante."],
    ENTJ: ["Tiendo a fijarme metas y perseguirlas activamente.","Tiendo a pensar en direcciones y estrategias a largo plazo.","Cuando descubro un método ineficiente, tiendo a mejorarlo.","Valoro la lógica y la eficiencia.","Tiendo a organizar sistemáticamente personas y recursos para lograr un objetivo."],
    ESFJ: ["Tiendo a valorar las relaciones armoniosas con las personas que me rodean.","Tiendo a prestar mucha atención a las necesidades de los demás.","Preferimos trabajar juntos para completar las tareas.","Valoro las promesas y las responsabilidades.","Tiendo a tratar de brindar ayuda práctica a las personas que me rodean."]
  },

  fr: {
    ISTJ: ["J'ai tendance à accomplir mes tâches de manière responsable jusqu'au bout.","J'ai tendance à valoriser les faits et les informations spécifiques.","J'ai tendance à préférer la planification et l'ordre.","J'ai tendance à rechercher des solutions logiques et réalistes.","J'ai tendance à faire confiance à des méthodes stables et éprouvées."],
    ISFJ: ["J'ai tendance à prêter une attention particulière aux besoins des gens qui m'entourent.","J'ai tendance à gérer mon travail avec minutie et sincérité.","J'ai tendance à attacher de l'importance à des faits et des détails spécifiques.","Je préfère un environnement stable et systématique.","J'ai tendance à être cohérent et loyal envers mes proches."],
    INTJ: ["J'ai tendance à réfléchir à l'orientation et aux possibilités à long terme.","J'ai tendance à essayer de comprendre la structure et les modèles de problèmes complexes.","J'ai tendance à penser et à juger de manière indépendante.","J'ai tendance à trouver des moyens systématiques d'atteindre mes objectifs.","J'ai tendance à rechercher de meilleures méthodes et des résultats de haut niveau."],
    ISTP: ["J'ai tendance à analyser les problèmes de manière logique et à trouver des solutions.","J'ai tendance à comprendre comment cela fonctionne grâce à une expérience directe.","J'ai tendance à répondre de manière pragmatique à des problèmes réalistes.","J'ai tendance à agir avec flexibilité en fonction de la situation.","J'ai tendance à être ouvert à de nouvelles expériences et à diverses activités."],
    INFJ: ["J'ai tendance à réfléchir profondément au sens et au lien entre les personnes et les situations.","J'ai tendance à essayer de comprendre les émotions et les motivations des autres.","J'ai tendance à valoriser mes propres valeurs et mon sens.","J'ai tendance à réfléchir à l'orientation et aux possibilités pour l'avenir.","J'ai tendance à poursuivre systématiquement des objectifs que je considère importants."],
    ISFP: ["J'ai tendance à valoriser mes propres valeurs et sentiments.","J'ai tendance à être calme, chaleureux et prévenant envers les gens qui m'entourent.","J’ai tendance à observer attentivement mon expérience actuelle.","J'ai tendance à me déplacer de manière flexible en fonction de la situation.","J'ai tendance à exprimer naturellement mon propre style et ma personnalité."],
    INFP: ["J'ai tendance à valoriser mes propres valeurs et mon sens.","J’ai tendance à essayer de comprendre les possibilités et les émotions des autres.","J'ai tendance à explorer de nouvelles idées et possibilités.","J'aime penser et m'exprimer de manière créative.","J’ai tendance à être profondément immergé dans des choses qui me semblent importantes pour moi."],
    ESTP: ["J'ai tendance à comprendre rapidement la situation qui se présente à moi et à agir.","Je préfère l'expérience directe et le mouvement.","J'ai tendance à résoudre des problèmes réalistes de manière pragmatique.","J'ai tendance à réagir avec flexibilité aux situations inattendues.","J'apprécie les nouvelles expériences et la stimulation."],
    ESFP: ["J'apprécie les expériences avec les gens.","J'ai tendance à vivre le moment présent avec vivacité.","J'ai tendance à percevoir rapidement l'humeur et les besoins des gens autour de moi.","Je préfère apprendre par l'expérience directe.","J'ai tendance à participer activement à de nouvelles activités et à des expériences agréables."],
    INTP: ["J'ai tendance à analyser les idées et les concepts de manière logique.","J'ai tendance à approfondir les principes et la structure d'un problème.","J'ai tendance à remettre en question les méthodes existantes et à explorer d'autres possibilités.","Je préfère penser de manière indépendante.","J'ai tendance à apprécier le processus de compréhension de problèmes complexes."],
    ENFP: ["J'ai tendance à explorer de nouvelles possibilités.","J'aime connecter et développer les idées.","J'ai tendance à valoriser les interactions chaleureuses dans les relations avec les gens.","J'ai tendance à réagir aux situations avec flexibilité plutôt que de manière définie.","J'ai tendance à être ouvert aux nouvelles expériences et aux changements."],
    ENTP: ["J'ai tendance à penser à de nombreuses possibilités de nouveaux problèmes.","J'aime analyser et développer des idées de manière logique.","J'ai tendance à remettre en question les méthodes existantes.","Je préfère les nouveaux défis et les changements.","J'ai tendance à explorer librement divers intérêts."],
    ESTJ: ["J'ai tendance à me fixer des objectifs et à les mettre en œuvre activement.","J'ai tendance à organiser les gens et à travailler de manière systématique.","J'ai tendance à accorder de l'importance aux résultats réalistes et à l'efficacité.","Préférez des normes et des procédures claires.","J'ai tendance à assumer la responsabilité de mon travail et à aller de l'avant."],
    ESFJ: ["J'ai tendance à valoriser les relations harmonieuses avec les gens qui m'entourent.","J'ai tendance à prêter une attention particulière aux besoins des autres.","Nous préférons travailler ensemble pour accomplir des tâches.","J'apprécie les promesses et les responsabilités.","J'ai tendance à essayer d'apporter une aide pratique aux gens autour de moi."],
    ENFJ: ["J'ai tendance à reconnaître rapidement les sentiments et les besoins des autres.","J'aime découvrir le potentiel des gens et les aider.","Je préfère atteindre mes objectifs avec les gens.","Nous valorisons l’harmonie et la coopération dans les relations.","J’ai tendance à diriger les gens dans la direction que je considère importante."],
    ENTJ: ["J'ai tendance à me fixer des objectifs et à les poursuivre activement.","J'ai tendance à réfléchir à des orientations et à des stratégies à long terme.","Quand je découvre une méthode inefficace, j’ai tendance à l’améliorer.","J'apprécie la logique et l'efficacité.","J'ai tendance à organiser systématiquement les personnes et les ressources pour atteindre un objectif."]
  },

  de: {
    ISTJ: ["Ich neige dazu, meine Aufgaben bis zum Ende verantwortungsvoll zu erledigen.","Ich neige dazu, Fakten und spezifische Informationen zu schätzen.","Ich bevorzuge Planung und Ordnung.","Ich neige dazu, nach logischen und realistischen Lösungen zu suchen.","Ich vertraue tendenziell stabilen und bewährten Methoden."],
    ISFJ: ["Ich neige dazu, den Bedürfnissen der Menschen um mich herum große Aufmerksamkeit zu schenken.","Ich neige dazu, meine Arbeit sorgfältig und aufrichtig zu erledigen.","Ich neige dazu, Wert auf bestimmte Fakten und Details zu legen.","Ich bevorzuge ein stabiles und systematisches Umfeld.","Ich neige dazu, denen, die mir nahe stehen, konsequent und loyal zu sein."],
    INFJ: ["Ich neige dazu, intensiv über die Bedeutung und Verbindung zwischen Menschen und Situationen nachzudenken.","Ich neige dazu, die Emotionen und Motivationen anderer Menschen zu verstehen.","Ich neige dazu, meine eigenen Werte und meine eigene Bedeutung zu schätzen.","Ich neige dazu, über die Richtung und die Möglichkeiten für die Zukunft nachzudenken.","Ich neige dazu, konsequent Ziele zu verfolgen, die ich für wichtig halte."],
    INTJ: ["Ich neige dazu, über langfristige Richtungen und Möglichkeiten nachzudenken.","Ich neige dazu, die Struktur und Muster komplexer Probleme zu verstehen.","Ich neige dazu, unabhängig zu denken und zu urteilen.","Ich neige dazu, systematische Wege zu finden, um meine Ziele zu erreichen.","Ich neige dazu, bessere Methoden und Ergebnisse auf hohem Niveau zu verfolgen."],
    ISTP: ["Ich neige dazu, Probleme logisch zu analysieren und Lösungen zu finden.","Ich neige dazu, die Funktionsweise aus erster Hand zu verstehen.","Ich neige dazu, pragmatisch auf realistische Probleme zu reagieren.","Ich neige dazu, je nach Situation flexibel zu handeln.","Ich bin tendenziell offen für neue Erfahrungen und verschiedene Aktivitäten."],
    ISFP: ["Ich neige dazu, meine eigenen Werte und Gefühle zu schätzen.","Ich neige dazu, ruhig, warmherzig und rücksichtsvoll gegenüber den Menschen um mich herum zu sein.","Ich neige dazu, meine aktuellen Erfahrungen sorgfältig zu beobachten.","Ich neige dazu, mich je nach Situation flexibel zu bewegen.","Ich neige dazu, meinen eigenen Stil und meine Persönlichkeit auf natürliche Weise auszudrücken."],
    INFP: ["Ich neige dazu, meine eigenen Werte und meine eigene Bedeutung zu schätzen.","Ich neige dazu, zu versuchen, die Möglichkeiten und Gefühle anderer Menschen zu verstehen.","Ich neige dazu, neue Ideen und Möglichkeiten zu erkunden.","Ich mag es, kreativ zu denken und mich auszudrücken.","Ich neige dazu, tief in Dinge vertieft zu sein, die meiner Meinung nach für mich von Bedeutung sind."],
    ESFP: ["Ich genieße Erfahrungen mit Menschen.","Ich neige dazu, den gegenwärtigen Moment lebhaft zu erleben.","Ich neige dazu, die Stimmung und Bedürfnisse der Menschen um mich herum schnell wahrzunehmen.","Ich bevorzuge es, durch Erfahrungen aus erster Hand zu lernen.","Ich neige dazu, aktiv an neuen Aktivitäten und angenehmen Erlebnissen teilzunehmen."],
    ENFP: ["Ich neige dazu, neue Möglichkeiten zu erkunden.","Ich mag es, Ideen zu verbinden und zu erweitern.","Ich neige dazu, herzliche Interaktionen in Beziehungen mit Menschen zu schätzen.","Ich neige dazu, flexibel und nicht starr auf Situationen zu reagieren.","Ich bin tendenziell offen für neue Erfahrungen und Veränderungen."],
    ENTP: ["Ich neige dazu, über viele Möglichkeiten für neue Probleme nachzudenken.","Es macht mir Spaß, Ideen logisch zu analysieren und weiterzuentwickeln.","Ich neige dazu, bestehende Methoden in Frage zu stellen.","Ich bevorzuge neue Herausforderungen und Veränderungen.","Ich neige dazu, verschiedene Interessen frei zu erkunden."],
    ESTP: ["Ich neige dazu, die Situation vor mir schnell zu verstehen und Maßnahmen zu ergreifen.","Ich bevorzuge direktes Erleben und Bewegung.","Ich neige dazu, realistische Probleme pragmatisch zu lösen.","Ich neige dazu, flexibel auf unerwartete Situationen zu reagieren.","Ich genieße neue Erfahrungen und Anregungen."],
    INTP: ["Ich neige dazu, Ideen und Konzepte logisch zu analysieren.","Ich neige dazu, mich eingehend mit den Prinzipien und der Struktur eines Problems zu befassen.","Ich neige dazu, bestehende Methoden in Frage zu stellen und andere Möglichkeiten auszuloten.","Ich bevorzuge es, unabhängig zu denken.","Es macht mir Spaß, komplexe Probleme zu verstehen."],
    ESTJ: ["Ich neige dazu, mir Ziele zu setzen und diese aktiv umzusetzen.","Ich neige dazu, Menschen zu organisieren und systematisch zu arbeiten.","Ich lege eher Wert auf realistische Ergebnisse und Effizienz.","Bevorzugen Sie klare Standards und Verfahren.","Ich neige dazu, Verantwortung für meine Arbeit zu übernehmen und sie voranzutreiben."],
    ESFJ: ["Ich neige dazu, harmonische Beziehungen zu den Menschen um mich herum zu schätzen.","Ich neige dazu, den Bedürfnissen anderer große Aufmerksamkeit zu schenken.","Am liebsten arbeiten wir bei der Erledigung von Aufgaben zusammen.","Ich schätze Versprechen und Verantwortung.","Ich neige dazu, den Menschen um mich herum praktische Hilfe zu leisten."],
    ENFJ: ["Ich neige dazu, die Gefühle und Bedürfnisse anderer Menschen schnell zu erkennen.","Es macht mir Spaß, das Potenzial von Menschen zu entdecken und ihnen zu helfen.","Am liebsten erreiche ich Ziele gemeinsam mit Menschen.","Wir legen Wert auf Harmonie und Zusammenarbeit in Beziehungen.","Ich neige dazu, Menschen in die Richtung zu führen, die ich für wichtig halte."],
    ENTJ: ["Ich neige dazu, mir Ziele zu setzen und diese aktiv zu verfolgen.","Ich neige dazu, über langfristige Richtungen und Strategien nachzudenken.","Wenn ich eine ineffiziente Methode entdecke, neige ich dazu, sie zu verbessern.","Ich lege Wert auf Logik und Effizienz.","Ich neige dazu, Menschen und Ressourcen systematisch zu organisieren, um ein Ziel zu erreichen."]
  },

  "pt-BR": {
    ISFJ: ["Tenho tendência a prestar muita atenção às necessidades das pessoas ao meu redor.","Tenho tendência a lidar com o meu trabalho meticulosamente e com sinceridade.","Tenho tendência a atribuir importância a factos e detalhes específicos.","Prefiro um ambiente estável e sistemático.","Tenho tendência a ser consistente e leal com as pessoas próximas de mim."],
    INFJ: ["Tenho tendência a pensar profundamente sobre o significado e a conexão entre pessoas e situações.","Tenho tendência a tentar compreender as emoções e motivações das outras pessoas.","Tenho tendência a valorizar meus próprios valores e significados.","Tenho tendência a pensar na direção e nas possibilidades para o futuro.","Tenho tendência a perseguir consistentemente objetivos que considero importantes."],
    INTJ: ["Tenho tendência a pensar em direções e possibilidades de longo prazo.","Tenho tendência a tentar compreender a estrutura e os padrões de problemas complexos.","Tenho tendência a pensar e julgar de forma independente.","Tenho tendência a encontrar formas sistemáticas de atingir os meus objectivos.","Tenho tendência a buscar melhores métodos e resultados de alto nível."],
    ISTJ: ["Tenho tendência a realizar as minhas tarefas com responsabilidade até ao fim.","Tenho tendência a valorizar factos e informações específicas.","Tenho tendência a preferir planejamento e ordem.","Tenho tendência a procurar soluções lógicas e realistas.","Tenho tendência a confiar em métodos estáveis ​​e comprovados."],
    ISTP: ["Tenho tendência a analisar problemas de forma lógica e encontrar soluções.","Tenho tendência a compreender como funciona através da experiência em primeira mão.","Tenho tendência a responder pragmaticamente a problemas realistas.","Tenho tendência a agir com flexibilidade dependendo da situação.","Tenho tendência a estar aberto a novas experiências e atividades diversas."],
    INFP: ["Tenho tendência a valorizar meus próprios valores e significados.","Tenho tendência a tentar compreender as possibilidades e emoções das outras pessoas.","Tenho tendência a explorar novas ideias e possibilidades.","Gosto de pensar e me expressar de forma criativa.","Tenho tendência a estar profundamente imerso em coisas que considero significativas para mim."],
    INTP: ["Tenho tendência a analisar ideias e conceitos de forma lógica.","Tenho tendência a me aprofundar nos princípios e na estrutura de um problema.","Tenho tendência a questionar os métodos existentes e a explorar outras possibilidades.","Prefiro pensar de forma independente.","Tenho tendência a gostar do processo de compreensão de problemas complexos."],
    ENTP: ["Tenho tendência a pensar em muitas possibilidades para novos problemas.","Gosto de analisar e desenvolver ideias de forma lógica.","Tenho tendência a questionar os métodos existentes.","Prefiro novos desafios e mudanças.","Tenho tendência a explorar livremente vários interesses."],
    ESTJ: ["Tenho tendência a definir metas e implementá-las ativamente.","Tenho tendência a organizar as pessoas e a trabalhar sistematicamente.","Tenho tendência a dar importância a resultados realistas e à eficiência.","Prefira padrões e procedimentos claros.","Tenho tendência a assumir a responsabilidade pelo meu trabalho e seguir em frente com ele."],
    ESTP: ["Tenho tendência a compreender rapidamente a situação que tenho pela frente e a agir.","Prefiro experiência direta e movimento.","Tenho tendência a resolver problemas realistas de forma pragmática.","Tenho tendência a responder com flexibilidade a situações inesperadas.","Gosto de novas experiências e estímulos."],
    ESFP: ["Gosto de experiências com pessoas.","Tenho tendência a vivenciar o momento presente vividamente.","Tenho tendência a perceber rapidamente o humor e as necessidades das pessoas ao meu redor.","Prefiro aprender através da experiência em primeira mão.","Tenho tendência a participar ativamente em novas atividades e experiências agradáveis."],
    ISFP: ["Tenho tendência a valorizar meus próprios valores e sentimentos.","Tenho tendência a ser quieto, caloroso e atencioso com as pessoas ao meu redor.","Costumo observar minha experiência atual com atenção.","Tenho tendência a mover-me com flexibilidade dependendo da situação.","Tenho tendência a expressar naturalmente meu próprio estilo e personalidade."],
    ENFP: ["Tenho tendência a explorar novas possibilidades.","Gosto de conectar e expandir ideias.","Tenho tendência a valorizar interações calorosas no relacionamento com as pessoas.","Tenho tendência a responder às situações de forma flexível e não de uma forma definida.","Tenho tendência a estar aberto a novas experiências e mudanças."],
    ESFJ: ["Tenho tendência a valorizar relacionamentos harmoniosos com as pessoas ao meu redor.","Tenho tendência a prestar muita atenção às necessidades dos outros.","Preferimos trabalhar juntos para concluir tarefas.","Valorizo ​​promessas e responsabilidades.","Tenho tendência a tentar fornecer ajuda prática às pessoas ao meu redor."],
    ENFJ: ["Tenho tendência a reconhecer rapidamente os sentimentos e necessidades das outras pessoas.","Gosto de descobrir o potencial das pessoas e ajudá-las.","Prefiro atingir objetivos junto com as pessoas.","Valorizamos a harmonia e a cooperação nos relacionamentos.","Tenho tendência a liderar as pessoas na direção que considero importante."],
    ENTJ: ["Tenho tendência a estabelecer metas e persegui-las ativamente.","Tenho tendência a pensar em direções e estratégias de longo prazo.","Quando descubro um método ineficiente, tendo a melhorá-lo.","Valorizo ​​lógica e eficiência.","Tenho tendência a organizar sistematicamente pessoas e recursos para atingir um objetivo."]
  },

  hi: {
    ISTJ: ["मैं अपने कार्यों को अंत तक जिम्मेदारीपूर्वक पूरा करता हूं।","मैं तथ्यों और विशिष्ट जानकारी को महत्व देता हूं।","मैं योजना और व्यवस्था को प्राथमिकता देता हूं।","मैं तार्किक और यथार्थवादी समाधान तलाशता हूं।","मैं स्थिर और सिद्ध तरीकों पर भरोसा करता हूं।"],
    ISFJ: ["मैं अपने आसपास के लोगों की जरूरतों पर पूरा ध्यान देता हूं।","मैं अपना काम सावधानीपूर्वक और ईमानदारी से निपटाता हूं।","मैं विशिष्ट तथ्यों और विवरणों को महत्व देता हूं।","मैं एक स्थिर और व्यवस्थित वातावरण पसंद करता हूँ।","मैं अपने करीबी लोगों के प्रति सुसंगत और वफादार रहता हूं।"],
    INFJ: ["मैं लोगों और स्थितियों के बीच के अर्थ और संबंध के बारे में गहराई से सोचता हूं।","मैं दूसरे लोगों की भावनाओं और प्रेरणाओं को समझने की कोशिश करता हूँ।","मैं अपने स्वयं के मूल्यों और अर्थों को महत्व देता हूं।","मैं भविष्य की दिशा और संभावनाओं के बारे में सोचता रहता हूं।","मैं लगातार उन लक्ष्यों का पीछा करता हूं जो मुझे लगता है कि महत्वपूर्ण हैं।"],
    INTJ: ["मैं दीर्घकालिक दिशा और संभावनाओं के बारे में सोचता हूं।","मैं जटिल समस्याओं की संरचना और पैटर्न को समझने की कोशिश करता हूँ।","मैं स्वतंत्र रूप से सोचने और निर्णय लेने की प्रवृत्ति रखता हूं।","मैं अपने लक्ष्यों को प्राप्त करने के लिए व्यवस्थित तरीके ढूंढता हूं।","मैं बेहतर तरीकों और उच्च-स्तरीय परिणामों का अनुसरण करता हूँ।"],
    ISTP: ["मैं समस्याओं का तार्किक रूप से विश्लेषण करता हूं और समाधान ढूंढता हूं।","मैं प्रत्यक्ष अनुभव से यह समझता हूं कि यह कैसे काम करता है।","मैं यथार्थवादी समस्याओं का व्यावहारिक ढंग से जवाब देता हूं।","मैं स्थिति के आधार पर लचीले ढंग से कार्य करता हूं।","मैं नए अनुभवों और विभिन्न गतिविधियों के लिए खुला रहता हूँ।"],
    ISFP: ["मैं अपने मूल्यों और भावनाओं को महत्व देता हूं।","मैं शांत, गर्मजोशी से भरा और अपने आस-पास के लोगों का ख्याल रखने वाला हूं।","मैं अपने वर्तमान अनुभव को ध्यान से देखता हूँ।","मैं स्थिति के आधार पर लचीले ढंग से आगे बढ़ता हूं।","मैं स्वाभाविक रूप से अपनी शैली और व्यक्तित्व को व्यक्त करता हूं।"],
    INFP: ["मैं अपने स्वयं के मूल्यों और अर्थों को महत्व देता हूं।","मैं दूसरे लोगों की संभावनाओं और भावनाओं को समझने की कोशिश करता हूं।","मैं नए विचारों और संभावनाओं की खोज करता हूं।","मुझे रचनात्मक रूप से सोचना और खुद को अभिव्यक्त करना पसंद है।","मैं उन चीज़ों में गहराई से डूबा रहता हूँ जो मुझे लगता है कि मेरे लिए सार्थक हैं।"],
    INTP: ["मैं विचारों और अवधारणाओं का तार्किक रूप से विश्लेषण करता हूं।","मैं किसी समस्या के सिद्धांतों और संरचना में गहराई से उतरता हूं।","मैं मौजूदा तरीकों पर सवाल उठाता हूं और अन्य संभावनाएं तलाशता हूं।","मैं स्वतंत्र रूप से सोचना पसंद करता हूं.","मैं जटिल समस्याओं को समझने की प्रक्रिया का आनंद लेता हूँ।"],
    ESTP: ["मैं अपने सामने मौजूद स्थिति को तुरंत समझ लेता हूं और कार्रवाई कर देता हूं।","मैं प्रत्यक्ष अनुभव और गतिविधि को प्राथमिकता देता हूं।","मैं यथार्थवादी समस्याओं को व्यावहारिक रूप से हल करता हूं।","मैं अप्रत्याशित स्थितियों पर लचीले ढंग से प्रतिक्रिया करता हूं।","मैं नए अनुभवों और उत्तेजना का आनंद लेता हूं।"],
    ESFP: ["मैं लोगों के साथ अनुभवों का आनंद लेता हूं।","मैं वर्तमान क्षण को जीवंत रूप से अनुभव करता हूँ।","मैं अपने आसपास के लोगों की मनोदशा और जरूरतों को तुरंत भांप लेता हूं।","मैं प्रत्यक्ष अनुभव से सीखना पसंद करता हूँ।","मैं नई गतिविधियों और आनंददायक अनुभवों में सक्रिय रूप से भाग लेता हूं।"],
    ENTP: ["मैं नई समस्याओं के लिए कई संभावनाओं के बारे में सोचता हूं।","मुझे विचारों का तार्किक रूप से विश्लेषण करने और विकसित करने में आनंद आता है।","मैं मौजूदा तरीकों पर सवाल उठाता हूं।","मैं नई चुनौतियाँ और बदलाव पसंद करता हूँ।","मैं स्वतंत्र रूप से विभिन्न रुचियों का अन्वेषण करता हूँ।"],
    ESTJ: ["मैं लक्ष्य निर्धारित करता हूं और उन्हें सक्रिय रूप से लागू करता हूं।","मैं लोगों को संगठित करने और व्यवस्थित ढंग से काम करने की प्रवृत्ति रखता हूं।","मैं यथार्थवादी परिणामों और दक्षता को महत्व देता हूं।","स्पष्ट मानकों और प्रक्रियाओं को प्राथमिकता दें।","मैं अपने काम की जिम्मेदारी लेता हूं और उसके साथ आगे बढ़ता हूं।"],
    ENFP: ["मैं नई संभावनाएं तलाशता हूं।","मुझे विचारों को जोड़ना और उनका विस्तार करना पसंद है।","मैं लोगों के साथ संबंधों में गर्मजोशी भरी बातचीत को महत्व देता हूं।","मैं स्थितियों पर निर्धारित तरीके के बजाय लचीले ढंग से प्रतिक्रिया देता हूं।","मैं नये अनुभवों और परिवर्तनों के प्रति खुला रहता हूँ।"],
    ESFJ: ["मैं अपने आसपास के लोगों के साथ सौहार्दपूर्ण संबंधों को महत्व देता हूं।","मैं दूसरों की जरूरतों पर पूरा ध्यान देता हूं।","हम कार्यों को पूरा करने के लिए मिलकर काम करना पसंद करते हैं।","मैं वादों और जिम्मेदारियों को महत्व देता हूं।","मैं अपने आस-पास के लोगों को व्यावहारिक सहायता प्रदान करने का प्रयास करता हूँ।"],
    ENFJ: ["मैं दूसरे लोगों की भावनाओं और जरूरतों को तुरंत पहचानने में माहिर होता हूं।","मुझे लोगों की क्षमता की खोज करना और उनकी मदद करना पसंद है।","मैं लोगों के साथ मिलकर लक्ष्य हासिल करना पसंद करता हूं।","हम रिश्तों में सद्भाव और सहयोग को महत्व देते हैं।","मैं लोगों को उस दिशा में ले जाता हूं जो मुझे लगता है कि महत्वपूर्ण है।"],
    ENTJ: ["मैं लक्ष्य निर्धारित करता हूं और सक्रिय रूप से उनका पीछा करता हूं।","मैं दीर्घकालिक दिशाओं और रणनीतियों के बारे में सोचता हूं।","जब मुझे कोई अप्रभावी तरीका पता चलता है, तो मैं उसमें सुधार करने की कोशिश करता हूं।","मैं तर्क और दक्षता को महत्व देता हूं।","मैं किसी लक्ष्य को प्राप्त करने के लिए लोगों और संसाधनों को व्यवस्थित रूप से व्यवस्थित करता हूं।"]
  },

  id: {
    ISFJ: ["Saya cenderung memperhatikan kebutuhan orang-orang di sekitar saya.","Saya cenderung menangani pekerjaan saya dengan cermat dan tulus.","Saya cenderung mementingkan fakta dan detail spesifik.","Saya lebih menyukai lingkungan yang stabil dan sistematis.","Saya cenderung konsisten dan setia kepada orang-orang terdekat saya."],
    INFJ: ["Saya cenderung memikirkan secara mendalam tentang makna dan hubungan antara orang dan situasi.","Saya cenderung mencoba memahami emosi dan motivasi orang lain.","Saya cenderung menghargai nilai dan makna saya sendiri.","Saya cenderung memikirkan arah dan kemungkinan masa depan.","Saya cenderung secara konsisten mengejar tujuan yang saya anggap penting."],
    INTJ: ["Saya cenderung memikirkan arah dan kemungkinan jangka panjang.","Saya cenderung mencoba memahami struktur dan pola permasalahan yang kompleks.","Saya cenderung berpikir dan menilai secara mandiri.","Saya cenderung mencari cara sistematis untuk mencapai tujuan saya.","Saya cenderung mengejar metode yang lebih baik dan hasil tingkat tinggi."],
    ISTJ: ["Saya cenderung melaksanakan tugas saya secara bertanggung jawab sampai akhir.","Saya cenderung menghargai fakta dan informasi spesifik.","Saya cenderung lebih suka perencanaan dan ketertiban.","Saya cenderung mencari solusi logis dan realistis.","Saya cenderung mempercayai metode yang stabil dan terbukti."],
    ISTP: ["Saya cenderung menganalisis masalah secara logis dan mencari solusi.","Saya cenderung memahami cara kerjanya melalui pengalaman langsung.","Saya cenderung menanggapi masalah yang realistis secara pragmatis.","Saya cenderung bertindak fleksibel tergantung situasinya.","Saya cenderung terbuka terhadap pengalaman baru dan berbagai aktivitas."],
    ISFP: ["Saya cenderung menghargai nilai dan perasaan saya sendiri.","Saya cenderung pendiam, hangat dan perhatian terhadap orang-orang di sekitar saya.","Saya cenderung mengamati pengalaman saya saat ini dengan cermat.","Saya cenderung bergerak secara fleksibel tergantung pada situasinya.","Saya cenderung mengekspresikan gaya dan kepribadian saya secara alami."],
    INFP: ["Saya cenderung menghargai nilai dan makna saya sendiri.","Saya cenderung mencoba memahami kemungkinan dan emosi orang lain.","Saya cenderung mengeksplorasi ide-ide dan kemungkinan-kemungkinan baru.","Saya suka berpikir dan mengekspresikan diri secara kreatif.","Saya cenderung tenggelam dalam hal-hal yang menurut saya berarti bagi saya."],
    INTP: ["Saya cenderung menganalisis ide dan konsep secara logis.","Saya cenderung mendalami prinsip dan struktur suatu masalah.","Saya cenderung mempertanyakan metode yang ada dan mencari kemungkinan lain.","Saya lebih suka berpikir mandiri.","Saya cenderung menikmati proses memahami masalah yang kompleks."],
    ENTP: ["Saya cenderung memikirkan banyak kemungkinan timbulnya masalah baru.","Saya senang menganalisis dan mengembangkan ide secara logis.","Saya cenderung mempertanyakan metode yang ada.","Saya lebih menyukai tantangan dan perubahan baru.","Saya cenderung leluasa mengeksplorasi berbagai minat."],
    ESTJ: ["Saya cenderung menetapkan tujuan dan secara aktif menerapkannya.","Saya cenderung mengatur orang dan bekerja secara sistematis.","Saya cenderung mementingkan hasil dan efisiensi yang realistis.","Lebih menyukai standar dan prosedur yang jelas.","Saya cenderung mengambil tanggung jawab atas pekerjaan saya dan melanjutkannya."],
    ESFP: ["Saya menikmati pengalaman dengan orang-orang.","Saya cenderung mengalami momen saat ini dengan jelas.","Saya cenderung cepat memahami suasana hati dan kebutuhan orang-orang di sekitar saya.","Saya lebih suka belajar melalui pengalaman langsung.","Saya cenderung berpartisipasi aktif dalam aktivitas baru dan pengalaman menyenangkan."],
    ENFP: ["Saya cenderung mengeksplorasi kemungkinan-kemungkinan baru.","Saya suka menghubungkan dan memperluas ide.","Saya cenderung menghargai interaksi hangat dalam hubungan dengan orang lain.","Saya cenderung merespons situasi secara fleksibel dibandingkan dengan cara yang sudah ditentukan.","Saya cenderung terbuka terhadap pengalaman dan perubahan baru."],
    ESFJ: ["Saya cenderung menghargai hubungan yang harmonis dengan orang-orang di sekitar saya.","Saya cenderung memperhatikan kebutuhan orang lain.","Kami lebih suka bekerja sama untuk menyelesaikan tugas.","Saya menghargai janji dan tanggung jawab.","Saya cenderung mencoba memberikan bantuan praktis kepada orang-orang di sekitar saya."],
    ENFJ: ["Saya cenderung cepat mengenali perasaan dan kebutuhan orang lain.","Saya suka menemukan potensi orang dan membantu mereka.","Saya lebih suka mencapai tujuan bersama dengan orang lain.","Kami menghargai keharmonisan dan kerja sama dalam hubungan.","Saya cenderung memimpin orang ke arah yang saya anggap penting."],
    ENTJ: ["Saya cenderung menetapkan tujuan dan secara aktif mengejarnya.","Saya cenderung memikirkan arah dan strategi jangka panjang.","Ketika saya menemukan metode yang tidak efisien, saya cenderung memperbaikinya.","Saya menghargai logika dan efisiensi.","Saya cenderung mengatur orang dan sumber daya secara sistematis untuk mencapai suatu tujuan."],
    ESTP: ["Saya cenderung cepat memahami situasi di depan saya dan mengambil tindakan.","Saya lebih suka pengalaman dan gerakan langsung.","Saya cenderung memecahkan masalah yang realistis secara pragmatis.","Saya cenderung merespons secara fleksibel terhadap situasi yang tidak terduga.","Saya menikmati pengalaman dan rangsangan baru."]
  },

  vi: {
    ISFJ: ["Tôi có xu hướng chú ý đến nhu cầu của mọi người xung quanh.","Tôi có xu hướng xử lý công việc của mình một cách tỉ mỉ và chân thành.","Tôi có xu hướng coi trọng những sự kiện và chi tiết cụ thể.","Tôi thích một môi trường ổn định và có hệ thống.","Tôi có xu hướng kiên định và trung thành với những người thân thiết với mình."],
    INFJ: ["Tôi có xu hướng suy nghĩ sâu sắc về ý nghĩa và mối liên hệ giữa con người và các tình huống.","Tôi có xu hướng cố gắng hiểu cảm xúc và động lực của người khác.","Tôi có xu hướng coi trọng những giá trị và ý nghĩa của riêng mình.","Tôi có xu hướng nghĩ về hướng đi và khả năng cho tương lai.","Tôi có xu hướng nhất quán theo đuổi những mục tiêu mà tôi cho là quan trọng."],
    INTJ: ["Tôi có xu hướng nghĩ về định hướng và khả năng lâu dài.","Tôi có xu hướng cố gắng hiểu cấu trúc và mô hình của các vấn đề phức tạp.","Tôi có xu hướng suy nghĩ và đánh giá độc lập.","Tôi có xu hướng tìm ra những cách có hệ thống để đạt được mục tiêu của mình.","Tôi có xu hướng theo đuổi các phương pháp tốt hơn và kết quả ở mức độ cao hơn."],
    ISTP: ["Tôi có xu hướng phân tích vấn đề một cách logic và tìm giải pháp.","Tôi có xu hướng hiểu cách nó hoạt động thông qua trải nghiệm trực tiếp.","Tôi có xu hướng phản ứng thực tế với các vấn đề thực tế.","Tôi có xu hướng hành động linh hoạt tùy theo tình huống.","Tôi có xu hướng cởi mở với những trải nghiệm mới và nhiều hoạt động khác nhau."],
    ISFP: ["Tôi có xu hướng coi trọng những giá trị và cảm xúc của bản thân.","Tôi có xu hướng trầm tính, ấm áp và quan tâm đến mọi người xung quanh.","Tôi có xu hướng quan sát trải nghiệm hiện tại của mình một cách cẩn thận.","Tôi có xu hướng di chuyển linh hoạt tùy theo tình huống.","Tôi có xu hướng thể hiện phong cách và cá tính của riêng mình một cách tự nhiên."],
    INFP: ["Tôi có xu hướng coi trọng những giá trị và ý nghĩa của riêng mình.","Tôi có xu hướng cố gắng hiểu khả năng và cảm xúc của người khác.","Tôi có xu hướng khám phá những ý tưởng và khả năng mới.","Tôi thích suy nghĩ và thể hiện bản thân một cách sáng tạo.","Tôi có xu hướng đắm chìm sâu vào những điều mà tôi cảm thấy có ý nghĩa đối với mình."],
    ISTJ: ["Tôi có xu hướng thực hiện nhiệm vụ của mình một cách có trách nhiệm đến cùng.","Tôi có xu hướng coi trọng sự thật và thông tin cụ thể.","Tôi có xu hướng thích lập kế hoạch và trật tự.","Tôi có xu hướng tìm kiếm các giải pháp hợp lý và thực tế.","Tôi có xu hướng tin tưởng vào các phương pháp ổn định và đã được chứng minh."],
    INTP: ["Tôi có xu hướng phân tích các ý tưởng và khái niệm một cách logic.","Tôi có xu hướng đi sâu vào các nguyên tắc và cấu trúc của một vấn đề.","Tôi có xu hướng đặt câu hỏi về các phương pháp hiện có và khám phá những khả năng khác.","Tôi thích suy nghĩ độc lập hơn.","Tôi có xu hướng thích thú với quá trình tìm hiểu các vấn đề phức tạp."],
    ENFJ: ["Tôi có xu hướng nhanh chóng nhận ra cảm xúc và nhu cầu của người khác.","Tôi thích khám phá tiềm năng của mọi người và giúp đỡ họ.","Tôi thích đạt được mục tiêu cùng với mọi người.","Chúng tôi coi trọng sự hòa hợp và hợp tác trong các mối quan hệ.","Tôi có xu hướng dẫn dắt mọi người theo hướng mà tôi cho là quan trọng."],
    ENTJ: ["Tôi có xu hướng đặt ra mục tiêu và tích cực theo đuổi chúng.","Tôi có xu hướng nghĩ về những định hướng và chiến lược dài hạn.","Khi tôi phát hiện ra một phương pháp không hiệu quả, tôi có xu hướng cải thiện nó.","Tôi đánh giá cao sự logic và hiệu quả.","Tôi có xu hướng tổ chức một cách có hệ thống con người và nguồn lực để đạt được mục tiêu."],
    ESTP: ["Tôi có xu hướng nhanh chóng hiểu được tình huống trước mắt và hành động.","Tôi thích trải nghiệm trực tiếp và chuyển động hơn.","Tôi có xu hướng giải quyết các vấn đề thực tế một cách thực tế.","Tôi có xu hướng phản ứng linh hoạt với những tình huống bất ngờ.","Tôi thích những trải nghiệm và sự kích thích mới."],
    ESFP: ["Tôi thích trải nghiệm với mọi người.","Tôi có xu hướng trải nghiệm khoảnh khắc hiện tại một cách sống động.","Tôi có xu hướng nhanh chóng nhận biết tâm trạng và nhu cầu của mọi người xung quanh.","Tôi thích học thông qua trải nghiệm trực tiếp hơn.","Tôi có xu hướng tích cực tham gia vào các hoạt động mới và trải nghiệm thú vị."],
    ENFP: ["Tôi có xu hướng khám phá những khả năng mới.","Tôi thích kết nối và mở rộng ý tưởng.","Tôi có xu hướng coi trọng sự tương tác nồng nhiệt trong mối quan hệ với mọi người.","Tôi có xu hướng phản ứng với các tình huống một cách linh hoạt hơn là theo một cách cố định.","Tôi có xu hướng cởi mở với những trải nghiệm và thay đổi mới."],
    ENTP: ["Tôi có xu hướng nghĩ đến nhiều khả năng cho những vấn đề mới.","Tôi thích phân tích và phát triển ý tưởng một cách logic.","Tôi có xu hướng đặt câu hỏi về các phương pháp hiện có.","Tôi thích những thử thách và thay đổi mới hơn.","Tôi có xu hướng tự do khám phá nhiều sở thích khác nhau."],
    ESTJ: ["Tôi có xu hướng đặt ra mục tiêu và tích cực thực hiện chúng.","Tôi có xu hướng tổ chức mọi người và làm việc có hệ thống.","Tôi có xu hướng coi trọng kết quả thực tế và hiệu quả.","Ưu tiên các tiêu chuẩn và thủ tục rõ ràng.","Tôi có xu hướng chịu trách nhiệm về công việc của mình và tiến về phía trước với nó."],
    ESFJ: ["Tôi có xu hướng coi trọng mối quan hệ hài hòa với những người xung quanh.","Tôi có xu hướng chú ý đến nhu cầu của người khác.","Chúng tôi muốn làm việc cùng nhau để hoàn thành nhiệm vụ.","Tôi coi trọng những lời hứa và trách nhiệm.","Tôi có xu hướng cố gắng cung cấp sự giúp đỡ thiết thực cho những người xung quanh."]
  },

  tr: {
    ISFJ: ["Etrafımdaki insanların ihtiyaçlarına çok dikkat etme eğilimindeyim.","İşimi titizlikle ve samimiyetle yapmaya özen gösteririm.","Belirli gerçeklere ve ayrıntılara önem verme eğilimindeyim.","İstikrarlı ve sistematik bir ortamı tercih ederim.","Yakınlarıma karşı tutarlı ve sadık olma eğilimindeyim."],
    INFJ: ["İnsanlar ve durumlar arasındaki anlam ve bağlantı hakkında derinlemesine düşünme eğilimindeyim.","Başkalarının duygularını ve motivasyonlarını anlamaya çalışma eğilimindeyim.","Kendi değerlerime ve anlamlarıma değer verme eğilimindeyim.","Geleceğe yönelik yön ve olasılıklar hakkında düşünme eğilimindeyim.","Önemli olduğunu düşündüğüm hedeflerin peşinden sürekli olarak koşma eğilimindeyim."],
    INTJ: ["Uzun vadeli yön ve olasılıklar hakkında düşünme eğilimindeyim.","Karmaşık problemlerin yapısını ve kalıplarını anlamaya çalışma eğilimindeyim.","Bağımsız düşünme ve yargılama eğilimindeyim.","Hedeflerime ulaşmanın sistematik yollarını bulma eğilimindeyim.","Daha iyi yöntemlerin ve üst düzey sonuçların peşinde koşma eğilimindeyim."],
    ISTP: ["Sorunları mantıksal olarak analiz etme ve çözüm bulma eğilimindeyim.","İlk elden deneyim yoluyla bunun nasıl çalıştığını anlama eğilimindeyim.","Gerçekçi sorunlara pragmatik bir şekilde yanıt verme eğilimindeyim.","Duruma göre esnek davranma eğilimindeyim.","Yeni deneyimlere ve çeşitli aktivitelere açık olma eğilimindeyim."],
    ISTJ: ["Görevlerimi sonuna kadar sorumlu bir şekilde yerine getirme eğilimindeyim.","Gerçeklere ve spesifik bilgilere değer verme eğilimindeyim.","Planlamayı ve düzeni tercih etme eğilimindeyim.","Mantıklı ve gerçekçi çözümler arama eğilimindeyim.","İstikrarlı ve kanıtlanmış yöntemlere güvenme eğilimindeyim."],
    ISFP: ["Kendi değerlerime ve duygularıma değer verme eğilimindeyim.","Çevremdeki insanlara karşı sessiz, sıcak ve düşünceli olma eğilimindeyim.","Mevcut deneyimimi dikkatle gözlemleme eğilimindeyim.","Duruma göre esnek hareket etme eğilimindeyim.","Kendi tarzımı ve kişiliğimi doğal olarak ifade etme eğilimindeyim."],
    INFP: ["Kendi değerlerime ve anlamlarıma değer verme eğilimindeyim.","Diğer insanların olasılıklarını ve duygularını anlamaya çalışma eğilimindeyim.","Yeni fikirleri ve olasılıkları keşfetme eğilimindeyim.","Düşünmeyi ve kendimi yaratıcı bir şekilde ifade etmeyi seviyorum.","Benim için anlamlı olduğunu düşündüğüm şeylere derinlemesine dalma eğilimindeyim."],
    INTP: ["Fikirleri ve kavramları mantıksal olarak analiz etme eğilimindeyim.","Bir problemin ilkelerine ve yapısına derinlemesine dalma eğilimindeyim.","Mevcut yöntemleri sorgulama ve diğer olasılıkları keşfetme eğilimindeyim.","Bağımsız düşünmeyi tercih ederim.","Karmaşık sorunları anlama sürecinden keyif alma eğilimindeyim."],
    ESTP: ["Önümdeki durumu hızla anlayıp harekete geçme eğilimindeyim.","Doğrudan deneyimi ve hareketi tercih ederim.","Gerçekçi sorunları pragmatik olarak çözme eğilimindeyim.","Beklenmedik durumlara esnek bir şekilde yanıt verme eğilimindeyim.","Yeni deneyimlerden ve teşviklerden keyif alıyorum."],
    ESFP: ["İnsanlarla deneyimlerden keyif alıyorum.","Şimdiki anı canlı bir şekilde deneyimleme eğilimindeyim.","Çevremdeki insanların ruh hallerini ve ihtiyaçlarını hızla algılama eğilimindeyim.","İlk elden deneyim yoluyla öğrenmeyi tercih ederim.","Yeni aktivitelere ve keyifli deneyimlere aktif olarak katılma eğilimindeyim."],
    ENFP: ["Yeni olasılıkları keşfetme eğilimindeyim.","Fikirleri birleştirmeyi ve genişletmeyi seviyorum.","İnsanlarla ilişkilerde sıcak etkileşimlere değer verme eğilimindeyim.","Durumlara belirli bir şekilde yanıt vermek yerine esnek bir şekilde yanıt verme eğilimindeyim.","Yeni deneyimlere ve değişimlere açık olma eğilimindeyim."],
    ENTP: ["Yeni problemler için birçok olasılık düşünme eğilimindeyim.","Fikirleri mantıksal olarak analiz etmekten ve geliştirmekten hoşlanırım.","Mevcut yöntemleri sorgulama eğilimindeyim.","Yeni zorlukları ve değişiklikleri tercih ederim.","Çeşitli ilgi alanlarını özgürce keşfetme eğilimindeyim."],
    ESTJ: ["Hedefler belirleme ve bunları aktif olarak uygulama eğilimindeyim.","İnsanları organize etme ve sistematik çalışma eğilimindeyim.","Gerçekçi sonuçlara ve verimliliğe önem verme eğilimindeyim.","Açık standartları ve prosedürleri tercih edin.","İşimin sorumluluğunu almaya ve onunla ilerlemeye eğilimliyim."],
    ESFJ: ["Etrafımdaki insanlarla uyumlu ilişkilere değer verme eğilimindeyim.","Başkalarının ihtiyaçlarına çok dikkat etme eğilimindeyim.","Görevleri tamamlamak için birlikte çalışmayı tercih ederiz.","Vaatlere ve sorumluluklara değer veririm.","Etrafımdaki insanlara pratik yardım sağlamaya çalışıyorum."],
    ENFJ: ["Başkalarının duygularını ve ihtiyaçlarını çabuk fark etme eğilimindeyim.","İnsanların potansiyelini keşfetmeyi ve onlara yardımcı olmayı seviyorum.","Hedeflere insanlarla birlikte ulaşmayı tercih ederim.","İlişkilerde uyum ve işbirliğine değer veririz.","İnsanları önemli olduğunu düşündüğüm yöne yönlendirme eğilimindeyim."],
    ENTJ: ["Hedefler belirlemeye ve onları aktif olarak takip etmeye eğilimliyim.","Uzun vadeli yönler ve stratejiler hakkında düşünme eğilimindeyim.","Verimsiz bir yöntem keşfettiğimde onu iyileştirme eğilimindeyim.","Mantığa ve verimliliğe değer veriyorum.","Bir hedefe ulaşmak için insanları ve kaynakları sistematik olarak organize etme eğilimindeyim."]
  },

  it: {
    ISFJ: ["Tendo a prestare molta attenzione ai bisogni delle persone intorno a me.","Tendo a gestire il mio lavoro in modo meticoloso e sincero.","Tendo ad attribuire importanza a fatti e dettagli specifici.","Preferisco un ambiente stabile e sistematico.","Tendo ad essere coerente e leale con chi mi è vicino."],
    INFJ: ["Tendo a pensare profondamente al significato e alla connessione tra persone e situazioni.","Tendo a cercare di comprendere le emozioni e le motivazioni degli altri.","Tendo ad apprezzare i miei valori e il mio significato.","Tendo a pensare alla direzione e alle possibilità per il futuro.","Tendo a perseguire costantemente obiettivi che ritengo importanti."],
    INTJ: ["Tendo a pensare alla direzione e alle possibilità a lungo termine.","Tendo a cercare di comprendere la struttura e gli schemi di problemi complessi.","Tendo a pensare e giudicare in modo indipendente.","Tendo a trovare modi sistematici per raggiungere i miei obiettivi.","Tendo a perseguire metodi migliori e risultati di alto livello."],
    ISTJ: ["Tendo a svolgere i miei compiti in modo responsabile fino alla fine.","Tendo a dare valore ai fatti e alle informazioni specifiche.","Tendo a preferire la pianificazione e l'ordine.","Tendo a cercare soluzioni logiche e realistiche.","Tendo a fidarmi di metodi stabili e comprovati."],
    ISTP: ["Tendo ad analizzare i problemi in modo logico e a trovare soluzioni.","Tendo a capire come funziona attraverso l'esperienza diretta.","Tendo a rispondere pragmaticamente a problemi realistici.","Tendo ad agire in modo flessibile a seconda della situazione.","Tendo ad essere aperto a nuove esperienze e varie attività."],
    ISFP: ["Tendo ad apprezzare i miei valori e sentimenti.","Tendo ad essere tranquillo, caloroso e premuroso con le persone intorno a me.","Tendo ad osservare attentamente la mia esperienza attuale.","Tendo a muovermi in modo flessibile a seconda della situazione.","Tendo ad esprimere con naturalezza il mio stile e la mia personalità."],
    INFP: ["Tendo ad apprezzare i miei valori e il mio significato.","Tendo a cercare di comprendere le possibilità e le emozioni degli altri.","Tendo ad esplorare nuove idee e possibilità.","Mi piace pensare ed esprimermi in modo creativo.","Tendo ad essere profondamente immerso nelle cose che sento significative per me."],
    INTP: ["Tendo ad analizzare idee e concetti in modo logico.","Tendo ad approfondire i principi e la struttura di un problema.","Tendo a mettere in discussione i metodi esistenti ed esplorare altre possibilità.","Preferisco pensare in modo indipendente.","Tendo ad apprezzare il processo di comprensione di problemi complessi."],
    ESFP: ["Mi piacciono le esperienze con le persone.","Tendo a vivere vividamente il momento presente.","Tendo a percepire rapidamente lo stato d'animo e i bisogni delle persone intorno a me.","Preferisco imparare attraverso l'esperienza diretta.","Tendo a partecipare attivamente a nuove attività ed esperienze piacevoli."],
    ENFP: ["Tendo a esplorare nuove possibilità.","Mi piace connettere ed espandere le idee.","Tendo ad apprezzare le interazioni calorose nei rapporti con le persone.","Tendo a rispondere alle situazioni in modo flessibile piuttosto che in modo fisso.","Tendo ad essere aperto a nuove esperienze e cambiamenti."],
    ENTP: ["Tendo a pensare a molte possibilità per nuovi problemi.","Mi piace analizzare e sviluppare le idee in modo logico.","Tendo a mettere in discussione i metodi esistenti.","Preferisco nuove sfide e cambiamenti.","Tendo ad esplorare liberamente vari interessi."],
    ESTP: ["Tendo a comprendere rapidamente la situazione che ho di fronte e ad agire.","Prediligo l'esperienza diretta e il movimento.","Tendo a risolvere i problemi realistici in modo pragmatico.","Tendo a rispondere in modo flessibile a situazioni inaspettate.","Mi piacciono le nuove esperienze e gli stimoli."],
    ESTJ: ["Tendo a fissare obiettivi e ad implementarli attivamente.","Tendo a organizzare le persone e lavoro in modo sistematico.","Tendo a dare importanza ai risultati realistici e all’efficienza.","Preferire standard e procedure chiari.","Tendo ad assumermi la responsabilità del mio lavoro e ad andare avanti."],
    ENFJ: ["Tendo ad essere veloce nel riconoscere i sentimenti e i bisogni degli altri.","Mi piace scoprire il potenziale delle persone e aiutarle.","Preferisco raggiungere gli obiettivi insieme alle persone.","Apprezziamo l'armonia e la cooperazione nelle relazioni.","Tendo a guidare le persone nella direzione che ritengo importante."],
    ENTJ: ["Tendo a fissare obiettivi e a perseguirli attivamente.","Tendo a pensare a direzioni e strategie a lungo termine.","Quando scopro un metodo inefficiente, tendo a migliorarlo.","Apprezzo la logica e l'efficienza.","Tendo a organizzare sistematicamente persone e risorse per raggiungere un obiettivo."],
    ESFJ: ["Tendo ad apprezzare le relazioni armoniose con le persone intorno a me.","Tendo a prestare molta attenzione ai bisogni degli altri.","Preferiamo lavorare insieme per completare le attività.","Apprezzo le promesse e le responsabilità.","Tendo a cercare di fornire un aiuto pratico alle persone intorno a me."]
  },

  ru: {
    ISTJ: ["Я склонен ответственно выполнять свои задачи до конца.","Я склонен ценить факты и конкретную информацию.","Я предпочитаю планирование и порядок.","Я склонен искать логичные и реалистичные решения.","Я склонен доверять стабильным и проверенным методам."],
    ISFJ: ["Я склонен уделять пристальное внимание потребностям окружающих меня людей.","Я склонен относиться к своей работе тщательно и искренне.","Я склонен придавать значение конкретным фактам и деталям.","Я предпочитаю стабильную и систематическую среду.","Я склонен быть последовательным и лояльным к тем, кто мне близок."],
    INFJ: ["Я склонен глубоко задумываться о значении и связи между людьми и ситуациями.","Я стараюсь понять эмоции и мотивы других людей.","Я склонен ценить собственные ценности и смысл.","Я склонен думать о направлении и возможностях на будущее.","Я склонен последовательно добиваться целей, которые считаю важными."],
    INTJ: ["Я склонен думать о долгосрочном направлении и возможностях.","Я стараюсь понять структуру и закономерности сложных проблем.","Я склонен думать и судить независимо.","Я склонен находить систематические способы достижения своих целей.","Я склонен стремиться к лучшим методам и результатам высокого уровня."],
    ISTP: ["Я склонен логически анализировать проблемы и находить решения.","Я склонен понимать, как это работает, на собственном опыте.","Я склонен прагматично реагировать на реальные проблемы.","Я склонен действовать гибко в зависимости от ситуации.","Я склонен быть открытым к новому опыту и различным видам деятельности."],
    ISFP: ["Я склонен ценить собственные ценности и чувства.","Я склонен быть тихим, теплым и внимательным к окружающим меня людям.","Я склонен внимательно наблюдать за своим текущим опытом.","Я склонен действовать гибко в зависимости от ситуации.","Я склонен естественным образом выражать свой стиль и индивидуальность."],
    INFP: ["Я склонен ценить собственные ценности и смысл.","Я стараюсь понять возможности и эмоции других людей.","Я склонен исследовать новые идеи и возможности.","Мне нравится мыслить и выражать себя творчески.","Я склонен глубоко погружаться в вещи, которые, как мне кажется, имеют для меня значение."],
    INTP: ["Я склонен логически анализировать идеи и концепции.","Я склонен глубоко вникать в принципы и структуру проблемы.","Я склонен подвергать сомнению существующие методы и исследовать другие возможности.","Я предпочитаю думать независимо.","Мне нравится процесс понимания сложных проблем."],
    ESTP: ["Я склонен быстро понимать ситуацию, стоящую передо мной, и принимать меры.","Я предпочитаю непосредственный опыт и движение.","Я склонен решать реалистичные проблемы прагматично.","Я склонен гибко реагировать на непредвиденные ситуации.","Я наслаждаюсь новыми впечатлениями и стимуляцией."],
    ESFP: ["Мне нравится опыт общения с людьми.","Я склонен живо переживать настоящий момент.","Я склонен быстро улавливать настроение и потребности окружающих меня людей.","Я предпочитаю учиться на собственном опыте.","Я склонен активно участвовать в новых занятиях и приятных впечатлениях."],
    ENFP: ["Я склонен исследовать новые возможности.","Мне нравится объединять и расширять идеи.","Я склонен ценить теплое взаимодействие в отношениях с людьми.","Я склонен реагировать на ситуации гибко, а не заданным образом.","Я склонен быть открытым к новому опыту и изменениям."],
    ENTP: ["Я склонен думать о многих возможностях для новых проблем.","Мне нравится анализировать и логически развивать идеи.","Я склонен подвергать сомнению существующие методы.","Я предпочитаю новые вызовы и изменения.","Я склонен свободно исследовать различные интересы."],
    ESTJ: ["Я склонен ставить перед собой цели и активно их реализовывать.","Я склонен организовывать людей и работать систематически.","Я склонен придавать большое значение реалистичным результатам и эффективности.","Отдавайте предпочтение четким стандартам и процедурам.","Я склонен брать на себя ответственность за свою работу и двигаться вперед."],
    ESFJ: ["Я склонен ценить гармоничные отношения с окружающими меня людьми.","Я склонен уделять пристальное внимание потребностям других.","Мы предпочитаем работать вместе для выполнения задач.","Я ценю обещания и ответственность.","Я стараюсь оказывать практическую помощь окружающим меня людям."],
    ENFJ: ["Я склонен быстро распознавать чувства и потребности других людей.","Мне нравится раскрывать потенциал людей и помогать им.","Я предпочитаю достигать целей вместе с людьми.","Мы ценим гармонию и сотрудничество в отношениях.","Я склонен вести людей в том направлении, которое считаю важным."],
    ENTJ: ["Я склонен ставить перед собой цели и активно их добиваться.","Я склонен думать о долгосрочных направлениях и стратегиях.","Когда я обнаруживаю неэффективный метод, я стараюсь его улучшить.","Я ценю логику и эффективность.","Я склонен систематически организовывать людей и ресурсы для достижения цели."]
  },

  nl: {
    ISTJ: ["Ik heb de neiging mijn taken tot het einde toe op verantwoorde wijze uit te voeren.","Ik heb de neiging om feiten en specifieke informatie te waarderen.","Ik geef de voorkeur aan planning en orde.","Ik zoek graag naar logische en realistische oplossingen.","Ik heb de neiging om te vertrouwen op stabiele en bewezen methoden."],
    ISFJ: ["Ik heb de neiging om goed te letten op de behoeften van de mensen om mij heen.","Ik ga zorgvuldig en oprecht met mijn werk om.","Ik heb de neiging om belang te hechten aan specifieke feiten en details.","Ik geef de voorkeur aan een stabiele en systematische omgeving.","Ik ben doorgaans consistent en loyaal tegenover mijn naasten."],
    ISTP: ["Ik heb de neiging om problemen logisch te analyseren en oplossingen te vinden.","Ik heb de neiging om te begrijpen hoe het werkt door ervaring uit de eerste hand.","Ik heb de neiging om pragmatisch te reageren op realistische problemen.","Afhankelijk van de situatie handel ik flexibel.","Ik sta meestal open voor nieuwe ervaringen en verschillende activiteiten."],
    ISFP: ["Ik heb de neiging mijn eigen waarden en gevoelens te waarderen.","Ik ben meestal stil, warm en attent voor de mensen om mij heen.","Ik heb de neiging mijn huidige ervaringen zorgvuldig te observeren.","Afhankelijk van de situatie beweeg ik mij flexibel.","Ik heb de neiging om op natuurlijke wijze mijn eigen stijl en persoonlijkheid tot uitdrukking te brengen."],
    INFP: ["Ik heb de neiging mijn eigen waarden en betekenis te waarderen.","Ik heb de neiging om de mogelijkheden en emoties van anderen te begrijpen.","Ik heb de neiging om nieuwe ideeën en mogelijkheden te verkennen.","Ik hou ervan om creatief te denken en mezelf uit te drukken.","Ik heb de neiging om diep ondergedompeld te zijn in dingen waarvan ik denk dat ze betekenis voor mij hebben."],
    INTP: ["Ik heb de neiging om ideeën en concepten logisch te analyseren.","Ik heb de neiging om diep in de principes en structuur van een probleem te duiken.","Ik heb de neiging bestaande methoden in twijfel te trekken en andere mogelijkheden te verkennen.","Ik denk liever zelfstandig.","Ik geniet meestal van het proces van het begrijpen van complexe problemen."],
    INFJ: ["Ik heb de neiging om diep na te denken over de betekenis en het verband tussen mensen en situaties.","Ik heb de neiging om de emoties en motivaties van anderen te begrijpen.","Ik heb de neiging mijn eigen waarden en betekenis te waarderen.","Ik heb de neiging om na te denken over de richting en mogelijkheden voor de toekomst.","Ik heb de neiging om consequent doelen na te streven die ik belangrijk vind."],
    INTJ: ["Ik heb de neiging om na te denken over de richting en mogelijkheden op de lange termijn.","Ik heb de neiging om de structuur en patronen van complexe problemen te begrijpen.","Ik heb de neiging om onafhankelijk te denken en te oordelen.","Ik heb de neiging om systematische manieren te vinden om mijn doelen te bereiken.","Ik heb de neiging om betere methoden en resultaten op hoog niveau na te streven."],
    ESTP: ["Ik heb de neiging om snel de situatie voor mij te begrijpen en actie te ondernemen.","Ik geef de voorkeur aan directe ervaring en beweging.","Ik heb de neiging om realistische problemen pragmatisch op te lossen.","Ik heb de neiging flexibel te reageren op onverwachte situaties.","Ik geniet van nieuwe ervaringen en stimulatie."],
    ESFP: ["Ik geniet van ervaringen met mensen.","Ik heb de neiging om het huidige moment levendig te ervaren.","Ik heb de neiging om snel de stemming en behoeften van de mensen om mij heen waar te nemen.","Ik leer het liefst door ervaring uit de eerste hand.","Ik heb de neiging om actief deel te nemen aan nieuwe activiteiten en leuke ervaringen."],
    ENTP: ["Ik heb de neiging om veel mogelijkheden voor nieuwe problemen te bedenken.","Ik houd ervan om ideeën logisch te analyseren en uit te werken.","Ik heb de neiging bestaande methoden in twijfel te trekken.","Ik geef de voorkeur aan nieuwe uitdagingen en veranderingen.","Ik heb de neiging om vrijelijk verschillende interesses te verkennen."],
    ESTJ: ["Ik heb de neiging om doelen te stellen en deze actief uit te voeren.","Ik heb de neiging mensen te organiseren en systematisch te werken.","Ik heb de neiging om belang te hechten aan realistische resultaten en efficiëntie.","Geef de voorkeur aan duidelijke normen en procedures.","Ik heb de neiging om de verantwoordelijkheid voor mijn werk te nemen en ermee verder te gaan."],
    ESFJ: ["Ik heb de neiging om harmonieuze relaties met de mensen om mij heen te waarderen.","Ik heb de neiging om veel aandacht te schenken aan de behoeften van anderen.","Wij werken het liefst samen om taken uit te voeren.","Ik waardeer beloften en verantwoordelijkheden.","Ik probeer vaak praktische hulp te bieden aan de mensen om mij heen."],
    ENFJ: ["Ik heb de neiging om snel de gevoelens en behoeften van anderen te herkennen.","Ik vind het leuk om het potentieel van mensen te ontdekken en hen te helpen.","Het liefst bereik ik samen met mensen doelen.","Wij waarderen harmonie en samenwerking in relaties.","Ik heb de neiging mensen te leiden in de richting die ik belangrijk vind."],
    ENTJ: ["Ik heb de neiging om doelen te stellen en deze actief na te streven.","Ik heb de neiging om na te denken over richtingen en strategieën voor de lange termijn.","Wanneer ik een inefficiënte methode ontdek, heb ik de neiging deze te verbeteren.","Ik waardeer logica en efficiëntie.","Ik heb de neiging om systematisch mensen en middelen te organiseren om een ​​doel te bereiken."],
    ENFP: ["Ik heb de neiging om nieuwe mogelijkheden te verkennen.","Ik houd ervan om ideeën te verbinden en uit te breiden.","Ik heb de neiging warme interacties in relaties met mensen te waarderen.","Ik heb de neiging om flexibel op situaties te reageren in plaats van op een vaste manier.","Ik sta meestal open voor nieuwe ervaringen en veranderingen."]
  },

  pl: {
    ISTJ: ["Staram się odpowiedzialnie wykonywać swoje zadania do końca.","Cenię fakty i konkretne informacje.","Ja raczej wolę planowanie i porządek.","Staram się szukać logicznych i realistycznych rozwiązań.","Stawiam raczej na stabilne i sprawdzone metody."],
    ISFJ: ["Mam tendencję do zwracania szczególnej uwagi na potrzeby ludzi wokół mnie.","Do swojej pracy podchodzę skrupulatnie i szczerze.","Przywiązuję wagę do konkretnych faktów i szczegółów.","Preferuję stabilne i systematyczne środowisko.","Staram się być konsekwentny i lojalny wobec bliskich mi osób."],
    ISTP: ["Mam tendencję do logicznego analizowania problemów i znajdowania rozwiązań.","Zwykle rozumiem, jak to działa, dzięki doświadczeniu z pierwszej ręki.","Mam tendencję do reagowania pragmatycznie na realistyczne problemy.","Staram się działać elastycznie w zależności od sytuacji.","Jestem otwarty na nowe doświadczenia i różnorodne zajęcia."],
    ISFP: ["Mam tendencję do doceniania własnych wartości i uczuć.","Staram się być cicha, ciepła i troskliwa wobec ludzi wokół mnie.","Staram się uważnie obserwować swoje obecne doświadczenia.","Staram się poruszać elastycznie, w zależności od sytuacji.","Mam tendencję do naturalnego wyrażania własnego stylu i osobowości."],
    INFP: ["Mam tendencję do cenienia własnych wartości i znaczenia.","Staram się rozumieć możliwości i emocje innych ludzi.","Mam tendencję do odkrywania nowych pomysłów i możliwości.","Lubię myśleć i wyrażać się twórczo.","Mam tendencję do głębokiego zanurzania się w rzeczach, które uważam za mające dla mnie znaczenie."],
    INFJ: ["Mam tendencję do głębokiego myślenia o znaczeniu i powiązaniach między ludźmi i sytuacjami.","Staram się zrozumieć emocje i motywacje innych ludzi.","Mam tendencję do cenienia własnych wartości i znaczenia.","Zwykle myślę o kierunku i możliwościach na przyszłość.","Mam tendencję do konsekwentnego realizowania celów, które uważam za ważne."],
    INTJ: ["Zwykle myślę o długoterminowym kierunku i możliwościach.","Zwykle staram się zrozumieć strukturę i wzorce złożonych problemów.","Mam tendencję do samodzielnego myślenia i oceniania.","Mam tendencję do szukania systematycznych sposobów na osiągnięcie swoich celów.","Dążę do lepszych metod i wyników na wysokim poziomie."],
    INTP: ["Mam tendencję do logicznego analizowania pomysłów i koncepcji.","Mam tendencję do zagłębiania się w zasady i strukturę problemu.","Mam tendencję do kwestionowania istniejących metod i odkrywania innych możliwości.","Wolę myśleć samodzielnie.","Lubię proces rozumienia złożonych problemów."],
    ESTP: ["Zwykle szybko rozumiem sytuację, która mnie czeka i podejmuję działania.","Preferuję bezpośrednie doświadczenie i ruch.","Mam tendencję do rozwiązywania realistycznych problemów w sposób pragmatyczny.","Mam tendencję do elastycznego reagowania na nieoczekiwane sytuacje.","Lubię nowe doświadczenia i stymulację."],
    ESFP: ["Lubię doświadczenia z ludźmi.","Mam tendencję do żywego przeżywania chwili obecnej.","Mam tendencję do szybkiego dostrzegania nastroju i potrzeb otaczających mnie ludzi.","Preferuję naukę poprzez doświadczenie z pierwszej ręki.","Mam tendencję do aktywnego uczestniczenia w nowych zajęciach i przyjemnych doświadczeniach."],
    ENTP: ["Zwykle myślę o wielu możliwościach nowych problemów.","Lubię analizować i logicznie rozwijać pomysły.","Mam tendencję do kwestionowania istniejących metod.","Preferuję nowe wyzwania i zmiany.","Swobodnie rozwijam różnorodne zainteresowania."],
    ESTJ: ["Stawiam sobie cele i aktywnie je realizuję.","Mam tendencję do organizowania ludzi i pracy systematycznej.","Przywiązuję wagę do realistycznych wyników i efektywności.","Preferuj jasne standardy i procedury.","Staram się brać odpowiedzialność za swoją pracę i iść dalej."],
    ENFP: ["Mam tendencję do odkrywania nowych możliwości.","Lubię łączyć i rozwijać pomysły.","Cenię sobie ciepłe interakcje w relacjach z ludźmi.","Mam tendencję do reagowania na sytuacje elastycznie, a nie w ustalony sposób.","Jestem otwarty na nowe doświadczenia i zmiany."],
    ENFJ: ["Mam tendencję do szybkiego rozpoznawania uczuć i potrzeb innych ludzi.","Lubię odkrywać potencjał ludzi i pomagać im.","Wolę osiągać cele wspólnie z ludźmi.","Cenimy harmonię i współpracę w relacjach.","Mam tendencję do prowadzenia ludzi w kierunku, który uważam za ważny."],
    ENTJ: ["Mam tendencję do wyznaczania sobie celów i aktywnego ich realizowania.","Mam tendencję do myślenia o długoterminowych kierunkach i strategiach.","Kiedy odkrywam nieefektywną metodę, staram się ją udoskonalać.","Cenię logikę i efektywność.","Mam tendencję do systematycznego organizowania ludzi i zasobów, aby osiągnąć cel."],
    ESFJ: ["Cenię sobie harmonijne relacje z otaczającymi mnie ludźmi.","Mam tendencję do zwracania uwagi na potrzeby innych.","Preferujemy współpracę przy realizacji zadań.","Cenię obietnice i obowiązki.","Staram się zapewniać praktyczną pomoc osobom wokół mnie."]
  },

  ar: {
    ISTJ: ["أميل إلى تنفيذ مهامي بمسؤولية حتى النهاية.","أميل إلى تقدير الحقائق والمعلومات المحددة.","أنا أميل إلى تفضيل التخطيط والنظام.","أميل إلى البحث عن حلول منطقية وواقعية.","أنا أميل إلى الثقة في الأساليب المستقرة والمثبتة."],
    ISFJ: ["أميل إلى الاهتمام باحتياجات الأشخاص من حولي.","أميل إلى التعامل مع عملي بدقة وإخلاص.","أميل إلى إعطاء أهمية لحقائق وتفاصيل محددة.","أفضّل بيئة مستقرة ومنهجية.","أميل إلى أن أكون متسقًا ومخلصًا للمقربين مني."],
    INTJ: ["أميل إلى التفكير في الاتجاه والإمكانيات على المدى الطويل.","أميل إلى محاولة فهم بنية وأنماط المشكلات المعقدة.","أميل إلى التفكير والحكم بشكل مستقل.","أميل إلى إيجاد طرق منهجية لتحقيق أهدافي.","أميل إلى اتباع أساليب أفضل ونتائج عالية المستوى."],
    ISTP: ["أميل إلى تحليل المشاكل بشكل منطقي وإيجاد الحلول.","أميل إلى فهم كيفية عمله من خلال التجربة المباشرة.","أميل إلى الاستجابة بشكل عملي للمشاكل الواقعية.","أميل إلى التصرف بمرونة حسب الموقف.","أميل إلى الانفتاح على التجارب الجديدة والأنشطة المختلفة."],
    ISFP: ["أميل إلى تقدير قيمي ومشاعري.","أميل إلى أن أكون هادئًا ودافئًا ومراعيًا للأشخاص من حولي.","أميل إلى مراقبة تجربتي الحالية بعناية.","أميل إلى التحرك بمرونة حسب الموقف.","أميل إلى التعبير بشكل طبيعي عن أسلوبي وشخصيتي."],
    INFP: ["أنا أميل إلى تقدير القيم والمعنى الخاص بي.","أميل إلى محاولة فهم إمكانيات الآخرين وعواطفهم.","أميل إلى استكشاف أفكار وإمكانيات جديدة.","أحب أن أفكر وأعبر عن نفسي بشكل خلاق.","أميل إلى الانغماس بعمق في الأشياء التي أشعر أنها ذات معنى بالنسبة لي."],
    INFJ: ["أميل إلى التفكير بعمق في المعنى والارتباط بين الأشخاص والمواقف.","أميل إلى محاولة فهم مشاعر الآخرين ودوافعهم.","أنا أميل إلى تقدير القيم والمعنى الخاص بي.","أميل إلى التفكير في الاتجاه والإمكانيات للمستقبل.","أميل إلى متابعة الأهداف التي أعتقد أنها مهمة باستمرار."],
    ESTP: ["أميل إلى فهم الموقف الذي أمامي بسرعة واتخاذ الإجراءات اللازمة.","أفضّل الخبرة المباشرة والحركة.","أميل إلى حل المشكلات الواقعية بشكل عملي.","أميل إلى الاستجابة بمرونة للمواقف غير المتوقعة.","أنا أستمتع بالتجارب الجديدة والتحفيز."],
    ESFP: ["أنا أستمتع بالتجارب مع الناس.","أميل إلى تجربة اللحظة الحالية بوضوح.","أميل إلى إدراك مزاج واحتياجات الأشخاص من حولي بسرعة.","أفضّل التعلم من خلال التجربة المباشرة.","أميل إلى المشاركة بنشاط في الأنشطة الجديدة والتجارب الممتعة."],
    INTP: ["أميل إلى تحليل الأفكار والمفاهيم بشكل منطقي.","أميل إلى التعمق في مبادئ المشكلة وبنيتها.","أميل إلى التشكيك في الأساليب الحالية واستكشاف الاحتمالات الأخرى.","أفضل أن أفكر بشكل مستقل.","أميل إلى الاستمتاع بعملية فهم المشكلات المعقدة."],
    ENTP: ["أميل إلى التفكير في العديد من الاحتمالات لمشاكل جديدة.","أنا أستمتع بتحليل وتطوير الأفكار بشكل منطقي.","أنا أميل إلى التشكيك في الأساليب الحالية.","أفضّل التحديات والتغييرات الجديدة.","أميل إلى استكشاف الاهتمامات المختلفة بحرية."],
    ESTJ: ["أميل إلى تحديد الأهداف وتنفيذها بنشاط.","أميل إلى تنظيم الناس والعمل بشكل منهجي.","أنا أميل إلى إعطاء أهمية للنتائج الواقعية والكفاءة.","تفضل معايير وإجراءات واضحة.","أميل إلى تحمل مسؤولية عملي والمضي قدمًا فيه."],
    ENFP: ["أنا أميل إلى استكشاف إمكانيات جديدة.","أحب ربط الأفكار وتوسيعها.","أميل إلى تقدير التفاعلات الدافئة في العلاقات مع الناس.","أميل إلى الاستجابة للمواقف بمرونة وليس بطريقة محددة.","أميل إلى الانفتاح على التجارب والتغييرات الجديدة."],
    ESFJ: ["أميل إلى تقدير العلاقات المتناغمة مع الأشخاص من حولي.","أميل إلى إيلاء اهتمام وثيق لاحتياجات الآخرين.","نحن نفضل العمل معًا لإكمال المهام.","أنا أقدر الوعود والمسؤوليات.","أميل إلى محاولة تقديم المساعدة العملية للأشخاص من حولي."],
    ENFJ: ["أميل إلى أن أكون سريعًا في التعرف على مشاعر واحتياجات الآخرين.","أحب اكتشاف إمكانات الناس ومساعدتهم.","أفضّل تحقيق الأهداف مع الناس.","نحن نقدر الانسجام والتعاون في العلاقات.","أميل إلى قيادة الناس في الاتجاه الذي أعتقد أنه مهم."],
    ENTJ: ["أميل إلى تحديد الأهداف والسعي لتحقيقها بنشاط.","أميل إلى التفكير في التوجهات والاستراتيجيات طويلة المدى.","عندما أكتشف طريقة غير فعالة، فإنني أميل إلى تحسينها.","أنا أقدر المنطق والكفاءة.","أميل إلى تنظيم الأشخاص والموارد بشكل منهجي لتحقيق الهدف."]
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
      ["ko", "ja", "zh-CN", "zh-TW"].includes(currentLanguage)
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
