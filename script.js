/* =========================================================
   MBTI MATCH
   Compatibility Calculator
========================================================= */


/* =========================================================
   MBTI DATA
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
   POPULATE MBTI SELECTS
========================================================= */

function populateMbtiSelect(selectElement) {

  mbtiTypes.forEach(type => {

    const option = document.createElement("option");

    option.value = type;
    option.textContent = type;

    selectElement.appendChild(option);

  });

}

populateMbtiSelect(myMbtiSelect);
populateMbtiSelect(partnerMbtiSelect);


/* =========================================================
   SCORE 1 — HARMONY
   40 points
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


  // 소통 방식 — E/I + S/N — 8
  const communication =
    axisScore(a.axes.EI, b.axes.EI, 4) +
    axisScore(a.axes.SN, b.axes.SN, 4);


  // 감정 표현 — E/I + T/F — 8
  const emotion =
    axisScore(a.axes.EI, b.axes.EI, 4) +
    axisScore(a.axes.TF, b.axes.TF, 4);


  // 생활 리듬 — J/P + S/N — 7
  const lifestyle =
    axisScore(a.axes.JP, b.axes.JP, 3.5) +
    axisScore(a.axes.SN, b.axes.SN, 3.5);


  // 의사결정 — T/F + S/N — 7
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
========================================================= */

