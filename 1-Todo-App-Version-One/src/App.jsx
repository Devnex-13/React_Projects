import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import Todo_Item_1 from "./components/Todo_Item_1";
import Todo_Item_2 from "./components/Todo_Item_2";
import "./App.css"

function App() {
  return (
    <div>
      <center className="todo-container">
        <AppName />
        
        <AddTodo />

        <div className="items-container">
          <Todo_Item_1 />
          <Todo_Item_2 />
        </div>
        
      </center>
    </div>
  );
}

export default App;
