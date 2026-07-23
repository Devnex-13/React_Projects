const TodoItem = ({todoName, todoDate}) => {

  return (
    <div style={{"padding":"10px"}}>
      <div className="container">
          <div className="row">
            <div className="col-sm-9">
              <div className="row">
                <div className="col-8 col-sm-6">{todoName}</div>
                <div className="col-4 col-sm-6">{todoDate}</div>
              </div>
            </div>
            <div className="col-sm-3">
              <button type="button" className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default TodoItem;