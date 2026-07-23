import ButtonContainer from "./ButtonContainer"

const AllButtons = () => {
  return (
    <div>
      <ButtonContainer v1="C" v2="1" v3="2" v4="3"/>
      <ButtonContainer v1="+" v2="4" v3="5" v4="6"/>
      <ButtonContainer v1="-" v2="7" v3="8" v4="9"/>
      <ButtonContainer v1="*" v2="00" v3="0" v4="="/>
      <ButtonContainer v1="/" v2="//" v3="**" v4="Del"/>
    </div>
  )
}

export default AllButtons