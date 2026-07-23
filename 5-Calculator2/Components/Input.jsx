import styles from "./Input.module.css"

const Input = ({ display }) => {
  return (
      <input type="text" className={styles.display}  readOnly value={display} style={{"fontSize":"30px"}} >
      </input>
  )
}

export default Input