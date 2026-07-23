import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import "./App.css"
import TodoItems from "./components/TodoItems";

function App() {

  const todoItems = [
    {
      name:"Buy Milk",
      dueDate:"4/10/2025"
    },
    {
      name:"Go to School",
      dueDate:"4/10/2025"
    },
    {
      name:"Shopping",
      dueDate:"10/10/2025"
    }
  ]

  return (
    <div>
      <center className="todo-container">
        <AppName />
        
        <AddTodo />

        <TodoItems items={todoItems}/>
        
      </center>
    </div>
  );
}

export default App;
