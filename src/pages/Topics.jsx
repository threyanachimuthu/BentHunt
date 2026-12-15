import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Play, Filter, X } from 'lucide-react';
import { TOPICS, TOPIC_CATEGORIES } from '../data/topics';
import { ALL_QUESTIONS } from '../data/questions';
import { useGame } from '../context/GameContext';
import { DynamicIcon } from '../components/DynamicIcon';

export default function Topics() {
  const { state } = useGame();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [difficulty, setDifficulty] = useState('All');
  const [questionCount, setQuestionCount] = useState(5);

  const filteredTopics = useMemo(() => {
    return TOPICS.filter((t) => {
      const matchesCat = category === 'All' || t.category === category;
      const matchesSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  const getTopicBreakdown = (topicName) => {
    const qs = ALL_QUESTIONS.filter((q) => q.topic === topicName);
    return {
      total: qs.length,
      easy: qs.filter((q) => q.difficulty === 'Easy').length,
      medium: qs.filter((q) => q.difficulty === 'Medium').length,
      hard: qs.filter((q) => q.difficulty === 'Hard').length
    };
  };

  const launchPractice = () => {
    if (!selectedTopic) return;
    const params = new URLSearchParams({
      mode: 'practice',
      topic: selectedTopic.name,
      difficulty,
      count: String(questionCount)
    });
    navigate(`/quiz?${params.toString()}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Topic Explorer</h1>
          <p className="page-subtitle">
            18 placement aptitude topics with {ALL_QUESTIONS.length} original questions across Easy, Medium, and Hard tiers.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate('/quiz?mode=practice&topic=All&difficulty=All&count=10')}
        >
          <Play size={17} />
          Mixed 10-Question Practice
        </button>
      </div>

      {/* Filters Bar */}
      <div
        className="card"
        style={{
          padding: 16,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 380 }}>
          <Search
            size={17}
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            className="input-field"
            placeholder="Search topics (e.g. Probability, Syllogisms)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 38 }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <Filter size={16} color="var(--text-muted)" />
          {TOPIC_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Grid */}
      {filteredTopics.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <h3 style={{ marginBottom: 8 }}>No matching topics found</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
            Try clearing your search filter to see all 18 Quantitative & Logical topics.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-3">
          {filteredTopics.map((topic) => {
            const breakdown = getTopicBreakdown(topic.name);
            const stats = state.topicStats[topic.name] || { attempted: 0, correct: 0 };
            const accuracy = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0;
            const mastery = Math.min(100, Math.round((stats.correct / breakdown.total) * 100));

            return (
              <div
                key={topic.id}
                className="card card-interactive"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        background: 'var(--accent-gradient-soft)',
                        border: '1px solid var(--border-glow)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent-secondary-bright)'
                      }}
                    >
                      <DynamicIcon name={topic.icon} size={22} />
                    </div>
                    <span className={`tag ${topic.category === 'Quantitative Aptitude' ? 'tag-cyan' : 'tag-purple'}`}>
                      {topic.category === 'Quantitative Aptitude' ? 'Quantitative' : 'Logical'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.08rem', marginBottom: 6 }}>{topic.name}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                    {topic.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                    <span>{breakdown.total} Questions (2E · 2M · 2H)</span>
                    <span>{stats.attempted > 0 ? `${accuracy}% acc` : 'Unattempted'}</span>
                  </div>
                  <div className="progress-track" style={{ height: 6, marginBottom: 14 }}>
                    <div className="progress-fill" style={{ width: `${mastery}%` }} />
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setSelectedTopic(topic);
                      setDifficulty('All');
                      setQuestionCount(6);
                    }}
                  >
                    <Play size={15} />
                    Configure & Practice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Practice Config Modal */}
      {selectedTopic && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="practice-modal-title">
          <div className="modal-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <span className="tag tag-cyan" style={{ marginBottom: 6 }}>{selectedTopic.category}</span>
                <h3 id="practice-modal-title" style={{ fontSize: '1.25rem' }}>{selectedTopic.name}</h3>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedTopic(null)}
                style={{ padding: 6, color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 22 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                  Select Difficulty
                </label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['All', 'Easy', 'Medium', 'Hard'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      className={`btn btn-sm ${difficulty === lvl ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => {
                        setDifficulty(lvl);
                        setQuestionCount(lvl === 'All' ? 6 : 2);
                      }}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                  Questions in Session
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(difficulty === 'All' ? [3, 5, 6] : [2]).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      className={`btn btn-sm ${questionCount === cnt ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setQuestionCount(cnt)}
                    >
                      {cnt} Questions
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedTopic(null)}>
                Cancel
              </button>
              <button type="button" className="btn btn-primary" onClick={launchPractice}>
                <Play size={16} />
                Start Practice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
