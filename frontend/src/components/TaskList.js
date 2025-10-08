import React, { useState, useContext } from 'react';
import { UIStateContext } from '../context/UIStateContext';
import '../styles/TaskList.css';

const TaskList = () => {
  const { uiState, updateUIState } = useContext(UIStateContext);
  const [tasks, setTasks] = useState([
    { id: 'task-1', title: 'Update dashboard design', completed: true, priority: 'high' },
    { id: 'task-2', title: 'Implement AI integration', completed: false, priority: 'high' },
    { id: 'task-3', title: 'Review user feedback', completed: false, priority: 'medium' },
    { id: 'task-4', title: 'Optimize performance', completed: true, priority: 'medium' },
    { id: 'task-5', title: 'Write documentation', completed: false, priority: 'low' },
  ]);

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#667eea';
    }
  };

  return (
    <div className="task-list-card" id="task-list-card">
      <div className="task-header">
        <div>
          <h3 className="task-title">Task Manager</h3>
          <p className="task-subtitle">{tasks.filter(t => !t.completed).length} pending tasks</p>
        </div>
        <button className="add-task-btn" id="add-task-btn">+ Add</button>
      </div>

      <div className="task-list" id="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            id={task.id}
            className={`task-item ${task.completed ? 'completed' : ''}`}
            onClick={() => toggleTask(task.id)}
          >
            <div className="task-checkbox">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                id={`${task.id}-checkbox`}
              />
              <div className="checkbox-custom"></div>
            </div>
            <div className="task-content">
              <div className="task-text">{task.title}</div>
              <div
                className="task-priority"
                style={{ background: `${getPriorityColor(task.priority)}20`, color: getPriorityColor(task.priority) }}
              >
                {task.priority}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="task-footer">
        <button className="clear-completed-btn" id="clear-completed-btn">
          Clear Completed
        </button>
      </div>
    </div>
  );
};

export default TaskList;
