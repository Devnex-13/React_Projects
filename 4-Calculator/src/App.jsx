import AllButtons from "../Components/AllButtons"
import Input from "../Components/Input"
import styles from "./App.module.css"
function App() {

  return (
    <div className={styles.Box}>
    <div className={styles.calsi}>
      <Input />
      <AllButtons />
    </div>
  </div>
  )
}

export default App
