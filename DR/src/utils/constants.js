export const FSM_STATES = ['OPENING','REBUTTAL','CROSS-EXAM','DEFENCE','CLOSING'];

export const ASSA_WEIGHTS = { T:0.30, F:0.25, E:0.25, C:0.20 };

export const LOAD_STEPS = [
  { pct:0,   text:'INITIALISING SYSTEM CORE' },
  { pct:14,  text:'LOADING NEURAL ARCHITECTURE' },
  { pct:30,  text:'CALIBRATING ASSA ALGORITHM' },
  { pct:48,  text:'SEEDING RAG KNOWLEDGE BASE — 200M PAPERS' },
  { pct:64,  text:'DEPLOYING DEBATER AGENT' },
  { pct:79,  text:'ACTIVATING REFEREE ENGINE' },
  { pct:91,  text:'SYNCHRONISING COACH MODULE' },
  { pct:100, text:'ARENA ONLINE — READY TO COMPETE' },
];

export const AGENTS = [
  { label:'REFEREE AGENT', activateAt:4 },
  { label:'DEBATER AGENT', activateAt:5 },
  { label:'FACT CHECKER',  activateAt:6 },
  { label:'COACH MODULE',  activateAt:7 },
];

export const TOPIC_SUGGESTIONS = [
  'AI will replace human creativity entirely',
  'Social media causes more harm than good',
  'Space exploration funding should be doubled',
  'Remote work is better than office work',
];

export const DIFFICULTY_OPTIONS = [
  { id:'calibrate', label:'CALIBRATE', color:'var(--lime)' },
  { id:'ranked',    label:'RANKED',    color:'var(--amber)' },
  { id:'elite',     label:'ELITE',     color:'var(--plasma)' },
];

export const AGENT_INFO = [
  { icon:'🔬', color:'var(--electric)',  title:'REFEREE AGENT', desc:'Extracts Toulmin structure · Detects fallacies · Computes ASSA score' },
  { icon:'📡', color:'var(--electric3)', title:'FACT CHECKER',  desc:'Verifies claims against 200M+ academic papers via RAG' },
  { icon:'🤖', color:'var(--plasma)',    title:'DEBATER AGENT', desc:'Attacks your exact weaknesses — not generic responses' },
  { icon:'🏆', color:'var(--amber)',     title:'COACH AGENT',   desc:'Real feedback · XP · Badges · Adaptive difficulty' },
];

export const AI_RESPONSES = [
  "Your assertion conflates correlation with causation — a fundamental logical error. The data you cite measures association, not mechanism. Before claiming a causal relationship, you must establish the mediating pathway. What specific mechanism do you propose? Without this, your argument is empirically hollow.",
  "You've committed a straw man fallacy by mischaracterising the opposition's position. I argued X; you responded to Y. This rhetorical sleight of hand weakens your credibility. Address my actual claim: that innovation cycles create net employment gains. Your evidence does not speak to this.",
  "Interesting pivot — but notice that you've shifted your burden of proof. Your opening claimed certainty; now you're arguing possibility. Orben & Przybylski (2019) in Nature found effect sizes equivalent to wearing glasses. Your certainty is empirically unjustified.",
  "You cite a single study as if it settles the matter — this is hasty generalisation. Scientific consensus is built across replication, meta-analysis, and peer scrutiny. One paper cannot bear the weight of your conclusion. Where is the systematic review?",
  "Your rebuttal introduces a new claim without addressing my previous point. This is an evasion. I stated that algorithmic amplification disproportionately benefits misinformation by 6x (MIT Media Lab, 2018). You have not addressed this. Answer the claim.",
];

export const MOCK_FACT_CHECKS = [
  { claim:'Twenge (2017) iGen data',         verdict:'VERIFIED', ok:true },
  { claim:'Algorithm impact post-2012',       verdict:'PARTIAL',  ok:false },
  { claim:'MIT Media Lab misinformation 6x',  verdict:'VERIFIED', ok:true },
];

export const BADGES = [
  { id:'iron_logic',      icon:'⚡', label:'IRON LOGIC',  desc:'ASSA > 8 for 3 turns',   xp:200, unlockAt:3 },
  { id:'evidence_master', icon:'📚', label:'EVIDENCE',    desc:'Cite verified source 3×', xp:150, unlockAt:null },
  { id:'fallacy_slayer',  icon:'🛡', label:'SLAYER',      desc:'No fallacy for 5 turns',  xp:150, unlockAt:null },
  { id:'comeback_king',   icon:'👑', label:'COMEBACK',    desc:'Win from < 30 HP',        xp:300, unlockAt:null },
];

export const LEVEL_THRESHOLDS = [0,500,1500,3000,5000,8000,12000,18000,25000,35000];
export const INITIAL_ASSA  = { T:0.74, F:0.18, E:0.66, C:0.88 };
export const INITIAL_HP    = 100;
export const INITIAL_XP    = 1240;