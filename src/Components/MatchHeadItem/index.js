import './index.css'

const MatchHeadItem = props => {
  const {eachItem, changeTabSection, isTabSelected} = props
  const setTabId = () => {
    changeTabSection(eachItem.tabId)
  }

  const resTab = isTabSelected ? 'selected-head' : ''
  console.log(isTabSelected)
  return (
    <li className="li-head-container">
      <button
        type="button"
        className={`headButton ${resTab}`}
        onClick={setTabId}
      >
        {eachItem.displayText}
      </button>
    </li>
  )
}

export default MatchHeadItem
