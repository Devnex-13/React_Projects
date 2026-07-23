import TodoItem from "./TodoItem"

const TodoItems = ({ items }) => {
  return (
    <>
      <div className="items-container">
          {items.map((item) => (<TodoItem todoName={item.name} todoDate={item.dueDate} />))}
      </div>
    </>
  );
};

export default TodoItems;