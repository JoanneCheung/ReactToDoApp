import React, { useState, useEffect } from 'react';

// Utility function to generate unique IDs
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Todo Component
function Todo({ id, task, removeTodo, editTodo, isCompleted, toggleComplete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (editValue.trim()) {
      editTodo(id, editValue);
      setIsEditing(false);
    }
  };

  const handleRemove = () => {
    setIsDeleting(true);
    setTimeout(() => {
      removeTodo(id);
    }, 300);
  };

  const todoStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '15px',
    margin: '10px 0',
    backgroundColor: isDeleting ? 'transparent' : '#fff',
    border: '1px solid #ddd',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    opacity: isDeleting ? 0 : 1,
    transform: isDeleting ? 'translateX(100%)' : 'translateX(0)'
  };

  const taskStyle = {
    flex: 1,
    fontSize: '16px',
    textDecoration: isCompleted ? 'line-through' : 'none',
    color: isCompleted ? '#999' : '#333'
  };

  const buttonStyle = {
    margin: '0 5px',
    padding: '8px 15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.2s'
  };

  const editButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#2196F3',
    color: 'white'
  };

  const completeButtonStyle = {
    ...buttonStyle,
    backgroundColor: isCompleted ? '#FFC107' : '#4CAF50',
    color: 'white'
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f44336',
    color: 'white'
  };

  const inputStyle = {
    flex: 1,
    padding: '8px',
    fontSize: '16px',
    border: '2px solid #2196F3',
    borderRadius: '4px',
    marginRight: '10px'
  };

  if (isEditing) {
    return (
      <div style={todoStyle}>
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          style={inputStyle}
          data-testid="edit-input"
          autoFocus
        />
        <button 
          onClick={handleUpdate}
          style={{ ...buttonStyle, backgroundColor: '#4CAF50', color: 'white' }}
          data-testid="save-button"
        >
          Save
        </button>
        <button 
          onClick={() => setIsEditing(false)}
          style={{ ...buttonStyle, backgroundColor: '#999', color: 'white' }}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div style={todoStyle} data-testid={`todo-${id}`}>
      <span style={taskStyle} data-testid="todo-task">{task}</span>
      <button 
        onClick={toggleComplete}
        style={completeButtonStyle}
        data-testid="complete-button"
      >
        {isCompleted ? 'Undo' : 'Mark as completed'}
      </button>
      <button 
        onClick={handleEdit}
        style={editButtonStyle}
        data-testid="edit-button"
      >
        Edit
      </button>
      <button 
        onClick={handleRemove}
        style={deleteButtonStyle}
        data-testid="remove-button"
      >
        X
      </button>
    </div>
  );
}

// NewTodoForm Component
function NewTodoForm({ addTodo }) {
  const [task, setTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim()) {
      addTodo(task);
      setTask('');
    }
  };

  const formStyle = {
    margin: '20px 0',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px'
  };

  const inputStyle = {
    width: '70%',
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #ddd',
    borderRadius: '4px',
    marginRight: '10px'
  };

  const buttonStyle = {
    padding: '12px 30px',
    fontSize: '16px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  return (
    <div style={formStyle}>
      <h3>Add a New Todo</h3>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a new task..."
        style={inputStyle}
        data-testid="new-todo-input"
      />
      <button 
        onClick={handleSubmit}
        style={buttonStyle}
        data-testid="add-todo-button"
      >
        Add Todo
      </button>
    </div>
  );
}

// TodoList Component
function TodoList() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (task) => {
    const newTodo = {
      id: generateId(),
      task,
      isCompleted: false
    };
    setTodos(todos => [...todos, newTodo]);
  };

  const removeTodo = (id) => {
    setTodos(todos => todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newTask) => {
    setTodos(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, task: newTask } : todo
      )
    );
  };

  const toggleComplete = (id) => {
    setTodos(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  return (
    <div>
      <NewTodoForm addTodo={addTodo} />
      <div data-testid="todo-list">
        {todos.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999', fontSize: '18px' }}>
            No todos yet. Add one above!
          </p>
        ) : (
          todos.map(todo => (
            <Todo
              key={todo.id}
              id={todo.id}
              task={todo.task}
              isCompleted={todo.isCompleted}
              removeTodo={removeTodo}
              editTodo={editTodo}
              toggleComplete={() => toggleComplete(todo.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

// App Component
export default function App() {
  const appStyle = {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#fafafa',
    minHeight: '100vh'
  };

  const headerStyle = {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  };

  return (
    <div style={appStyle}>
      <h1 style={headerStyle}>📝 Todo App</h1>
      <TodoList />
    </div>
  );
}
