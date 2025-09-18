import React, { useState } from 'react';

const TodoItem = ({ todo, onUpdate, onDelete, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description || '',
    priority: todo.priority
  });

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editData.title.trim()) {
      alert('Title cannot be empty');
      return;
    }
    onUpdate(todo._id, { ...editData, completed: todo.completed });
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setEditData({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority
    });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo._id);
    }
  };

  if (isEditing) {
    return (
      <div className="todo-item">
        <form onSubmit={handleEditSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="title"
              value={editData.title}
              onChange={handleEditChange}
              placeholder="Todo title..."
              maxLength="200"
              style={{ marginBottom: '10px' }}
            />
          </div>
          
          <div className="form-group">
            <textarea
              name="description"
              value={editData.description}
              onChange={handleEditChange}
              placeholder="Todo description..."
              maxLength="500"
              rows="3"
              style={{ marginBottom: '10px' }}
            />
          </div>
          
          <div className="form-group">
            <select
              name="priority"
              value={editData.priority}
              onChange={handleEditChange}
              style={{ marginBottom: '15px' }}
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
          
          <div className="todo-actions">
            <button type="submit" className="btn btn-success btn-sm">
              Save
            </button>
            <button 
              type="button" 
              onClick={handleEditCancel}
              className="btn btn-secondary btn-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-header">
        <h3 className="todo-title">{todo.title}</h3>
        <span className={`priority-badge priority-${todo.priority}`}>
          {todo.priority}
        </span>
      </div>
      
      {todo.description && (
        <p className="todo-description">{todo.description}</p>
      )}
      
      <div className="todo-meta">
        <div className="todo-date">
          <small>Created: {formatDate(todo.createdAt)}</small>
          {todo.updatedAt !== todo.createdAt && (
            <><br /><small>Updated: {formatDate(todo.updatedAt)}</small></>
          )}
        </div>
        
        <div className="todo-actions">
          <button
            onClick={() => onToggleComplete(todo._id)}
            className={`btn btn-sm ${todo.completed ? 'btn-secondary' : 'btn-success'}`}
            title={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {todo.completed ? '↶ Undo' : '✓ Done'}
          </button>
          
          <button
            onClick={() => setIsEditing(true)}
            className="btn btn-secondary btn-sm"
            title="Edit todo"
          >
            ✏️ Edit
          </button>
          
          <button
            onClick={handleDelete}
            className="btn btn-danger btn-sm"
            title="Delete todo"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;