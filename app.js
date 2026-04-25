const vesselProfiles = {
  glass: { name: "玻璃杯", extraction: -4, aroma: -1, bitter: -2 },
  gaiwan: { name: "盖碗", extraction: 0, aroma: 4, bitter: 0 },
  pot: { name: "紫砂壶", extraction: 6, aroma: 2, bitter: 4 },
  boil: { name: "煮茶壶", extraction: 14, aroma: -3, bitter: 10 },
};

const teas = [
  {
    id: "green",
    name: "绿茶",
    englishName: "Green Tea",
    icon: "assets/icon-green.svg",
    categoryType: "基本茶类",
    process: "杀青、揉捻、干燥",
    subTypes: ["炒青", "烘青", "蒸青", "晒青"],
    examples: ["西湖龙井", "碧螺春", "黄山毛峰", "信阳毛尖"],
    origin: "浙江、江苏、安徽、河南、四川等地，名优绿茶多看嫩度和产区风格。",
    aroma: "豆香、栗香、嫩香、清花香",
    flavor: "清鲜、微甜、回甘快，茶汤以浅绿或黄绿为主。",
    texture: "轻盈爽口，适合低温短泡。",
    storage: "密封、避光、低温保存，开封后尽快喝完。",
    bestFor: "春夏清饮、办公室杯泡、新手入门。",
    spectrumTone: "浅绿明亮",
    spectrumPosition: 8,
    tempRange: [75, 90],
    timeRange: [20, 90],
    leafRange: [2, 5],
    defaultTemp: 82,
    defaultTime: 45,
    defaultLeaf: 3,
    waterMl: 150,
    infusions: "3-4 泡",
    ware: "玻璃杯、盖碗",
    summary: "低温快出，保留鲜爽和清香。",
    liquorColor: "#b6d96a",
    liquorDeep: "#6f8f3a",
    accent: "#5aa45b",
    accent2: "#d6c75b",
    steps: [
      ["温杯", "热水轻烫杯壁，倒净后降温到 80-85C。"],
      ["投茶", "150ml 水配 3g 茶，嫩芽茶可略少。"],
      ["注水", "沿杯壁缓注，避免沸水直冲嫩叶。"],
      ["出汤", "35-45 秒后分离茶水，汤色浅绿明亮。"],
      ["续泡", "每泡增加 10-15 秒，滋味变淡即停。"],
    ],
    mistakes: ["水温过高会苦涩", "久闷会失去鲜爽", "茶叶冷藏需密封防串味"],
  },
  {
    id: "white",
    name: "白茶",
    englishName: "White Tea",
    icon: "assets/icon-white.svg",
    categoryType: "基本茶类",
    process: "萎凋、干燥",
    subTypes: ["白毫银针", "白牡丹", "贡眉/寿眉"],
    examples: ["白毫银针", "白牡丹", "贡眉", "寿眉"],
    origin: "福建福鼎、政和、建阳等地代表性强，云南白茶近年也常见。",
    aroma: "毫香、花香、蜜香、枣香",
    flavor: "新茶清甜，老茶更醇和，汤色从杏黄到橙黄。",
    texture: "甜润柔和，适合慢慢拉长浸泡。",
    storage: "避光、干燥、无异味，长期存放要防潮。",
    bestFor: "想要低刺激、甜润口感或老茶煮饮的人。",
    spectrumTone: "杏黄透亮",
    spectrumPosition: 22,
    tempRange: [85, 100],
    timeRange: [35, 140],
    leafRange: [3, 6],
    defaultTemp: 92,
    defaultTime: 60,
    defaultLeaf: 4,
    waterMl: 150,
    infusions: "5-7 泡",
    ware: "盖碗、玻璃壶",
    summary: "轻柔注水，甜感和毫香会更清晰。",
    liquorColor: "#e5d88c",
    liquorDeep: "#b99c4a",
    accent: "#bfc49e",
    accent2: "#e0bd5b",
    steps: [
      ["温器", "用热水温盖碗，让干茶香气先醒。"],
      ["投茶", "散茶 4g 左右，寿眉可按口味略增。"],
      ["润茶", "老白茶可快进快出一遍，新白茶可省略。"],
      ["出汤", "首泡 50-70 秒，汤色杏黄即可。"],
      ["续泡", "每泡增加 15-25 秒，老白茶也可煮饮。"],
    ],
    mistakes: ["新白茶别长时间沸水闷泡", "老白茶煮饮前先醒茶", "干燥避光存放"],
  },
  {
    id: "yellow",
    name: "黄茶",
    englishName: "Yellow Tea",
    icon: "assets/icon-yellow.svg",
    categoryType: "基本茶类",
    process: "杀青、闷黄、干燥",
    subTypes: ["黄芽茶", "黄小茶", "黄大茶"],
    examples: ["君山银针", "蒙顶黄芽", "霍山黄芽", "北港毛尖"],
    origin: "湖南、四川、安徽等传统产区，整体产量较少。",
    aroma: "甜香、嫩香、熟栗香",
    flavor: "黄汤黄叶，鲜爽比绿茶更柔，苦涩更低。",
    texture: "细腻柔润，适合中温短泡。",
    storage: "密封防潮，避免高温和强光。",
    bestFor: "喜欢绿茶清爽但想要更柔和汤感的人。",
    spectrumTone: "嫩黄明亮",
    spectrumPosition: 36,
    tempRange: [80, 95],
    timeRange: [30, 100],
    leafRange: [2, 5],
    defaultTemp: 88,
    defaultTime: 55,
    defaultLeaf: 3,
    waterMl: 150,
    infusions: "3-5 泡",
    ware: "玻璃杯、盖碗",
    summary: "水温介于绿茶和红茶之间，突出甜润黄汤。",
    liquorColor: "#e8c84b",
    liquorDeep: "#b8872f",
    accent: "#d4a92c",
    accent2: "#88a75c",
    steps: [
      ["温杯", "玻璃杯更适合观察芽叶起落。"],
      ["投茶", "芽茶 3g 足够，粗老料可略增。"],
      ["注水", "85-90C 环壁注水，减少闷苦。"],
      ["观汤", "45-60 秒后黄汤明亮即可出汤。"],
      ["续泡", "每泡延长 15 秒，保持甜润口感。"],
    ],
    mistakes: ["沸水久泡会遮住嫩甜", "别用过重茶具压住观赏性", "黄茶存量少，先少量试泡"],
  },
  {
    id: "oolong",
    name: "乌龙茶",
    englishName: "Oolong Tea",
    icon: "assets/icon-oolong.svg",
    categoryType: "基本茶类",
    process: "萎凋、做青、炒青、揉捻、烘焙",
    subTypes: ["闽南乌龙", "闽北乌龙", "广东乌龙", "台湾乌龙", "其他乌龙"],
    examples: ["铁观音", "大红袍", "凤凰单丛", "冻顶乌龙"],
    origin: "福建安溪、武夷山，广东潮州，台湾南投等地风格差异明显。",
    aroma: "兰花香、果香、岩韵、焙火香",
    flavor: "香气层次多，轻焙清扬，重焙厚实。",
    texture: "汤感有骨架，适合高温短泡多轮变化。",
    storage: "清香型防潮冷藏，焙火型避光密封常温即可。",
    bestFor: "想体验香气变化、盖碗功夫泡和多泡次的人。",
    spectrumTone: "橙金透亮",
    spectrumPosition: 54,
    tempRange: [90, 100],
    timeRange: [6, 45],
    leafRange: [5, 9],
    defaultTemp: 98,
    defaultTime: 10,
    defaultLeaf: 7,
    waterMl: 110,
    infusions: "7-10 泡",
    ware: "盖碗、紫砂壶",
    summary: "高温快冲激发香气，短泡多轮看层次。",
    liquorColor: "#c9783e",
    liquorDeep: "#8b442b",
    accent: "#c76d36",
    accent2: "#d7b35b",
    steps: [
      ["温壶", "盖碗或紫砂壶用沸水充分预热。"],
      ["投茶", "110ml 盖碗投 7g，条索茶可稍松。"],
      ["醒茶", "沸水快进快出，打开焙火和花果香。"],
      ["出汤", "首泡 8-12 秒，后续按香气递增。"],
      ["闻香", "看杯盖香、汤香、挂杯香的变化。"],
    ],
    mistakes: ["水温低会香气打不开", "单丛别长闷", "重焙火茶先醒茶更稳"],
  },
  {
    id: "red",
    name: "红茶",
    englishName: "Black Tea",
    icon: "assets/icon-red.svg",
    categoryType: "基本茶类",
    process: "萎凋、揉捻、发酵、干燥",
    subTypes: ["红碎茶", "工夫红茶", "小种红茶"],
    examples: ["祁门红茶", "正山小种", "滇红", "金骏眉"],
    origin: "安徽祁门、福建武夷山、云南凤庆等地代表性强。",
    aroma: "蜜香、花果香、松烟香、焦糖香",
    flavor: "红汤甜醇，嫩芽红茶细腻，工夫红茶更厚。",
    texture: "温润顺滑，可清饮，也适合调饮。",
    storage: "密封防潮，常温避光保存。",
    bestFor: "早餐茶、奶茶基底、喜欢甜香和稳定口感的人。",
    spectrumTone: "红亮琥珀",
    spectrumPosition: 70,
    tempRange: [85, 100],
    timeRange: [40, 150],
    leafRange: [3, 6],
    defaultTemp: 93,
    defaultTime: 75,
    defaultLeaf: 4,
    waterMl: 150,
    infusions: "4-6 泡",
    ware: "盖碗、瓷壶",
    summary: "中高温稳定释放甜香，清饮调饮都适合。",
    liquorColor: "#c84f38",
    liquorDeep: "#7b2d25",
    accent: "#ba4b35",
    accent2: "#d29a4d",
    steps: [
      ["温杯", "瓷器温热后更能保留甜香。"],
      ["投茶", "150ml 水配 4g，条索粗壮可略增。"],
      ["注水", "90-95C 注水，避免猛烈冲碎嫩芽。"],
      ["出汤", "首泡 60-90 秒，汤色红亮即可。"],
      ["调饮", "浓泡可加奶，清饮则缩短浸泡。"],
    ],
    mistakes: ["久闷会酸涩", "金骏眉等嫩芽红茶别用滚水猛冲", "调饮需适当加大浓度"],
  },
  {
    id: "dark",
    name: "黑茶",
    englishName: "Dark Tea",
    icon: "assets/icon-dark.svg",
    categoryType: "基本茶类",
    process: "杀青、揉捻、渥堆、干燥",
    subTypes: ["湖南黑茶", "四川黑茶", "湖北黑茶", "广西黑茶", "云南黑茶", "其他黑茶"],
    examples: ["普洱熟茶", "安化黑茶", "六堡茶", "藏茶"],
    origin: "云南、湖南、广西、四川、湖北等地，紧压和陈化风格常见。",
    aroma: "陈香、木香、菌花香、槟榔香",
    flavor: "红浓或深褐，滋味醇厚，陈化后更圆润。",
    texture: "厚重顺滑，适合沸水、醒茶、煮饮。",
    storage: "通风、干燥、无异味，避免密闭潮湿。",
    bestFor: "秋冬煮饮、餐后饮用、喜欢厚重陈香的人。",
    spectrumTone: "红浓深褐",
    spectrumPosition: 86,
    tempRange: [95, 100],
    timeRange: [8, 80],
    leafRange: [4, 8],
    defaultTemp: 100,
    defaultTime: 15,
    defaultLeaf: 6,
    waterMl: 120,
    infusions: "8-12 泡",
    ware: "盖碗、紫砂壶、煮茶壶",
    summary: "沸水醒茶，厚度和陈香来自高温与续泡。",
    liquorColor: "#6d3d2d",
    liquorDeep: "#2f201b",
    accent: "#70412e",
    accent2: "#c38d48",
    steps: [
      ["撬茶", "紧压茶沿纹理轻撬，减少碎末。"],
      ["醒茶", "沸水快洗 1-2 次，唤醒陈香。"],
      ["冲泡", "100C 注水，首泡 10-20 秒。"],
      ["出汤", "汤色红浓透亮即可，不必久闷。"],
      ["煮饮", "淡后可转煮，口感更醇厚。"],
    ],
    mistakes: ["碎茶太多会浑浊", "仓味重需醒茶", "煮饮不要一直大火翻滚"],
  },
  {
    id: "flower",
    name: "再加工茶",
    englishName: "Reprocessed",
    icon: "assets/icon-flower.svg",
    categoryType: "再加工茶类",
    process: "窨花、紧压、袋泡、粉碎",
    subTypes: ["花茶", "紧压茶", "袋泡茶", "粉茶"],
    examples: ["茉莉花茶", "沱茶", "袋泡红茶", "抹茶"],
    origin: "以基本茶类为茶底，常见于福建、广西、云南和各类现代茶饮加工场景。",
    aroma: "花香、茶底香、焙香或粉茶鲜香",
    flavor: "取决于茶底和加工方式，重点是香气干净、茶味不空。",
    texture: "灵活度高，需按原茶底和形态调整。",
    storage: "花茶防串味，粉茶防潮避光，袋泡茶注意密封。",
    bestFor: "日常快速冲泡、调饮、办公室和旅行场景。",
    spectrumTone: "金黄花香",
    spectrumPosition: 96,
    tempRange: [80, 95],
    timeRange: [25, 120],
    leafRange: [2, 6],
    defaultTemp: 88,
    defaultTime: 60,
    defaultLeaf: 3.5,
    waterMl: 150,
    infusions: "按茶底",
    ware: "玻璃杯、马克杯、茶壶",
    summary: "先判断茶底，再按香气和形态微调。",
    liquorColor: "#dcb66a",
    liquorDeep: "#a56835",
    accent: "#b88242",
    accent2: "#d9c75c",
    steps: [
      ["辨茶底", "花茶多以绿茶为底，紧压茶看原料类型。"],
      ["控水温", "绿茶底用 80-85C，红茶和黑茶底可更高。"],
      ["投茶", "袋泡茶按包数，散茶按 3-5g / 150ml。"],
      ["出汤", "先短泡试浓度，香气足即可饮用。"],
      ["调整", "香气弱升温，苦涩重则缩短时间。"],
    ],
    mistakes: ["茉莉花茶不宜久闷", "袋泡茶别反复挤压", "粉茶需避免结块"],
  },
];

