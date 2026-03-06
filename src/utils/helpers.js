import { LEVEL_THRESHOLDS, FSM_STATES } from './constants';

export function computeAssaTotal({ T=0, F=0, E=0, C=0 }) {
  return parseFloat(((0.30*T + 0.25*(1-F) + 0.25*E + 0.20*C) * 10).toFixed(1));
}

export function randomAssa() {
  return {
    T: parseFloat((0.38 + Math.random()*0.58).toFixed(3)),
    F: parseFloat((Math.random()*0.52).toFixed(3)),
    E: parseFloat((0.28 + Math.random()*0.68).toFixed(3)),
    C: parseFloat((0.58 + Math.random()*0.38).toFixed(3)),
  };
}

export function getHpColor(hp) {
  if (hp > 60) return 'var(--hp-green)';
  if (hp > 30) return 'var(--hp-mid)';
  return 'var(--hp-low)';
}

export function getLevel(xp) {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) return i + 1;
  }
  return 1;
}

export function xpProgress(xp) {
  const level = getLevel(xp);
  const idx = Math.min(level - 1, LEVEL_THRESHOLDS.length - 2);
  const lo  = LEVEL_THRESHOLDS[idx];
  const hi  = LEVEL_THRESHOLDS[idx + 1] ?? lo + 1000;
  return Math.min(100, ((xp - lo) / (hi - lo)) * 100);
}

export function computeXpGain(score, streak = 0) {
  return 50 + Math.round(score * 9) + streak * 10;
}

export function computeHpLoss(score) {
  return Math.max(0, 10 - score) * 1.6;
}

export function nextFsmState(turnCount) {
  if (turnCount >= 8) return FSM_STATES[4];
  if (turnCount >= 6) return FSM_STATES[3];
  if (turnCount >= 4) return FSM_STATES[2];
  if (turnCount >= 2) return FSM_STATES[1];
  return FSM_STATES[0];
}

export function coachFeedback(score, assa) {
  if (!score) return 'Submit your first argument to receive coaching feedback.';
  if (score >= 8) return `Strong structure. Evidence at ${(assa.E*10).toFixed(1)} — name specific authors and years to push further.`;
  if (score >= 6) return `Decent claim, but your warrant is thin. Connect evidence to conclusion explicitly: "This shows X because Y."`;
  return `Your warrant is missing. You made a claim without connecting it to evidence. Next turn: use "because [data] shows [conclusion]".`;
}