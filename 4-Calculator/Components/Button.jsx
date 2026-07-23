import styles from "./Button.module.css"
const Button = ({value}) => {
  return (
    <div>
      <button className={styles.buttonContainer}>{value}</button>
    </div>
  )
}

export default Button