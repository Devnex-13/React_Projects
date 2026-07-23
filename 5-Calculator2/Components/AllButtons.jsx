import ButtonContainer from "./ButtonContainer"

const AllButtons = ({setDisplay}) => {

  

  return (
    <div>
      <ButtonContainer Arr={["C","1","2","3"]} handleButtonClick={setDisplay}/>
      <ButtonContainer Arr={["+","4","5","6"]} handleButtonClick={setDisplay}/>
      <ButtonContainer Arr={["-","7","8","9"]} handleButtonClick={setDisplay}/>
      <ButtonContainer Arr={["*","00","0","="]} handleButtonClick={setDisplay}/>
      <ButtonContainer Arr={["/",".","**","Del"]} handleButtonClick={setDisplay}/>
    </div>
  )
}

export default AllButtons