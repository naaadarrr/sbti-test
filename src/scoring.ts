import { dimensions, questions, personalities, patterns } from './data';

function getLevel(score: number) {
  if (score <= 3) return "L";
  if (score === 4) return "M";
  return "H";
}

function getScoreValue(level: string) {
  if (level === "L") return 1;
  if (level === "M") return 2;
  if (level === "H") return 3;
  return 2;
}

export function calculateResult(answers: Record<string, number>) {
  const rawScores: Record<string, number> = {};
  dimensions.forEach(dim => {
    rawScores[dim] = 0;
  });

  questions.forEach(q => {
    if (answers[q.id]) {
      rawScores[q.dim] += answers[q.id];
    }
  });

  const levels: Record<string, string> = {};
  dimensions.forEach(dim => {
    levels[dim] = getLevel(rawScores[dim]);
  });

  const userLevelValues = dimensions.map(dim => getScoreValue(levels[dim]));

  const ranked = patterns.map(p => {
    const patternValues = p.pattern.replace(/-/g, "").split("").map(getLevel => getScoreValue(getLevel));
    let distance = 0;
    let exact = 0;
    for (let i = 0; i < patternValues.length; i++) {
      const diff = Math.abs(userLevelValues[i] - patternValues[i]);
      distance += diff;
      if (diff === 0) {
        exact += 1;
      }
    }
    const similarity = Math.max(0, Math.round((1 - distance / 30) * 100));
    return {
      code: p.code,
      distance,
      exact,
      similarity
    };
  }).sort((a, b) => {
    if (a.distance !== b.distance) return a.distance - b.distance;
    if (b.exact !== a.exact) return b.exact - a.exact;
    return b.similarity - a.similarity;
  });

  const topMatch = ranked[0];
  const isDrunk = answers["drink_gate_q2"] === 2;
  
  let finalTypeCode = topMatch.code;
  let modeKicker = "你的主类型";
  let badge = `匹配度 ${topMatch.similarity}% · 精准命中 ${topMatch.exact}/15 维`;
  let sub = "维度命中度较高，当前结果可视为你的第一人格画像。";
  let special = false;

  if (isDrunk) {
    finalTypeCode = "DRUNK";
    modeKicker = "隐藏人格已激活";
    badge = "匹配度 100% · 酒精异常因子已接管";
    sub = "乙醇亲和性过强，系统已直接跳过常规人格审判。";
    special = true;
  } else if (topMatch.similarity < 60) {
    finalTypeCode = "HHHH";
    modeKicker = "系统强制兜底";
    badge = `标准人格库最高匹配仅 ${topMatch.similarity}%`;
    sub = "标准人格库对你的脑回路集体罢工了，于是系统把你强制分配给了 HHHH。";
    special = true;
  }

  const finalType = personalities[finalTypeCode as keyof typeof personalities];

  return {
    rawScores,
    levels,
    ranked,
    finalType,
    modeKicker,
    badge,
    sub,
    special,
    drunkTriggered: isDrunk
  };
}
