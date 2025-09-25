import './index.css'
import {Component} from 'react'
import MatchHeadItem from '../MatchHeadItem'
import ImageListItem from '../ImageListItem'
import NavBar from '../NavBar'

class MatchGame extends Component {
  state = {
    score: 0,
    timer: 60,
    displayedHead: 'FRUIT',
    randomNum: 0,
    isCorrect: true,
  }

  componentDidMount() {
    this.timerId = setInterval(this.tick, 1000)
  }

  tick = () => {
    const {timer} = this.state
    if (timer > 0) {
      this.setState(previousTimer => ({
        timer: previousTimer.timer - 1,
      }))
    } else {
      clearInterval(this.timerId)
      this.setState({isCorrect: false})
    }
  }

  changeTabSection = id => {
    this.setState({displayedHead: id})
  }

  generateRandomNumber = id => {
    const {randomNum} = this.state
    const {imagesList} = this.props
    if (imagesList[randomNum].id === id) {
      this.setState(previousScore => ({
        score: previousScore.score + 1,
        randomNum: Math.floor(Math.random() * 30),
        isCorrect: true,
      }))
    } else {
      clearInterval(this.timerId)
      this.setState({isCorrect: false})
    }
  }

  resetButton = () => {
    this.setState({
      score: 0,
      timer: 60,
      displayedHead: 'FRUIT',
      randomNum: Math.floor(Math.random() * 30),
      isCorrect: true,
    })
  }

  render() {
    const {tabsList, imagesList} = this.props
    const {displayedHead, randomNum, score, timer, isCorrect} = this.state
    const filterdResult = imagesList.filter(
      eachFilter => displayedHead === eachFilter.category,
    )

    return (
      <div className="mainContainer">
        <NavBar timer={timer} score={score} />
        {isCorrect && (
          <div className="bodyContainer">
            <div>
              <img
                src={imagesList[randomNum].imageUrl}
                alt="match"
                className="matchImage"
              />
            </div>
            <ul className="matchHeadItem-container">
              {tabsList.map(eachItem => (
                <MatchHeadItem
                  eachItem={eachItem}
                  key={eachItem.tabId}
                  changeTabSection={this.changeTabSection}
                  isTabSelected={displayedHead === eachItem.tabId}
                />
              ))}
            </ul>

            <ul className="imageListContainer">
              {filterdResult.map(eachimageList => (
                <ImageListItem
                  eachimageList={eachimageList}
                  key={eachimageList.id}
                  generateRandomNumber={this.generateRandomNumber}
                />
              ))}
            </ul>
          </div>
        )}

        {!isCorrect && (
          <div className="bodyContainer">
            <div className="resultBannerContainer">
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
                alt="trophy"
                className="trophyImage"
              />
              <p className="you-sco-text">YOUR SCORE</p>
              <p className="scoreResult">{score}</p>
              <button
                type="button"
                className="resultButton"
                onClick={this.resetButton}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
                  alt="reset"
                  className="resetImage"
                />
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }
}

export default MatchGame
