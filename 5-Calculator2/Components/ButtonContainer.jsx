import Button from "./Button"

const ButtonContainer = ({ Arr, handleButtonClick }) => { 

  return (
    <div style={{"display":"flex"}}>
      {Arr.map((val) => (
        <Button key={val} value={val} handleClick={handleButtonClick}/>
      ))}
    </div>
  )
}

export default ButtonContainer