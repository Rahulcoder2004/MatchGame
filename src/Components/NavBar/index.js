import './index.css'

const NavBar = props => {
  const {timer, score} = props
  return (
    <nav className="navContainer">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
        alt="website logo"
        className="websiteLogoImage"
      />
      <ul className="nav-content-container">
        <li>
          <p className="s-text">
            Score: <span className="scoreNum-text">{score}</span>
          </p>
        </li>
        <li>
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
            alt="timer"
            className="timerImage"
          />
          <p className="timertext">{timer} sec</p>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
