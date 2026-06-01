import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/comments';

function App() {
  const [comments, setComments] = useState([]);
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fetchComments = async () => {
    try {
      setError(null);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Erro ${res.status}`);
      const data = await res.json();
      setComments(data);
    } catch (err) {
      setError('Não foi possível carregar os comentários.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nome.trim() || !mensagem.trim()) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nome.trim(), message: mensagem.trim() }),
      });
      if (!res.ok) throw new Error(`Erro ${res.status}`);
      setNome('');
      setMensagem('');
      await fetchComments();
    } catch (err) {
      setError('Falha ao enviar o comentário. Tente novamente.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <div className="header-glow" />
        <h1 className="header-title">
          <span className="header-icon">💬</span> Comentários
        </h1>
        <p className="header-sub">Compartilhe sua opinião</p>
      </header>

      {/* ── Form Card ── */}
      <section className="form-card">
        <div className="form-card-shine" />
        <h2 className="form-title">Novo Comentário</h2>

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="nome" className="label">Nome</label>
            <input
              id="nome"
              type="text"
              className="input"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              disabled={submitting}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="mensagem" className="label">Mensagem</label>
            <textarea
              id="mensagem"
              className="input textarea"
              placeholder="Escreva sua mensagem..."
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              disabled={submitting}
              rows={4}
              required
            />
          </div>

          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? (
              <span className="btn-loading">
                <span className="spinner" />
                Enviando...
              </span>
            ) : (
              'Enviar'
            )}
          </button>
        </form>
      </section>

      {/* ── Error Toast ── */}
      {error && (
        <div className="error-toast">
          <span className="error-icon">⚠️</span> {error}
        </div>
      )}

      {/* ── Comments Section ── */}
      <section className="comments-section">
        <h2 className="section-title">
          <span className="section-title-line" />
          Comentários
          <span className="comment-count">{comments.length}</span>
          <span className="section-title-line" />
        </h2>

        {loading ? (
          <div className="loading-state">
            <div className="pulse-ring" />
            <p>Carregando comentários...</p>
          </div>
        ) : comments.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🗨️</span>
            <p>Nenhum comentário ainda...</p>
            <p className="empty-sub">Seja o primeiro a comentar!</p>
          </div>
        ) : (
          <div className="comments-list">
            {comments.map((c, i) => (
              <article
                key={c.id ?? i}
                className="comment-card"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="comment-header">
                  <div className="avatar">
                    {(c.name || 'A').charAt(0).toUpperCase()}
                  </div>
                  <span className="comment-author">{c.name}</span>
                </div>
                <p className="comment-body">{c.message}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
