import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo, setFilter, clearCompleted } from '../store/slices/todoSlice';
import { useState } from 'react';

function TodoList() {
  const { todos, filter } = useSelector((state) => state.todo);
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch(addTodo(inputValue));
      setInputValue('');
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="todo-container">
      <h2>✅ Todo List Example</h2>
      
      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button type="submit" className="btn btn-primary">Add</button>
      </form>

      <div className="todo-filters">
        <button
          onClick={() => dispatch(setFilter('all'))}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          All ({todos.length})
        </button>
        <button
          onClick={() => dispatch(setFilter('active'))}
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => dispatch(setFilter('completed'))}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          Completed ({completedCount})
        </button>
      </div>

      <ul className="todo-list">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
              className="todo-checkbox"
            />
            <span className="todo-text">{todo.text}</span>
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              className="btn-delete"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      {completedCount > 0 && (
        <button
          onClick={() => dispatch(clearCompleted())}
          className="btn btn-warning clear-completed"
        >
          Clear Completed ({completedCount})
        </button>
      )}
    </div>
  );
}

export default TodoList;