const phases = ["温杯", "投茶", "注水", "出汤", "分汤"];
let activeId = "green";
let brewTimer = null;
let simulator = {
  temp: 82,
  time: 45,
  leaf: 3,
  vessel: "gaiwan",
};

const nodes = {
  root: document.documentElement,
  switcher: document.querySelector("#teaSwitcher"),
  grid: document.querySelector("#teaGrid"),
  stage: document.querySelector("#gaiwanScene"),
  liquid: document.querySelector(".tea-liquid"),
  brewButton: document.querySelector("#brewButton"),
  activeTeaName: document.querySelector("#activeTeaName"),
  paramTemp: document.querySelector("#paramTemp"),
  paramLeaf: document.querySelector("#paramLeaf"),
  paramTime: document.querySelector("#paramTime"),
  tempControl: document.querySelector("#tempControl"),
  timeControl: document.querySelector("#timeControl"),
  leafControl: document.querySelector("#leafControl"),
  extractScore: document.querySelector("#extractScore"),
  aromaScore: document.querySelector("#aromaScore"),
  bitterScore: document.querySelector("#bitterScore"),
  brewDiagnosis: document.querySelector("#brewDiagnosis"),
  guideTeaName: document.querySelector("#guideTeaName"),
  guideSummary: document.querySelector("#guideSummary"),
  guideWare: document.querySelector("#guideWare"),
  guideInfusions: document.querySelector("#guideInfusions"),
  stepsList: document.querySelector("#stepsList"),
  brewPhase: document.querySelector("#brewPhase"),
  brewCountdown: document.querySelector("#brewCountdown"),
  brewProgress: document.querySelector("#brewProgress"),
  spectrumAxis: document.querySelector("#spectrumAxis"),
  spectrumName: document.querySelector("#spectrumName"),
  spectrumTone: document.querySelector("#spectrumTone"),
  teaDetail: document.querySelector("#teaDetail"),
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getTea(id) {
  return teas.find((tea) => tea.id === id) || teas[0];
}

function setTheme(tea) {
  nodes.root.style.setProperty("--accent", tea.accent);
  nodes.root.style.setProperty("--accent-2", tea.accent2);
  nodes.root.style.setProperty("--liquor", tea.liquorColor);
  nodes.root.style.setProperty("--liquor-deep", tea.liquorDeep);
}

function setSimulatorDefaults(tea) {
  simulator = {
    temp: tea.defaultTemp,
    time: tea.defaultTime,
    leaf: tea.defaultLeaf,
    vessel: tea.id === "dark" ? "pot" : "gaiwan",
  };

  nodes.tempControl.min = tea.tempRange[0];
  nodes.tempControl.max = tea.tempRange[1];
  nodes.tempControl.value = simulator.temp;
  nodes.timeControl.min = tea.timeRange[0];
  nodes.timeControl.max = tea.timeRange[1];
  nodes.timeControl.value = simulator.time;
  nodes.leafControl.min = tea.leafRange[0];
  nodes.leafControl.max = tea.leafRange[1];
  nodes.leafControl.value = simulator.leaf;
}

function renderSwitcher() {
  nodes.switcher.innerHTML = teas
    .map(
      (tea) => `
        <button class="tea-tab" type="button" data-tea="${tea.id}" aria-label="${tea.name}" aria-pressed="${tea.id === activeId}">
          <img src="${tea.icon}" alt="" />
        </button>
      `,
    )
    .join("");
}

function renderGrid() {
  nodes.grid.innerHTML = teas
    .map(
      (tea) => `
        <article class="tea-card ${tea.id === activeId ? "is-active" : ""}" data-tea="${tea.id}" tabindex="0">
          <img src="${tea.icon}" alt="" />
          <h3>${tea.name}</h3>
          <small>${tea.categoryType} / ${tea.spectrumTone}</small>
          <p>${tea.process}</p>
          <div class="tag-row">
            ${tea.subTypes.slice(0, 3).map((item) => `<span>${item}</span>`).join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderSpectrum() {
  nodes.spectrumAxis.innerHTML = teas
    .map(
      (tea) => `
        <button
          class="spectrum-node"
          type="button"
          data-tea="${tea.id}"
          aria-label="${tea.name}"
          aria-pressed="${tea.id === activeId}"
          style="left:${tea.spectrumPosition}%; --node-color:${tea.liquorColor}"
        ></button>
      `,
    )
    .join("");
}

function renderGuide(tea) {
  nodes.guideTeaName.textContent = tea.name;
  nodes.guideSummary.textContent = tea.summary;
  nodes.guideWare.textContent = tea.ware;
  nodes.guideInfusions.textContent = tea.infusions;
  nodes.stepsList.innerHTML = tea.steps
    .map(
      ([title, copy], index) => `
        <article class="step-card">
          <span>${index + 1}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `,
    )
    .join("");
}

function renderDetail(tea) {
  nodes.teaDetail.innerHTML = `
    <div>
      <div class="detail-title">
        <img src="${tea.icon}" alt="" />
        <div>
          <h3>${tea.name}</h3>
          <span>${tea.englishName} / ${tea.categoryType}</span>
        </div>
      </div>
      <div class="detail-list">
        <div>
          <strong>代表茶</strong>
          <p>${tea.examples.join("、")}</p>
        </div>
        <div>
          <strong>主要产区</strong>
          <p>${tea.origin}</p>
        </div>
        <div>
          <strong>储存建议</strong>
          <p>${tea.storage}</p>
        </div>
      </div>
    </div>
    <div class="detail-metrics">
      <div>
        <strong>香气</strong>
        <p>${tea.aroma}</p>
      </div>
      <div>
        <strong>口感</strong>
        <p>${tea.flavor}</p>
      </div>
      <div>
        <strong>汤感</strong>
        <p>${tea.texture}</p>
      </div>
      <div>
        <strong>适合场景</strong>
        <p>${tea.bestFor}</p>
      </div>
      <div>
        <strong>常见误区</strong>
        <p>${tea.mistakes.join("；")}</p>
      </div>
      <div>
        <strong>参数基准</strong>
        <p>${tea.defaultTemp}C / ${tea.defaultLeaf}g / ${tea.waterMl}ml / ${tea.defaultTime}s</p>
      </div>
    </div>
  `;
}

function updateVesselButtons() {
  document.querySelectorAll("[data-vessel]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.vessel === simulator.vessel));
  });
}

function getSimulatorScores(tea) {
  const vessel = vesselProfiles[simulator.vessel];
  const tempDelta = simulator.temp - tea.defaultTemp;
  const timeRatio = simulator.time / tea.defaultTime;
  const leafRatio = simulator.leaf / tea.defaultLeaf;
  const boilPenalty = simulator.vessel === "boil" && tea.id !== "dark" && tea.id !== "white" ? 18 : 0;

  const extract = clamp(66 + tempDelta * 1.15 + (timeRatio - 1) * 24 + (leafRatio - 1) * 18 + vessel.extraction, 12, 99);
  const aroma = clamp(84 - Math.abs(tempDelta) * 1.4 - Math.max(0, timeRatio - 1.45) * 14 + vessel.aroma - boilPenalty * 0.35, 8, 99);
  const bitter = clamp(12 + Math.max(0, tempDelta) * 2.4 + Math.max(0, timeRatio - 1) * 34 + Math.max(0, leafRatio - 1.08) * 18 + vessel.bitter + boilPenalty, 0, 99);

  return {
    extract: Math.round(extract),
    aroma: Math.round(aroma),
    bitter: Math.round(bitter),
  };
}

function getDiagnosis(scores, tea) {
  if (scores.bitter >= 62) return `${tea.name} 现在偏重，建议降低水温或提前出汤。`;
  if (scores.extract <= 42) return "萃取偏淡，可以升温、加时或增加投茶量。";
  if (scores.aroma <= 48) return "香气被压住了，缩短浸泡并保持器具预热会更稳。";
  if (scores.extract >= 78 && scores.bitter < 45) return "浓度充足但苦涩可控，适合做一泡饱满茶汤。";
  return "参数稳定，适合清晰出汤。";
}

function updateSimulator() {
  const tea = getTea(activeId);
  const scores = getSimulatorScores(tea);
  const glow = clamp(scores.extract / 210, 0.12, 0.46);
  const height = clamp(9 + scores.extract / 17, 10, 15);

  nodes.paramTemp.textContent = `${simulator.temp}C`;
  nodes.paramTime.textContent = `${simulator.time}s`;
  nodes.paramLeaf.textContent = `${Number(simulator.leaf).toFixed(1)}g / ${tea.waterMl}ml`;
  nodes.extractScore.textContent = scores.extract;
  nodes.aromaScore.textContent = scores.aroma;
  nodes.bitterScore.textContent = scores.bitter;
  nodes.brewDiagnosis.textContent = getDiagnosis(scores, tea);
  nodes.spectrumName.textContent = tea.name;
  nodes.spectrumTone.textContent = tea.spectrumTone;
  nodes.root.style.setProperty("--liquor-glow", glow);
  nodes.liquid.style.height = `${height}%`;
  nodes.liquid.style.opacity = String(clamp(0.62 + scores.extract / 230, 0.66, 0.96));
  nodes.stage.dataset.vessel = simulator.vessel;
  updateVesselButtons();
}

function selectTea(id) {
  activeId = id;
  const tea = getTea(id);
  setTheme(tea);
  setSimulatorDefaults(tea);
  nodes.activeTeaName.textContent = tea.name;
  renderSwitcher();
  renderGrid();
  renderSpectrum();
  renderGuide(tea);
  renderDetail(tea);
  updateSimulator();
  resetBrew();
}

function resetBrew() {
  clearInterval(brewTimer);
  brewTimer = null;
  nodes.stage.classList.remove("is-brewing");
  nodes.stage.dataset.phase = "idle";
  nodes.brewPhase.textContent = "温杯";
  nodes.brewCountdown.textContent = "准备";
  nodes.brewProgress.style.width = "0%";
}

function setScenePhase(phase) {
  nodes.stage.dataset.phase = phase;
}

function previewScenePhase(phase) {
  clearInterval(brewTimer);
  brewTimer = null;
  nodes.stage.classList.remove("is-brewing");
  setScenePhase(phase);
  const labels = {
    pour: "注水",
    steep: "浸泡",
    serve: "出汤",
  };
  nodes.brewPhase.textContent = labels[phase] || "温杯";
  nodes.brewCountdown.textContent = "演示";
  nodes.brewProgress.style.width = phase === "pour" ? "38%" : phase === "steep" ? "68%" : "92%";
}

function startBrew() {
  clearInterval(brewTimer);
  const duration = clamp(simulator.time * 90, 4200, 14000);
  const started = Date.now();
  nodes.stage.classList.remove("is-brewing");
  setScenePhase("warm");
  requestAnimationFrame(() => nodes.stage.classList.add("is-brewing"));

  brewTimer = setInterval(() => {
    const elapsed = Date.now() - started;
    const ratio = Math.min(elapsed / duration, 1);
    const phaseIndex = Math.min(Math.floor(ratio * phases.length), phases.length - 1);
    const shownSeconds = Math.max(0, Math.ceil(simulator.time * (1 - ratio)));
    const visualPhase = ratio < 0.18 ? "warm" : ratio < 0.42 ? "pour" : ratio < 0.76 ? "steep" : "serve";
    setScenePhase(visualPhase);
    nodes.brewPhase.textContent = phases[phaseIndex];
    nodes.brewCountdown.textContent = ratio >= 1 ? "完成" : `${shownSeconds}s`;
    nodes.brewProgress.style.width = `${ratio * 100}%`;

    if (ratio >= 1) {
      clearInterval(brewTimer);
      brewTimer = null;
      setTimeout(() => {
        nodes.stage.classList.remove("is-brewing");
        setScenePhase("idle");
      }, 700);
    }
  }, 120);
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const teaButton = event.target.closest("[data-tea]");
    if (teaButton) {
      selectTea(teaButton.dataset.tea);
      return;
    }

    const vesselButton = event.target.closest("[data-vessel]");
    if (vesselButton) {
      simulator.vessel = vesselButton.dataset.vessel;
      updateSimulator();
      previewScenePhase(vesselButton.dataset.vessel === "boil" ? "pour" : "steep");
      return;
    }

    const demoButton = event.target.closest("[data-demo]");
    if (demoButton) {
      previewScenePhase(demoButton.dataset.demo);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".tea-card");
    if (!card) return;
    event.preventDefault();
    selectTea(card.dataset.tea);
  });

  nodes.tempControl.addEventListener("input", (event) => {
    simulator.temp = Number(event.target.value);
    updateSimulator();
  });

  nodes.timeControl.addEventListener("input", (event) => {
    simulator.time = Number(event.target.value);
    updateSimulator();
  });

  nodes.leafControl.addEventListener("input", (event) => {
    simulator.leaf = Number(event.target.value);
    updateSimulator();
  });

  nodes.brewButton.addEventListener("click", startBrew);
}

bindEvents();
selectTea(activeId);
