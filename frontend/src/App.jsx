import { useState } from 'react'
import './App.css'

// API base URL - matches FastAPI backend
const API_URL = 'http://127.0.0.1:8000'

function App() {
  // User's text input
  const [text, setText] = useState('')
  // Analysis result from API: { text, sentiment, confidence, label }
  const [result, setResult] = useState(null)
  // True while waiting for API response
  const [loading, setLoading] = useState(false)
  // Error message to show (empty input, network error, API error)
  const [error, setError] = useState('')

  /**
   * Validates input and calls the /analyze endpoint.
   * Handles empty input, network errors, and API error responses.
   */
  async function handleAnalyze() {
    // Clear previous result and error
    setResult(null)
    setError('')

    // Client-side validation: reject empty or whitespace-only input
    const trimmedText = text.trim()
    if (!trimmedText) {
      setError('Please enter some text to analyze.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: trimmedText }),
      })

      const data = await response.json().catch(() => {
        throw new Error('Invalid response from server')
      })

      if (!response.ok) {
        // API returned 4xx or 5xx - use detail message if present
        throw new Error(data.detail || `Request failed (${response.status})`)
      }

      setResult(data)
    } catch (err) {
      // Network failure, CORS, or non-JSON response
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        setError('Unable to reach the server. Is the backend running on http://127.0.0.1:8000?')
      } else {
        setError(err.message || 'Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Sentiment Analysis</h1>
        <p className="subtitle">Enter text below to analyze its sentiment</p>

        {/* Large textarea for input */}
        <textarea
          className="input-area"
          placeholder="e.g. I love this product! It's amazing."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading}
          rows={6}
          aria-label="Text to analyze"
        />

        {/* Analyze button */}
        <button
          className="btn-analyze"
          onClick={handleAnalyze}
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Analyzing...
            </>
          ) : (
            'Analyze Sentiment'
          )}
        </button>

        {/* Error message area */}
        {error && (
          <div className="message message-error" role="alert">
            {error}
          </div>
        )}

        {/* Results display */}
        {result && !loading && (
          <div className="results" role="region" aria-label="Analysis results">
            <h2 className="results-title">Results</h2>

            <div className="result-block">
              <span className="result-label">Original text</span>
              <p className="result-text">{result.text}</p>
            </div>

            <div className="result-row">
              <span className="result-label">Sentiment</span>
              <span
                className={`sentiment-badge sentiment-${result.sentiment}`}
                aria-label={`Sentiment: ${result.sentiment}`}
              >
                {result.sentiment.charAt(0).toUpperCase() + result.sentiment.slice(1)}
              </span>
            </div>

            <div className="result-row">
              <span className="result-label">Confidence</span>
              <span className="confidence-value">
                {typeof result.confidence === 'number'
                  ? `${result.confidence}%`
                  : result.confidence}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
