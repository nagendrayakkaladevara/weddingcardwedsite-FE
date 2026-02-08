import './App.css'

function App() {
  return (
    <div className="landing-container">
      {/* Floating lotus petals animation */}
      <div className="floating-petals">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="petal" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }} />
        ))}
      </div>

      {/* Decorative mandala patterns */}
      <div className="mandala mandala-left" />
      <div className="mandala mandala-right" />

      {/* Main content */}
      <div className="content">
        {/* Lotus Logo */}
        <div className="logo-container" style={{ display: 'none' }}>
          <svg className="lotus-logo" viewBox="0 0 120 100" fill="none">
            {/* Center petal/bud */}
            <path
              className="lotus-petal center-petal"
              d="M60 10 C60 10, 70 25, 60 45 C50 25, 60 10, 60 10"
              fill="#8B2D4B"
            />
            {/* Left ribbon */}
            <path
              className="ribbon ribbon-left"
              d="M60 45 C55 50, 40 60, 25 75 C20 80, 15 85, 10 85 C15 80, 25 70, 40 55 C50 45, 55 45, 60 45"
              fill="#8B2D4B"
            />
            {/* Right ribbon */}
            <path
              className="ribbon ribbon-right"
              d="M60 45 C65 50, 80 60, 95 75 C100 80, 105 85, 110 85 C105 80, 95 70, 80 55 C70 45, 65 45, 60 45"
              fill="#8B2D4B"
            />
          </svg>
        </div>

        {/* Names */}
        <h1 className="names">
          <span className="name">Sai Nagendra</span>
          <span className="ampersand">Weds</span>
          <span className="name">Sushma</span>
        </h1>

        {/* Coming Soon */}
        <div className="coming-soon-container">
          <h2 className="coming-soon">Coming Soon</h2>
          <p className="tagline">We're preparing something beautiful for you</p>
        </div>

        {/* Animated hearts */}
        <div className="hearts-container">
          <span className="heart">❤</span>
          <span className="heart">❤</span>
          <span className="heart">❤</span>
        </div>

        {/* Progress indicator */}
        <div className="progress-container">
          <div className="progress-bar">
            <div className="progress-fill" />
          </div>
          <p className="progress-text">Working on it with love... will be there soon in couple of days</p>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      {/* Sparkle effects */}
      <div className="sparkles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="sparkle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`
          }} />
        ))}
      </div>
    </div>
  )
}

export default App
