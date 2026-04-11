import { useState } from 'react'

const COLORS = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#01a3a4', '#f368e0']

function App() {
  const [bg, setBg] = useState('#1a1a2e')
  const [clicks, setClicks] = useState(0)

  const handlePick = (color) => {
    setBg(color)
    setClicks((c) => c + 1)
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: bg,
      transition: 'background-color 0.4s ease',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif',
      color: '#fff',
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Pick a color</h1>
      <p style={{ opacity: 0.7, marginBottom: '2rem' }}>
        {clicks === 0 ? 'Tap a swatch below' : `${clicks} color${clicks === 1 ? '' : 's'} picked`}
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {COLORS.map((color) => (
          <button
            key={color}
            onClick={() => handlePick(color)}
            aria-label={`Set background to ${color}`}
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              border: bg === color ? '3px solid #fff' : '3px solid transparent',
              backgroundColor: color,
              cursor: 'pointer',
              transform: bg === color ? 'scale(1.15)' : 'scale(1)',
              transition: 'transform 0.2s, border 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}
          />
        ))}
      </div>
      <button
        onClick={() => { setBg('#1a1a2e'); setClicks(0) }}
        style={{
          marginTop: '2rem',
          padding: '8px 20px',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.3)',
          background: 'transparent',
          color: '#fff',
          cursor: 'pointer',
          fontSize: '0.9rem',
        }}
      >
        Reset
      </button>
    </div>
  )
}

export default App
