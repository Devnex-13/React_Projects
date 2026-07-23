import { useState } from "react";
import AllButtons from "../Components/AllButtons";
import Input from "../Components/Input"
import styles from "./App.module.css"
function App() {

  const [display, setDisplay] = useState([]);

  const handleButtonClick = (value) => {
    switch (value){
      case "=":
        setDisplay(eval(display));
        break;
      case "Del":
        setDisplay(display.slice(0,(display.length)-1));
        break;
      case "C":
        setDisplay("");
        break;
      default:
        setDisplay((prev) => prev + value);
    }    
  }


  return (
    <div className={styles.Box}>
    <div className={styles.calsi}>
      <Input display={display} />
      <AllButtons setDisplay={handleButtonClick} />
    </div>
  </div>
  )
}

export default App
