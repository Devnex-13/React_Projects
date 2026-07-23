const Todo_Item_2 = () => {

  let todoName = "Go To Collage";
  let todoDate = "4/10/2023";

  return (
    <div style={{"padding":"10px"}}>
      <div class="container">
          <div class="row">
            <div class="col-sm-9">
              <div class="row">
                <div class="col-8 col-sm-6">{todoName}</div>
                <div class="col-4 col-sm-6">{todoDate}</div>
              </div>
            </div>
            <div class="col-sm-3">
              <button type="button" class="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Todo_Item_2