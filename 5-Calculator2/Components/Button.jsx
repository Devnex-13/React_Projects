import styles from "./Button.module.css"
const Button = ({value, handleClick}) => {

  return (
      <button className={styles.buttonContainer} value={value} onClick={() => handleClick(value)} >{value}</button>
  )
}

export default Button