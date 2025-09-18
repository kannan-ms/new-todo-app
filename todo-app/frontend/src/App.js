import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/todos`);
      if (response.data.success) {
        setTodos(response.data.data);
      }
      setError('');
    } catch (error) {
      console.error('Error fetching todos:', error);
      setError('Failed to load todos. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (todoData) => {
    try {
      const response = await axios.post(`${API_URL}/api/todos`, todoData);
      if (response.data.success) {
        setTodos([response.data.data, ...todos]);
        setError('');
      }
    } catch (error) {
      console.error('Error adding todo:', error);
      setError('Failed to add todo. Please try again.');
    }
  };

  const updateTodo = async (id, todoData) => {
    try {
      const response = await axios.put(`${API_URL}/api/todos/${id}`, todoData);
      if (response.data.success) {
        setTodos(todos.map(todo => 
          todo._id === id ? response.data.data : todo
        ));
        setError('');
      }
    } catch (error) {
      console.error('Error updating todo:', error);
      setError('Failed to update todo. Please try again.');
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/api/todos/${id}`);
      if (response.data.success) {
        setTodos(todos.filter(todo => todo._id !== id));
        setError('');
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      setError('Failed to delete todo. Please try again.');
    }
  };

  const toggleComplete = async (id) => {
    const todo = todos.find(t => t._id === id);
    if (todo) {
      await updateTodo(id, { ...todo, completed: !todo.completed });
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>📝 My Todo App</h1>
          <p>A simple todo list with CRUD operations</p>
        </header>

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError('')} className="close-error">×</button>
          </div>
        )}

        <div className="app-content">
          <div className="todo-form-section">
            <h2>Add New Todo</h2>
            <TodoForm onSubmit={addTodo} />
          </div>

          <div className="todo-list-section">
            <h2>Your Todos ({todos.length})</h2>
            {loading ? (
              <div className="loading">Loading todos...</div>
            ) : (
              <TodoList 
                todos={todos}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
                onToggleComplete={toggleComplete}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;