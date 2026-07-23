import Button from "./Button"

const ButtonContainer = ({v1 , v2, v3, v4}) => {
  return (
    <div style={{"display":"flex"}}>
      <Button value={v1}/>
      <Button value={v2}/>
      <Button value={v3}/>
      <Button value={v4}/>
    </div>
  )
}

export default ButtonContainer