function calculateTagScore(tagsA, tagsB) {

  const commonTags = tagsA.filter(tag => tagsB.includes(tag));

  const commonCount = commonTags.length;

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
========================================================= */

function calculateChemistry(typeA, typeB) {

  const a = mbtiData[typeA];
  const b = mbtiData[typeB];


  // Common tags
  const commonResult = calculateTagScore(a.tags, b.tags);


  // Complementary tags
  let complementaryCount = 0;

  complementaryPairs.forEach(pair => {

    const aHasFirst = a.tags.includes(pair[0]);
    const aHasSecond = a.tags.includes(pair[1]);

    const bHasFirst = b.tags.includes(pair[0]);
    const bHasSecond = b.tags.includes(pair[1]);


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
    total: commonResult.score + complementaryScore,

    commonScore: commonResult.score,
    complementaryScore,

    commonTags: commonResult.commonTags,
    complementaryCount
  };

}


/* =========================================================
   FINAL CALCULATION
========================================================= */

function calculateCompatibility(typeA, typeB) {

  const harmony = calculateHarmony(typeA, typeB);

  const coordination = calculateCoordination(typeA, typeB);

  const chemistry = calculateChemistry(typeA, typeB);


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
    return "서로 자연스럽게 맞는 부분이 많고, 공통점과 보완점이 함께 나타나는 조합입니다.";
  }

  if (score >= 70) {
    return "비슷한 부분과 다른 부분이 함께 나타나는 조합입니다. 서로의 차이를 이해하면 관계의 장점을 발견할 수 있습니다.";
  }

  if (score >= 55) {
    return "서로 다른 성향이 비교적 뚜렷하게 나타나는 조합입니다. 차이를 이해하고 조율하는 과정이 중요할 수 있습니다.";
  }

  return "서로 다른 성향이 많이 나타나는 조합입니다. 차이를 관계의 특징으로 이해해보는 것이 도움이 될 수 있습니다.";

}


/* =========================================================
   TAG RENDERING
========================================================= */

function renderTags(element, tags) {

  element.innerHTML = "";

  tags.forEach(tag => {

    const span = document.createElement("span");

    span.className = "tag";
    span.textContent = tag;

    element.appendChild(span);

  });

}


/* =========================================================
   TRAIT RENDERING
========================================================= */

function renderTraits(element, traits) {

  element.innerHTML = "";

  traits.forEach(trait => {

    const li = document.createElement("li");

    li.textContent = trait;

    element.appendChild(li);

  });

}


/* =========================================================
   RELATIONSHIP ANALYSIS
========================================================= */

function renderAnalysis(typeA, typeB) {

  const a = mbtiData[typeA];
  const b = mbtiData[typeB];


  const commonTags =
    a.tags.filter(tag => b.tags.includes(tag));


  const differentTags =
    [
      ...a.tags.filter(tag => !b.tags.includes(tag)),
      ...b.tags.filter(tag => !a.tags.includes(tag))
    ];


  const commonPointsElement =
    document.getElementById("common-points");

  const differencePointsElement =
    document.getElementById("difference-points");

  const coordinationPointsElement =
    document.getElementById("coordination-points");


  commonPointsElement.innerHTML = "";
  differencePointsElement.innerHTML = "";
  coordinationPointsElement.innerHTML = "";


  if (commonTags.length === 0) {

    addAnalysisPoint(
      commonPointsElement,
      "공통 태그보다 서로 다른 성향이 더 뚜렷한 조합입니다."
    );

  } else {

    commonTags.forEach(tag => {

      addAnalysisPoint(
        commonPointsElement,
        `${tag}와 관련된 성향에서 공통점을 발견할 수 있습니다.`
      );

    });

  }


  if (differentTags.length === 0) {

    addAnalysisPoint(
      differencePointsElement,
      "주요 태그에서 공통된 성향이 많이 나타납니다."
    );

  } else {

    [...new Set(differentTags)].forEach(tag => {

      addAnalysisPoint(
        differencePointsElement,
        `${tag}와 관련된 성향에서 서로 다른 강점이 나타날 수 있습니다.`
      );

    });

  }


  addAnalysisPoint(
    coordinationPointsElement,
    "서로의 선호 방식이 다를 때 상대방의 방식을 바로 틀렸다고 판단하지 않는 것이 중요합니다."
  );

  addAnalysisPoint(
    coordinationPointsElement,
    "차이가 나타나는 영역에서는 두 사람이 편한 방식을 번갈아 사용하는 것도 하나의 방법입니다."
  );

}


function addAnalysisPoint(element, text) {

  const li = document.createElement("li");

  li.textContent = text;

  element.appendChild(li);

}


/* =========================================================
   RENDER RESULT
========================================================= */

function renderResult(typeA, typeB) {

  const result =
    calculateCompatibility(typeA, typeB);


  const a = mbtiData[typeA];
  const b = mbtiData[typeB];


  document.getElementById("result-my-type").textContent = typeA;
  document.getElementById("result-partner-type").textContent = typeB;


  document.getElementById("total-score").textContent =
    result.total;


  document.getElementById("score-description").textContent =
    getScoreDescription(result.total);


  document.getElementById("harmony-score").textContent =
    result.harmony;


  document.getElementById("coordination-score").textContent =
    Math.round(result.coordination.total);


  document.getElementById("chemistry-score").textContent =
    result.chemistry.total;


  // Progress bars

  document.getElementById("harmony-bar").style.width =
    `${(result.harmony / 40) * 100}%`;


  document.getElementById("coordination-bar").style.width =
    `${(result.coordination.total / 30) * 100}%`;


  document.getElementById("chemistry-bar").style.width =
    `${(result.chemistry.total / 30) * 100}%`;


  // Type information

  document.getElementById("my-type-title").textContent =
    typeA;

  document.getElementById("partner-type-title").textContent =
    typeB;


  renderTags(
    document.getElementById("my-tags"),
    a.tags
  );


  renderTags(
    document.getElementById("partner-tags"),
    b.tags
  );


  renderTraits(
    document.getElementById("my-traits"),
    a.traits
  );


  renderTraits(
    document.getElementById("partner-traits"),
    b.traits
  );


  renderAnalysis(typeA, typeB);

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

analyzeButton.addEventListener("click", () => {

  const myType = myMbtiSelect.value;
  const partnerType = partnerMbtiSelect.value;


  if (!myType || !partnerType) {

    alert("두 사람의 MBTI를 모두 선택해주세요.");

    return;

  }


  renderResult(myType, partnerType);

  showResultScreen();

});


/* =========================================================
   BACK / RESTART
========================================================= */

backButton.addEventListener("click", () => {

  showSelectionScreen();

});


restartButton.addEventListener("click", () => {

  showSelectionScreen();

});


brandLink.addEventListener("click", event => {

  event.preventDefault();

  showSelectionScreen();

});


/* =========================================================
   INFORMATION CONTENT
========================================================= */

function getCalculationContent() {

  return `

    <p class="modal-eyebrow">HOW IT IS CALCULATED</p>

    <h2>궁합 점수는<br>어떻게 계산하나요?</h2>

    <p>
      MBTI MATCH의 궁합 점수는 두 사람의 MBTI 네 가지 선호 지표와
      관계에서 참고할 수 있는 몇 가지 성향을 바탕으로 만든
      자체적인 참고 지표입니다.
    </p>

    <h3>01. 성향 조화 — 40점</h3>

    <p>
      E/I, S/N, T/F, J/P 네 가지 선호 지표를 각각 비교합니다.
      같은 선호가 나타나는 경우와 다른 선호가 나타나는 경우를
      구분해 기본적인 성향 차이를 살펴봅니다.
    </p>

    <h3>02. 관계 조율 — 30점</h3>

    <p>
      실제 관계에서 참고할 수 있는 네 가지 영역을 살펴봅니다.
    </p>

    <ul>
      <li>소통 방식</li>
      <li>감정 표현</li>
      <li>생활 리듬</li>
      <li>의사결정</li>
    </ul>

    <p>
      각 영역에서는 관련된 MBTI 선호 지표를 함께 비교합니다.
      성향이 같으면 자연스럽게 맞을 수 있는 부분을,
      다르면 서로 조율할 수 있는 차이를 살펴보는 방식입니다.
    </p>

    <h3>03. 관계 케미 — 30점</h3>

    <p>
      두 사람에게 공통적으로 나타나는 성향과,
      서로 다른 성향이 만들어낼 수 있는 보완 가능성을 함께 살펴봅니다.
    </p>

    <p>
      따라서 점수가 높다고 해서 반드시 좋은 관계라는 의미는 아니며,
      점수가 낮다고 해서 관계가 어렵다는 의미도 아닙니다.
      점수는 두 사람의 성향을 살펴보기 위한 하나의 참고값입니다.
    </p>

    <h3>점수를 이해하는 방법</h3>

    <p>
      MBTI MATCH가 중요하게 보는 것은 숫자 자체보다
      <strong>두 사람이 어떤 부분에서 비슷하고 어떤 부분에서 다른지</strong>입니다.
      서로 다른 성향도 이해하고 조율하는 방식에 따라
      관계에서 새로운 강점이 될 수 있습니다.
    </p>

  `;

}


function getMbtiContent() {

  return `

    <p class="modal-eyebrow">ABOUT MBTI</p>

    <h2>MBTI란 무엇인가요?</h2>

    <p>
      MBTI는 사람들이 정보를 받아들이고 판단하며
      생활하는 방식에서 나타나는 선호를 이해하기 위한 성격 유형 도구입니다.
    </p>

    <p>
      MBTI는 네 가지 선호 지표의 조합으로 16가지 유형을 구성합니다.
      여기서 중요한 것은 각각의 선호가 능력의 높고 낮음이나
      좋고 나쁨을 의미하지 않는다는 점입니다.
    </p>

    <h3>E / I — 에너지 방향</h3>

    <p>
      E(외향)와 I(내향)는 사람이 에너지를 사용하는 방식과
      외부 세계와 상호작용하는 선호를 살펴봅니다.
    </p>

    <h3>S / N — 정보 인식</h3>

    <p>
      S(감각)와 N(직관)은 정보를 받아들이고 바라보는 방식에서
      나타나는 선호를 살펴봅니다.
    </p>

    <h3>T / F — 판단 기준</h3>

    <p>
      T(사고)와 F(감정)은 결정을 내릴 때 주로 고려하는
      기준과 관점을 살펴봅니다.
    </p>

    <h3>J / P — 생활 방식</h3>

    <p>
      J(판단)와 P(인식)은 외부 환경에 대응하고
      생활을 구성하는 방식에서 나타나는 선호를 살펴봅니다.
    </p>

    <h3>MBTI를 관계에 사용할 때</h3>

    <p>
      MBTI 유형은 사람을 완전히 설명하는 고정된 규칙이 아닙니다.
      같은 유형 안에서도 사람마다 경험과 가치관이 다를 수 있습니다.
    </p>

    <p>
      따라서 MBTI MATCH에서도 유형을 이용해 상대방을 단정하기보다는
      서로의 성향 차이를 이해하기 위한 참고 자료로 활용하는 것을 권합니다.
    </p>

  `;

}


function getNoticeContent() {

  return `

    <p class="modal-eyebrow">A NOTE ABOUT COMPATIBILITY</p>

    <h2>MBTI 궁합에서<br>알아둘 점</h2>

    <h3>차이가 반드시 나쁜 것은 아닙니다.</h3>

    <p>
      서로 다른 성향은 관계에서 불편함을 만들 수도 있지만,
      동시에 서로에게 없는 관점이나 강점을 보완하는 계기가 될 수도 있습니다.
    </p>

    <h3>같다고 반드시 잘 맞는 것도 아닙니다.</h3>

    <p>
      비슷한 성향은 서로를 이해하기 쉽게 만들 수 있지만,
      같은 방식으로 생각하기 때문에 오히려 특정 상황에서
      비슷한 한계를 경험할 수도 있습니다.
    </p>

    <h3>점수보다 중요한 것은 이해와 조율입니다.</h3>

    <p>
      MBTI MATCH의 점수는 관계의 성공 여부를 판단하는 기준이 아닙니다.
      두 사람이 어떤 성향을 가지고 있고,
      어떤 차이를 이해하면 좋을지 살펴보기 위한 참고값입니다.
    </p>

    <h3>개인차가 존재합니다.</h3>

    <p>
      MBTI 유형이 같더라도 사람마다 성장 환경과 경험,
      가치관과 관계 방식은 다를 수 있습니다.
      실제 관계에서는 이러한 개인차가 매우 중요합니다.
    </p>

    <p>
      따라서 결과를 상대방을 판단하는 근거로 사용하기보다
      서로를 이해하기 위한 대화의 출발점으로 활용해보세요.
    </p>

  `;

}


function getTypesContent() {

  let typeCards = "";

  mbtiTypes.forEach(type => {

    const data = mbtiData[type];

    const tags = data.tags
      .map(tag => `<span>${tag}</span>`)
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

    <h2>16가지 MBTI 유형</h2>

    <p>
      아래 정보는 각 MBTI 유형에서 참고할 수 있는
      주요 성향을 간단하게 정리한 것입니다.
      실제 사람의 특성은 유형만으로 모두 설명할 수 없습니다.
    </p>

    <div class="modal-type-grid">
      ${typeCards}
    </div>

  `;

}


/* =========================================================
   FOOTER CONTENT
========================================================= */

function getPrivacyContent() {

  return `

    <p class="modal-eyebrow">PRIVACY POLICY</p>

    <h2>개인정보처리방침</h2>

    <h3>1. 개인정보 수집</h3>

    <p>
      MBTI MATCH는 서비스 이용 과정에서 불필요한 개인정보를
      직접 수집하지 않는 것을 원칙으로 합니다.
    </p>

    <p>
      MBTI 궁합 테스트는 별도의 회원가입 없이 이용할 수 있으며,
      사용자가 선택한 MBTI 정보는 궁합 결과를 계산하기 위한
      목적으로 브라우저에서 처리됩니다.
    </p>

    <h3>2. 개인정보 이용 목적</h3>

    <p>
      서비스 이용 과정에서 입력하거나 선택한 정보가 있는 경우,
      서비스 기능을 제공하고 궁합 결과를 표시하기 위한 목적으로만
      사용합니다.
    </p>

    <h3>3. 쿠키 및 광고 서비스</h3>

    <p>
      향후 서비스 운영 과정에서 Google AdSense 등 광고 서비스를
      이용할 수 있습니다. 광고 서비스 제공 과정에서 쿠키가
      사용될 수 있으며, 광고 제공 방식에 관한 사항은 해당
      광고 서비스 제공자의 정책에 따릅니다.
    </p>

    <h3>4. 제3자 제공</h3>

    <p>
      MBTI MATCH는 법령에 따른 경우를 제외하고 이용자의 개인정보를
      임의로 제3자에게 판매하거나 제공하지 않습니다.
    </p>

    <h3>5. 문의</h3>

    <p>
      개인정보처리방침과 관련한 문의는 아래 이메일로 보내주세요.
    </p>

    <p>
      <strong>rhymeofficial@naver.com</strong>
    </p>

    <h3>6. 방침의 변경</h3>

    <p>
      서비스의 변경 또는 관련 법령 및 정책의 변경에 따라
      개인정보처리방침의 내용이 변경될 수 있습니다.
    </p>

  `;

}


function getTermsContent() {

  return `

    <p class="modal-eyebrow">TERMS OF USE</p>

    <h2>이용약관</h2>

    <h3>1. 서비스 목적</h3>

    <p>
      MBTI MATCH는 두 사람의 MBTI 성향을 바탕으로
      관계에서 나타날 수 있는 특징을 살펴볼 수 있도록
      참고용 콘텐츠와 궁합 계산 기능을 제공하는 서비스입니다.
    </p>

    <h3>2. 서비스 이용</h3>

    <p>
      이용자는 본 서비스를 개인적인 참고 및 정보 확인의 목적으로
      이용할 수 있습니다.
    </p>

    <h3>3. 궁합 점수에 관한 안내</h3>

    <p>
      MBTI MATCH의 궁합 점수는 서비스 자체 기준에 따라 계산되는
      참고용 지표입니다.
    </p>

    <p>
      궁합 점수는 실제 관계의 성공 여부나 특정 관계의 결과를
      보장하거나 예측하는 정보가 아닙니다.
      점수만을 근거로 중요한 인간관계에 관한 결정을 내리는 것은
      권장하지 않습니다.
    </p>

    <h3>4. 콘텐츠 저작권</h3>

    <p>
      MBTI MATCH 사이트의 디자인, 문구, 서비스 구성 및
      자체 제작 콘텐츠는 별도의 표시가 없는 한
      MBTI MATCH에 권리가 있습니다.
    </p>

    <h3>5. 서비스 변경 및 중단</h3>

    <p>
      서비스 운영상 필요한 경우 일부 기능이나 콘텐츠가 변경되거나
      중단될 수 있습니다.
    </p>

    <h3>6. 책임의 제한</h3>

    <p>
      MBTI MATCH에서 제공하는 궁합 점수와 콘텐츠는 참고 목적으로
      제공되며, 이용자의 실제 관계에서 발생하는 결과에 대해
      특정한 결과를 보장하지 않습니다.
    </p>

    <h3>7. 약관의 변경</h3>

    <p>
      서비스 운영 또는 관련 기준의 변경에 따라 본 약관의 내용이
      변경될 수 있습니다.
    </p>

    <h3>문의</h3>

    <p>
      이용약관과 관련한 문의는
      <strong>rhymeofficial@naver.com</strong>으로 보내주세요.
    </p>

  `;

}


function getContactContent() {

  return `

    <p class="modal-eyebrow">CONTACT</p>

    <h2>문의하기</h2>

    <p>
      MBTI MATCH 이용 중 궁금한 점이나 오류를 발견하셨다면
      아래 이메일로 문의해주세요.
    </p>

    <h3>이메일</h3>

    <p>
      <strong>
        <a
          href="mailto:rhymeofficial@naver.com"
          style="text-decoration: underline;"
        >
          rhymeofficial@naver.com
        </a>
      </strong>
    </p>

    <h3>오류를 문의할 때</h3>

    <p>
      오류가 발생한 경우 사용 중인 기기와 브라우저,
      문제가 발생한 화면이나 상황을 함께 알려주시면
      확인하는 데 도움이 됩니다.
    </p>

  `;

}


/* =========================================================
   MODAL
========================================================= */

function openModal(type) {

  let content = "";


  if (type === "calculation") {
    content = getCalculationContent();
  }

  if (type === "mbti") {
    content = getMbtiContent();
  }

  if (type === "types") {
    content = getTypesContent();
  }

  if (type === "notice") {
    content = getNoticeContent();
  }

  if (type === "privacy") {
    content = getPrivacyContent();
  }

  if (type === "terms") {
    content = getTermsContent();
  }

  if (type === "contact") {
    content = getContactContent();
  }


  modalContent.innerHTML = content;

  contentModal.classList.remove("hidden");

  document.body.style.overflow = "hidden";

}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal() {

  contentModal.classList.add("hidden");

  document.body.style.overflow = "";

}


/* =========================================================
   INFORMATION BUTTONS
========================================================= */

document.querySelectorAll("[data-content]").forEach(button => {

  button.addEventListener("click", () => {

    const contentType =
      button.dataset.content;

    openModal(contentType);

  });

});


headerInfoButton.addEventListener("click", () => {

  openModal("calculation");

});


modalClose.addEventListener("click", () => {

  closeModal();

});


modalOverlay.addEventListener("click", () => {

  closeModal();

});


document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    !contentModal.classList.contains("hidden")
  ) {

    closeModal();

  }

});


/* =========================================================
   INITIAL STATE
========================================================= */

console.log("MBTI MATCH loaded successfully.");