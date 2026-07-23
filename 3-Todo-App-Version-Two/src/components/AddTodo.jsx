import styles from "./AddTodo.module.css"

const AddTodo = () => {
  return (
    <div >
      <div className="container text-center">
          <div className="row">
            <div className="col-sm-9">
              <div className="row">
                <div className="col-8 col-sm-6">
                  <input className={styles.inputBox} type="text" placeholder="Enter Todo Here..."></input>
                </div>
                <div className="col-4 col-sm-6">
                  <input type="date" className={styles.inputBox}></input>
                </div>
              </div>
            </div>
            <div className="col-sm-3">
              <button type="button" className="btn btn-success">
                Add
              </button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default AddTodo