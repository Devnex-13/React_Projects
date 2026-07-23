const AddTodo = () => {
  return (
    <div >
      <div class="container text-center">
          <div class="row">
            <div class="col-sm-9">
              <div class="row">
                <div class="col-8 col-sm-6">
                  <input type="text" placeholder="Enter Todo Here..."></input>
                </div>
                <div class="col-4 col-sm-6">
                  <input type="date" placeholder="Enter Todo Here..."></input>
                </div>
              </div>
            </div>
            <div class="col-sm-3">
              <button type="button" class="btn btn-success">
                Add
              </button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default AddTodo