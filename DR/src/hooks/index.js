import { useState, useEffect, useRef } from 'react';
import { randomAssa, computeHpLoss, computeXpGain, nextFsmState, coachFeedback } from '../utils/helpers';
import { AI_RESPONSES, INITIAL_ASSA, INITIAL_HP, INITIAL_XP, BADGES } from '../utils/constants';

export function useCountUp(target, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let startTs;
    const tick = (ts) => {
      if (!startTs) startTs = ts;
      const p = Math.min(1, (ts - startTs) / duration);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [target, duration]);
  return value;
}

export function useDebateSession(config) {
  const openingMsg = {
    role: 'ai', phase: 'OPENING',
    text: `I am prepared to argue the ${config.side === 'proposition' ? 'opposition' : 'proposition'} side. Motion: "${config.topic}". Present your opening argument. Make it count.`,
  };

  const [messages,     setMessages]     = useState([openingMsg]);
  const [input,        setInput]        = useState('');
  const [loading,      setLoading]      = useState(false);
  const [userHp,       setUserHp]       = useState(INITIAL_HP);
  const [aiHp,         setAiHp]         = useState(INITIAL_HP);
  const [xp,           setXp]           = useState(INITIAL_XP);
  const [turnCount,    setTurnCount]    = useState(0);
  const [fsmState,     setFsmState]     = useState('OPENING');
  const [assa,         setAssa]         = useState(INITIAL_ASSA);
  const [lastScore,    setLastScore]    = useState(null);
  const [badgePopup,   setBadgePopup]   = useState(null);
  const [comboCount,   setComboCount]   = useState(0);
  const [showCombo,    setShowCombo]    = useState(false);
  const [hpFlash,      setHpFlash]      = useState(false);
  const [earnedBadges, setEarnedBadges] = useState([]);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, loading]);

  const submitArgument = () => {
    if (!input.trim() || loading) return;
    setMessages(prev => [...prev, { role:'user', text:input, phase:fsmState, analysing:true }]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const newAssa  = randomAssa();
      const score    = parseFloat(((newAssa.T + (1-newAssa.F) + newAssa.E + newAssa.C) / 4 * 10).toFixed(1));
      const hpLoss   = computeHpLoss(score);
      const xpGained = computeXpGain(score, comboCount);
      const newTurn  = turnCount + 1;

      setAssa(newAssa);
      setLastScore(score);
      setUserHp(prev => Math.max(0, prev - hpLoss));
      setAiHp(prev   => Math.max(0, prev - (Math.random()*6 + 1.5)));
      setXp(prev     => prev + xpGained);
      setTurnCount(newTurn);
      setFsmState(nextFsmState(newTurn));

      if (hpLoss > 10) { setHpFlash(true); setTimeout(() => setHpFlash(false), 650); }

      if (score >= 8) {
        setComboCount(prev => prev + 1);
        setShowCombo(true);
        setTimeout(() => setShowCombo(false), 1600);
      } else {
        setComboCount(0);
      }

      const badge = BADGES.find(b => b.unlockAt === newTurn && !earnedBadges.includes(b.id));
      if (badge) {
        setEarnedBadges(prev => [...prev, badge.id]);
        setBadgePopup(badge);
        setTimeout(() => setBadgePopup(null), 3200);
      }

      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { ...updated[updated.length - 1], analysing:false, assa:score };
        return [...updated, { role:'ai', text:AI_RESPONSES[newTurn % AI_RESPONSES.length], phase:fsmState }];
      });
      setLoading(false);
    }, 2300);
  };

  return {
    messages, input, loading,
    userHp, aiHp, xp, turnCount, fsmState,
    assa, lastScore, badgePopup, comboCount, showCombo,
    hpFlash, earnedBadges, chatRef,
    setInput, submitArgument,
    feedback: coachFeedback(lastScore, assa),
  };
}