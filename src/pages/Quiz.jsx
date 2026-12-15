import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Clock,
  Flame,
  Zap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  LogOut,
  Sparkles,
  Shield,
  Crown,
  Target,
  Play
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import {
  getBossBattleQuestions,
  getDailyQuestQuestions,
  getPracticeQuestions,
  getSurvivalQuestions
} from '../data/questions';
import { TOPICS } from '../data/topics';
import { getLocalDateKey } from '../utils/dateUtils';
import { calculateQuestionXp, MODE_CONFIG } from '../utils/gamification';
import { playSound } from '../utils/sound';
import { LivesDisplay } from '../components/LivesDisplay';
import { ConfirmModal } from '../components/ConfirmModal';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { state, isDailyQuestCompletedToday, recordQuizCompletion } = useGame();

  const mode = searchParams.get('mode');
  const topicParam = searchParams.get('topic') || 'All';
  const difficultyParam = searchParams.get('difficulty') || 'All';
  const countParam = Number(searchParams.get('count')) || 5;

  // Mode Hub local state when no mode is active
  const [practiceTopic, setPracticeTopic] = useState('All');
  const [practiceDiff, setPracticeDiff] = useState('All');
  const [practiceCount, setPracticeCount] = useState(5);

  if (!mode || !MODE_CONFIG[mode]) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div className="page-header">
          <div>
            <h1 className="page-title">Battle Arena</h1>
            <p className="page-subtitle">
              Choose your aptitude game mode. Every run begins with 3 lives and awards XP & Coins.
            </p>
          </div>
        </div>

        <div className="grid grid-2">
          {/* Daily Quest */}
          <div className="card card-hero card-interactive" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span className="tag tag-purple"><Sparkles size={13} /> Daily Quest</span>
                <span className={`tag ${isDailyQuestCompletedToday ? 'tag-easy' : 'tag-medium'}`}>
                  {isDailyQuestCompletedToday ? 'Completed Today' : 'Streak Available'}
                </span>
              </div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>Daily 5-Question Sprint</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
                Curated daily mix of Quantitative & Logical questions. Complete it once per calendar day to grow your streak.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--accent-secondary-bright)' }}>
                1.2x XP · +50 Bonus XP · +30 Coins
              </span>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSearchParams({ mode: 'daily' })}
              >
                <Play size={16} />
                {isDailyQuestCompletedToday ? 'Replay Daily' : 'Start Quest'}
              </button>
            </div>
          </div>

          {/* Boss Battle */}
          <div className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16, borderColor: 'rgba(236,72,153,0.35)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span className="tag" style={{ background: 'rgba(236,72,153,0.16)', color: '#f472b6', border: '1px solid rgba(236,72,153,0.35)' }}>
                  <Crown size={13} /> Boss Battle
                </span>
                <span className="tag tag-hard">45s Timer</span>
              </div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>10-Question Placement Boss</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
                High-difficulty gauntlet under a tighter 45-second timer. Score 10/10 to unlock the legendary Boss Slayer achievement.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-mono" style={{ fontSize: '0.82rem', color: '#f472b6' }}>
                1.5x XP · +100 Bonus XP · +75 Coins
              </span>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSearchParams({ mode: 'boss' })}
              >
                <Crown size={16} />
                Challenge Boss
              </button>
            </div>
          </div>

          {/* Survival Mode */}
          <div className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span className="tag tag-cyan"><Shield size={13} /> Survival Mode</span>
                <span className="tag tag-medium">Escalating Difficulty</span>
              </div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>Endurance Gauntlet</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
                Starts Easy, ramps to Medium, then unleashes Hard questions. Survive as long as your 3 lives hold out.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--accent-secondary-bright)' }}>
                1.25x XP · Streak Multipliers
              </span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSearchParams({ mode: 'survival' })}
              >
                <Shield size={16} />
                Enter Survival
              </button>
            </div>
          </div>

          {/* Custom Practice */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span className="tag tag-purple"><Target size={13} /> Practice Mode</span>
                <span className="tag tag-easy">Unlimited</span>
              </div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: 12 }}>Custom Topic Practice</h2>

              <div className="grid grid-3" style={{ gap: 10 }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Topic</label>
                  <select
                    className="select-field"
                    value={practiceTopic}
                    onChange={(e) => setPracticeTopic(e.target.value)}
                  >
                    <option value="All">All Topics</option>
                    {TOPICS.map((t) => (
                      <option key={t.id} value={t.name}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Difficulty</label>
                  <select
                    className="select-field"
                    value={practiceDiff}
                    onChange={(e) => setPracticeDiff(e.target.value)}
                  >
                    <option value="All">Mixed</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Questions</label>
                  <select
                    className="select-field"
                    value={practiceCount}
                    onChange={(e) => setPracticeCount(Number(e.target.value))}
                  >
                    <option value={5}>5 Qs</option>
                    <option value={10}>10 Qs</option>
                    <option value={15}>15 Qs</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  setSearchParams({
                    mode: 'practice',
                    topic: practiceTopic,
                    difficulty: practiceDiff,
                    count: String(practiceCount)
                  })
                }
              >
                <Play size={16} />
                Launch Practice
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ActiveQuizSession
      key={`${mode}-${topicParam}-${difficultyParam}-${countParam}`}
      mode={mode}
      topicParam={topicParam}
      difficultyParam={difficultyParam}
      countParam={countParam}
      preferences={state.preferences}
      onComplete={(summary) => {
        recordQuizCompletion(summary);
        navigate('/results');
      }}
      onAbort={() => navigate('/')}
    />
  );
}

function ActiveQuizSession({
  mode,
  topicParam,
  difficultyParam,
  countParam,
  preferences,
  onComplete,
  onAbort
}) {
  const modeCfg = MODE_CONFIG[mode];

  const questions = useMemo(() => {
    if (mode === 'daily') return getDailyQuestQuestions(getLocalDateKey());
    if (mode === 'survival') return getSurvivalQuestions();
    if (mode === 'boss') return getBossBattleQuestions();
    return getPracticeQuestions({
      topic: topicParam,
      difficulty: difficultyParam,
      count: countParam
    });
  }, [mode, topicParam, difficultyParam, countParam]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [lives, setLives] = useState(3);
  const [shakeLives, setShakeLives] = useState(false);
  const [timeLeft, setTimeLeft] = useState(modeCfg.secondsPerQuestion);

  const [correctCount, setCorrectCount] = useState(0);
  const [baseXpEarned, setBaseXpEarned] = useState(0);
  const [streakBonusXp, setStreakBonusXp] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [bestQuizStreak, setBestQuizStreak] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [lastXpDelta, setLastXpDelta] = useState(null);
  const [showQuitModal, setShowQuitModal] = useState(false);

  const submittedRef = useRef(false);
  submittedRef.current = isSubmitted;

  const currentQuestion = questions[currentIndex];
  const isSurvival = mode === 'survival';
  const isLastQuestion = currentIndex >= questions.length - 1;
  const quizEndedByLives = lives <= 0;

  // Timer countdown
  useEffect(() => {
    if (!preferences.timerEnabled || !currentQuestion || isSubmitted) return undefined;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isSubmitted, preferences.timerEnabled, currentQuestion]);

  // Handle timer reaching 0
  useEffect(() => {
    if (preferences.timerEnabled && timeLeft === 0 && !submittedRef.current && currentQuestion) {
      handleSubmission(null, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, preferences.timerEnabled]);

  const handleOptionSelect = (idx) => {
    if (isSubmitted) return;
    playSound('click', preferences.soundEffects);
    setSelectedOption(idx);
  };

  const handleSubmission = (optionOverride = selectedOption, isTimeout = false) => {
    if (isSubmitted || !currentQuestion) return;
    if (!isTimeout && optionOverride === null) return;

    const chosen = isTimeout ? -1 : optionOverride;
    const isCorrect = !isTimeout && chosen === currentQuestion.correctIndex;

    setIsSubmitted(true);
    setTimedOut(isTimeout);

    if (isCorrect) {
      playSound('correct', preferences.soundEffects);
      const nextStreak = quizStreak + 1;
      const xpBreakdown = calculateQuestionXp(currentQuestion.xp, mode, nextStreak);
      setQuizStreak(nextStreak);
      setBestQuizStreak((prev) => Math.max(prev, nextStreak));
      setCorrectCount((prev) => prev + 1);
      setBaseXpEarned((prev) => prev + xpBreakdown.base);
      setStreakBonusXp((prev) => prev + xpBreakdown.streakBonus);
      setLastXpDelta(xpBreakdown);
    } else {
      playSound('wrong', preferences.soundEffects);
      setQuizStreak(0);
      setLastXpDelta(null);
      setLives((prev) => Math.max(0, prev - 1));
      setShakeLives(true);
      setTimeout(() => setShakeLives(false), 450);
    }

    setReviews((prev) => [
      ...prev,
      {
        id: currentQuestion.id,
        topic: currentQuestion.topic,
        difficulty: currentQuestion.difficulty,
        question: currentQuestion.question,
        options: currentQuestion.options,
        correctIndex: currentQuestion.correctIndex,
        selectedIndex: chosen,
        isCorrect,
        timedOut: isTimeout,
        answered: true,
        explanation: currentQuestion.explanation
      }
    ]);
  };

  const finishQuiz = () => {
    const failedByLives = lives <= 0;
    if (!failedByLives) {
      playSound('victory', preferences.soundEffects);
    }
    onComplete({
      mode,
      topicLabel:
        mode === 'practice'
          ? topicParam === 'All'
            ? 'Mixed Topics'
            : topicParam
          : modeCfg.label,
      correctCount,
      answeredCount: reviews.length,
      totalQuestions: isSurvival ? reviews.length : questions.length,
      baseXpEarned,
      streakBonusXp,
      bestQuizStreak,
      livesRemaining: lives,
      failedByLives,
      questionReviews: reviews
    });
  };

  const handleNext = () => {
    if (quizEndedByLives || isLastQuestion) {
      finishQuiz();
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsSubmitted(false);
    setTimedOut(false);
    setLastXpDelta(null);
    setTimeLeft(modeCfg.secondsPerQuestion);
  };

  if (!currentQuestion) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 42 }}>
        <h2 style={{ marginBottom: 8 }}>No questions matched your filter</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
          Try selecting &quot;All&quot; difficulty or a broader topic.
        </p>
        <button type="button" className="btn btn-primary" onClick={onAbort}>
          Return to Dashboard
        </button>
      </div>
    );
  }

  const progressPct = isSurvival
    ? Math.min(100, ((currentIndex + (isSubmitted ? 1 : 0)) / 15) * 100)
    : Math.round(((currentIndex + (isSubmitted ? 1 : 0)) / questions.length) * 100);

  const timerPct = Math.round((timeLeft / modeCfg.secondsPerQuestion) * 100);
  const diffTagClass =
    currentQuestion.difficulty === 'Easy'
      ? 'tag-easy'
      : currentQuestion.difficulty === 'Medium'
        ? 'tag-medium'
        : 'tag-hard';

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Quiz HUD */}
      <div className="card" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="tag tag-purple">{modeCfg.label}</span>
            <span className="font-mono" style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              {isSurvival
                ? `Wave Question #${currentIndex + 1}`
                : `Question ${currentIndex + 1} of ${questions.length}`}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            {quizStreak >= 2 && (
              <span className="tag" style={{ background: 'rgba(251,146,60,0.16)', color: '#fb923c', border: '1px solid rgba(251,146,60,0.35)' }}>
                <Flame size={13} />
                {quizStreak} Streak
              </span>
            )}

            <div className="stat-pill" style={{ padding: '5px 10px' }}>
              <Zap size={14} color="var(--accent-secondary-bright)" />
              <span className="font-mono">{baseXpEarned + streakBonusXp} XP</span>
            </div>

            <div className={shakeLives ? 'animate-shake' : ''}>
              <LivesDisplay lives={lives} maxLives={3} size={19} />
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowQuitModal(true)}
              aria-label="Quit quiz"
            >
              <LogOut size={14} />
              Quit
            </button>
          </div>
        </div>

        {/* Question Progress Bar */}
        <div className="progress-track" style={{ height: 7 }}>
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        {/* Countdown Timer */}
        {preferences.timerEnabled && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
            <Clock size={15} color={timeLeft <= 10 ? '#ef4444' : 'var(--text-muted)'} />
            <div className="progress-track" style={{ height: 5, flex: 1 }}>
              <div
                style={{
                  height: '100%',
                  width: `${timerPct}%`,
                  borderRadius: 999,
                  background: timeLeft <= 10 ? '#ef4444' : 'var(--accent-secondary)',
                  transition: 'width 0.9s linear'
                }}
              />
            </div>
            <span
              className="font-mono"
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                color: timeLeft <= 10 ? '#f87171' : 'var(--text-secondary)',
                minWidth: 36,
                textAlign: 'right'
              }}
            >
              {timeLeft}s
            </span>
          </div>
        )}
      </div>

      {/* Question Card */}
      <div className="card" style={{ padding: 26 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="tag tag-cyan">{currentQuestion.topic}</span>
            {preferences.showDifficultyBadge && (
              <span className={`tag ${diffTagClass}`}>{currentQuestion.difficulty}</span>
            )}
          </div>
          <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            +{Math.round(currentQuestion.xp * modeCfg.multiplier)} Base XP
          </span>
        </div>

        <h2
          style={{
            fontSize: '1.2rem',
            lineHeight: 1.55,
            fontWeight: 600,
            marginBottom: 22,
            whiteSpace: 'pre-line'
          }}
        >
          {currentQuestion.question}
        </h2>

        {/* Four Selectable Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {currentQuestion.options.map((opt, idx) => {
            let stateClass = '';
            if (isSubmitted) {
              if (idx === currentQuestion.correctIndex) {
                stateClass = 'correct';
              } else if (idx === selectedOption) {
                stateClass = 'incorrect';
              }
            } else if (idx === selectedOption) {
              stateClass = 'selected';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isSubmitted}
                className={`quiz-option ${stateClass}`}
                onClick={() => handleOptionSelect(idx)}
              >
                <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                <span style={{ flex: 1 }}>{opt}</span>
                {isSubmitted && idx === currentQuestion.correctIndex && (
                  <CheckCircle2 size={20} color="#4ade80" />
                )}
                {isSubmitted && idx === selectedOption && idx !== currentQuestion.correctIndex && (
                  <XCircle size={20} color="#f87171" />
                )}
              </button>
            );
          })}
        </div>

        {/* Submit Action (before revealing answer) */}
        {!isSubmitted && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {selectedOption === null
                ? 'Select one answer option to lock in your response.'
                : `Option ${OPTION_LETTERS[selectedOption]} selected — ready to submit.`}
            </span>
            <button
              type="button"
              className="btn btn-primary"
              disabled={selectedOption === null}
              onClick={() => handleSubmission(selectedOption, false)}
            >
              Submit Answer
            </button>
          </div>
        )}

        {/* Feedback & Explanation (shown ONLY after submit) */}
        {isSubmitted && (
          <div
            style={{
              marginTop: 22,
              padding: 18,
              borderRadius: 'var(--radius-md)',
              background:
                selectedOption === currentQuestion.correctIndex && !timedOut
                  ? 'rgba(34, 197, 94, 0.1)'
                  : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${
                selectedOption === currentQuestion.correctIndex && !timedOut
                  ? 'rgba(34, 197, 94, 0.35)'
                  : 'rgba(239, 68, 68, 0.35)'
              }`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '1rem' }}>
                {selectedOption === currentQuestion.correctIndex && !timedOut ? (
                  <>
                    <CheckCircle2 size={20} color="#4ade80" />
                    <span style={{ color: '#4ade80' }}>Correct Answer!</span>
                  </>
                ) : (
                  <>
                    <XCircle size={20} color="#f87171" />
                    <span style={{ color: '#f87171' }}>
                      {timedOut ? 'Time Expired! (-1 Life)' : 'Incorrect Answer (-1 Life)'}
                    </span>
                  </>
                )}
              </div>

              {lastXpDelta && (
                <span className="font-mono tag tag-cyan">
                  +{lastXpDelta.total} XP
                  {lastXpDelta.streakBonus > 0 ? ` (incl. +${lastXpDelta.streakBonus} streak)` : ''}
                </span>
              )}
            </div>

            <p style={{ margin: 0, fontSize: '0.91rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
              <strong>Explanation:</strong> {currentQuestion.explanation}
            </p>

            {quizEndedByLives && (
              <div
                style={{
                  marginTop: 12,
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(239, 68, 68, 0.18)',
                  color: '#fca5a5',
                  fontSize: '0.86rem',
                  fontWeight: 600
                }}
              >
                All 3 lives have been depleted. This run has ended—review your results below.
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
              <button type="button" className="btn btn-primary" onClick={handleNext}>
                {quizEndedByLives || isLastQuestion ? 'View Results' : 'Next Question'}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        open={showQuitModal}
        title="Abandon Current Quest?"
        message="Leaving now will discard progress from this active session without awarding XP or updating your streak."
        confirmLabel="Leave Quiz"
        danger
        onConfirm={onAbort}
        onCancel={() => setShowQuitModal(false)}
      />
    </div>
  );
}
