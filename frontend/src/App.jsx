
import { useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:8000'

function App() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [content, setContent] = useState('')
  const [subject, setSubject] = useState('')
  const [difficulty, setDifficulty] = useState('intermedio')
  const [studyTime, setStudyTime] = useState(60)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [results, setResults] = useState(null)
  const [activeTab, setActiveTab] = useState('resumen')
  const [flippedCards, setFlippedCards] = useState([])

  const generateStudyMaterial = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setResults(null)

    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content,
          subject: subject.trim() || null,
          difficulty,
          study_time_minutes: Number(studyTime),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'No fue posible generar el material de estudio.'
        )
      }

      setResults(data)
      setActiveTab('resumen')
      setFlippedCards([])
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'No se pudo conectar con Galaxy Study API. Comprueba que el servidor esté ejecutándose.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const toggleFlashcard = (index) => {
    setFlippedCards((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    )
  }

  const resetGenerator = () => {
    setResults(null)
    setContent('')
    setSubject('')
    setError('')
    setActiveSection('generador')
    setFlippedCards([])
  }

  return (
    <main className="app">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <div className="ambient-particles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span
            key={index}
            className="ambient-particle"
            style={{
              '--particle-index': index,
              '--particle-delay': `${(index % 6) * -1.2}s`,
              '--particle-duration': `${5 + (index % 5)}s`,
            }}
          />
        ))}
      </div>

      <header className="navbar">
        <a
          className="brand"
          href="#inicio"
          onClick={() => setActiveSection('inicio')}
        >
          <div className="brand-icon">✦</div>
          <span>GALAXY<span className="brand-light"> STUDY</span></span>
        </a>

        <nav className="nav-links">
          <button
            className={activeSection === 'inicio' ? 'active' : ''}
            onClick={() => setActiveSection('inicio')}
          >
            Inicio
          </button>
          <button
            className={activeSection === 'generador' ? 'active' : ''}
            onClick={() => setActiveSection('generador')}
          >
            Generador IA
          </button>
          <button
            className={activeSection === 'acerca' ? 'active' : ''}
            onClick={() => setActiveSection('acerca')}
          >
            Acerca de
          </button>
        </nav>

        <button
          className="nav-cta"
          onClick={() => setActiveSection('generador')}
        >
          Comenzar <span>↗</span>
        </button>
      </header>

      {activeSection === 'inicio' && (
        <section className="hero section-enter" id="inicio">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              TU NUEVO UNIVERSO DE APRENDIZAJE
            </div>

            <h1>
              Aprende más.
              <br />
              <span>Explora sin</span>
              <br />
              límites.
            </h1>

            <p className="hero-description">
              Transforma tus apuntes en resúmenes, preguntas,
              flashcards y rutinas de estudio con inteligencia artificial.
              Tu próximo gran descubrimiento comienza aquí.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => setActiveSection('generador')}
              >
                Explorar Galaxy Study <span>↗</span>
              </button>

              <button
                className="secondary-button"
                onClick={() => setActiveSection('acerca')}
              >
                Conocer más
              </button>
            </div>

            <div className="hero-stats">
              <div><strong>01</strong><span>Resume</span></div>
              <div><strong>02</strong><span>Comprende</span></div>
              <div><strong>03</strong><span>Domina</span></div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />

            <div className="planet">
              <div className="planet-core"><span>✦</span></div>
            </div>

            <div className="floating-card card-summary">
              <span className="card-icon purple">✧</span>
              <div>
                <strong>Resúmenes inteligentes</strong>
                <small>Ideas claras, en segundos</small>
              </div>
            </div>

            <div className="floating-card card-flash">
              <span className="card-icon cyan">▤</span>
              <div>
                <strong>Flashcards</strong>
                <small>Aprende a tu ritmo</small>
              </div>
            </div>

            <div className="floating-card card-ai">
              <span className="ai-indicator">✦</span>
              <span>Powered by AI</span>
            </div>
          </div>
        </section>
      )}

      {activeSection === 'generador' && (
        <section className="content-section generator-section section-enter">
          {!results ? (
            <>
              <div className="section-heading">
                <span className="eyebrow">✦ GALAXY AI GENERATOR</span>
                <h2>Tu aprendizaje comienza aquí.</h2>
                <p>
                  Comparte tus apuntes y deja que nuestra inteligencia
                  artificial prepare tu próxima sesión de estudio.
                </p>
              </div>

              <form className="generator-form" onSubmit={generateStudyMaterial}>
                <div className="form-header">
                  <div>
                    <span className="form-kicker">NUEVA SESIÓN</span>
                    <h3>Material de estudio</h3>
                  </div>
                  <span className="form-sparkle">✧</span>
                </div>

                <label className="field-label" htmlFor="subject">
                  Asignatura <span>(opcional)</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Ej. Biología, Matemáticas, Historia..."
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  maxLength={100}
                />

                <label className="field-label" htmlFor="content">
                  Tus apuntes o material de estudio
                </label>
                <textarea
                  id="content"
                  placeholder="Pega aquí tus apuntes, textos o contenido que necesitas estudiar..."
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  minLength={50}
                  maxLength={30000}
                  required
                />
                <div className="textarea-footer">
                  <span>El contenido debe tener entre 50 y 30.000 caracteres.</span>
                  <span>{content.length.toLocaleString()} / 30.000</span>
                </div>

                <div className="form-options">
                  <div>
                    <label className="field-label" htmlFor="difficulty">
                      Nivel de dificultad
                    </label>
                    <select
                      id="difficulty"
                      value={difficulty}
                      onChange={(event) => setDifficulty(event.target.value)}
                    >
                      <option value="principiante">Principiante</option>
                      <option value="intermedio">Intermedio</option>
                      <option value="avanzado">Avanzado</option>
                    </select>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="studyTime">
                      Tiempo disponible
                    </label>
                    <select
                      id="studyTime"
                      value={studyTime}
                      onChange={(event) => setStudyTime(event.target.value)}
                    >
                      <option value="15">15 minutos</option>
                      <option value="30">30 minutos</option>
                      <option value="45">45 minutos</option>
                      <option value="60">1 hora</option>
                      <option value="90">1 hora y 30 min</option>
                      <option value="120">2 horas</option>
                      <option value="180">3 horas</option>
                      <option value="240">4 horas</option>
                      <option value="480">8 horas</option>
                    </select>
                  </div>
                </div>

                {error && (
                  <div className="error-message">
                    <span>⚠</span> {error}
                  </div>
                )}

                <button
                  className="generate-button"
                  type="submit"
                  disabled={loading || content.trim().length < 50}
                >
                  {loading ? (
                    <>
                      <span className="loading-spinner" />
                      Generando tu material de estudio...
                    </>
                  ) : (
                    <>✦ Generar material con Galaxy AI <span>↗</span></>
                  )}
                </button>

                {loading && (
                  <div className="ai-processing" role="status" aria-live="polite">
                    <div className="processing-orb">
                      <div className="processing-orb-core">✦</div>
                      <span className="processing-ring ring-one" />
                      <span className="processing-ring ring-two" />
                      <span className="processing-ring ring-three" />
                    </div>
                    <span className="processing-kicker">GALAXY AI ENGINE</span>
                    <strong>Explorando tu universo de conocimiento</strong>
                    <p>Analizando contenido y construyendo tu sesión de estudio...</p>
                    <div className="processing-bar">
                      <span />
                    </div>
                  </div>
                )}

                <p className="form-disclaimer">
                  ✧ Tu material será procesado mediante inteligencia artificial.
                </p>
              </form>
            </>
          ) : (
            <div className="results-container section-enter">
              <div className="results-heading">
                <span className="eyebrow">✦ TU SESIÓN ESTÁ LISTA</span>
                <h2>Tu universo de conocimiento.</h2>
                <p>
                  {subject.trim() || 'Tu material de estudio'} · {studyTime} minutos ·{' '}
                  {difficulty}
                </p>
                <button className="secondary-button" onClick={resetGenerator}>
                  ← Nueva sesión
                </button>
              </div>

              <div className="results-tabs">
                {[
                  ['resumen', '✧ Resumen'],
                  ['preguntas', '◇ Preguntas'],
                  ['rutina', '◷ Rutina'],
                  ['flashcards', '▤ Flashcards'],
                ].map(([tab, label]) => (
                  <button
                    key={tab}
                    className={activeTab === tab ? 'selected' : ''}
                    onClick={() => {
                      setActiveTab(tab)
                      setFlippedCards([])
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="result-panel" key={activeTab}>
                {activeTab === 'resumen' && (
                  <article className="tab-content-enter">
                    <h3>✧ Resumen inteligente</h3>
                    <p className="result-summary">{results.summary}</p>
                  </article>
                )}

                {activeTab === 'preguntas' && (
                  <article className="tab-content-enter">
                    <h3>◇ Comprueba lo que has aprendido</h3>
                    <div className="questions-list">
                      {results.questions.map((item, index) => (
                        <details
                          className="question-item stagger-item"
                          key={index}
                          style={{ '--item-index': index }}
                        >
                          <summary>
                            <span className="question-number">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            {item.question}
                            <span className="question-arrow">＋</span>
                          </summary>
                          <p>{item.answer}</p>
                        </details>
                      ))}
                    </div>
                  </article>
                )}

                {activeTab === 'rutina' && (
                  <article className="tab-content-enter">
                    <h3>◷ Tu rutina de estudio</h3>
                    <div className="routine-total">
                      <span>Tiempo total</span>
                      <strong>{results.routine.total_minutes} min</strong>
                    </div>
                    <div className="routine-list">
                      {results.routine.blocks.map((block, index) => (
                        <div
                          className="routine-item stagger-item"
                          key={index}
                          style={{ '--item-index': index }}
                        >
                          <div className="routine-marker">{index + 1}</div>
                          <div className="routine-info">
                            <h4>{block.title}</h4>
                            <p>{block.activity}</p>
                          </div>
                          <span className="routine-duration">
                            {block.duration_minutes} min
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                )}

                {activeTab === 'flashcards' && (
                  <article className="tab-content-enter">
                    <h3>▤ Tus flashcards</h3>
                    <p className="flashcard-instruction">
                      Selecciona una tarjeta para descubrir su respuesta.
                    </p>
                    <div className="flashcard-grid">
                      {results.flashcards.map((card, index) => {
                        const isFlipped = flippedCards.includes(index)

                        return (
                          <button
                            type="button"
                            className={`study-flashcard stagger-item ${isFlipped ? 'flipped' : ''}`}
                            key={index}
                            style={{ '--item-index': index }}
                            onClick={() => toggleFlashcard(index)}
                            aria-label={`Tarjeta ${index + 1}: ${isFlipped ? 'mostrar pregunta' : 'revelar respuesta'}`}
                            aria-pressed={isFlipped}
                          >
                            <span className="flashcard-inner">
                              <span className="flashcard-face flashcard-front">
                                <span className="flashcard-number">
                                  TARJETA {String(index + 1).padStart(2, '0')}
                                </span>
                                <strong>{card.front}</strong>
                                <span className="flashcard-action">
                                  ✧ Revelar respuesta
                                </span>
                              </span>

                              <span className="flashcard-face flashcard-back">
                                <span className="flashcard-number">
                                  RESPUESTA {String(index + 1).padStart(2, '0')}
                                </span>
                                <strong>{card.back}</strong>
                                <span className="flashcard-action">
                                  ↻ Ver pregunta
                                </span>
                              </span>
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </article>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {activeSection === 'acerca' && (
        <section className="content-section section-enter">
          <div className="section-heading">
            <span className="eyebrow">✦ SOBRE EL PROYECTO</span>
            <h2>El conocimiento no tiene límites.</h2>
            <p>
              Galaxy Study utiliza inteligencia artificial para ayudarte
              a organizar, comprender y reforzar tus conocimientos.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card stagger-item" style={{ '--item-index': 0 }}>
              <span>✧</span>
              <h3>Resúmenes</h3>
              <p>Convierte textos extensos en información organizada.</p>
            </article>
            <article className="feature-card stagger-item" style={{ '--item-index': 1 }}>
              <span>◇</span>
              <h3>Preguntas</h3>
              <p>Comprueba cuánto has aprendido con preguntas inteligentes.</p>
            </article>
            <article className="feature-card stagger-item" style={{ '--item-index': 2 }}>
              <span>▤</span>
              <h3>Flashcards</h3>
              <p>Refuerza conceptos importantes mediante tarjetas.</p>
            </article>
            <article className="feature-card stagger-item" style={{ '--item-index': 3 }}>
              <span>◷</span>
              <h3>Rutinas</h3>
              <p>Organiza tu tiempo con sesiones de estudio estructuradas.</p>
            </article>
          </div>
        </section>
      )}

      <footer className="footer">
        <span>✦ GALAXY STUDY</span>
        <p>THE UNIVERSE IS YOURS.</p>
        <small>© 2026 Galaxy Study. Todos los derechos reservados.</small>
      </footer>
    </main>
  )
}

export default App
