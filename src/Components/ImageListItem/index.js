import './index.css'

const ImageListItem = props => {
  const {eachimageList, generateRandomNumber} = props
  const genRand = () => {
    generateRandomNumber(eachimageList.id)
  }
  return (
    <li className="li-image-container">
      <button className="imageButton" type="button" onClick={genRand}>
        <img
          src={eachimageList.thumbnailUrl}
          alt="thumbnail"
          className="thumbnailImage"
        />
      </button>
    </li>
  )
}

export default ImageListItem
