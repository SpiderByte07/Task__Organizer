// frontend/src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import AppNavbar from '../components/AppNavbar';
import Sidebar from '../components/Sidebar';
import TaskList from '../components/TaskList';
import EditModal from '../components/EditModal';
import { useAuth } from '../context/AuthContext';

import '../App.css';

function Dashboard() {
  const { logout } = useAuth();
  const [sidebarShow, setSidebarShow] = useState(false);
  const [theme, setTheme] = useState('light');
  const [tasks, setTasks] = useState([]); // This is the MASTER list
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  // 1. ADD NEW STATE FOR THE SEARCH TERM
  const [searchTerm, setSearchTerm] = useState('');

  // --- (All handlers: handleSidebarClose, toggleTheme, handleApiError... no changes) ---
  const handleSidebarClose = () => setSidebarShow(false);
  const handleSidebarToggle = () => setSidebarShow((prev) => !prev);
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleApiError = (err) => {
    if (err.response && err.response.status === 401) {
      logout();
    } else {
      setError('An error occurred. Please try again.');
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    
    axios.get('/api/tasks')
      .then(response => {
        setTasks(response.data); // This is the MASTER list
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
        handleApiError(err);
      });
  }, [theme, logout]);

  // --- (All CRUD Handlers: handleTaskCreated, handleDeleteTask, etc... no changes) ---
  const handleTaskCreated = (newTask) => {
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const handleDeleteTask = (taskId) => {
    axios.delete(`/api/tasks/${taskId}`)
      .then(response => {
        setTasks((prevTasks) => prevTasks.filter(task => task._id !== taskId));
      })
      .catch(handleApiError);
  };

  const handleEditClick = (task) => setEditingTask(task);
  const handleCloseModal = () => setEditingTask(null);

  const handleTaskUpdated = (updatedTask) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );
    setEditingTask(null);
  };
  
  // 2. CREATE A DERIVED LIST BASED ON THE SEARCH TERM
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="d-flex flex-column">
      <AppNavbar
        toggleSidebar={handleSidebarToggle}
        toggleTheme={toggleTheme}
        currentTheme={theme}
        // 3. PASS THE STATE AND SETTER TO THE NAVBAR
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <Sidebar
        show={sidebarShow}
        handleClose={handleSidebarClose}
        onTaskCreated={handleTaskCreated}
        onApiError={handleApiError}
      />
      <main className="container-fluid p-4">
        <h2>Task List</h2>
        <TaskList
          // 4. PASS THE NEW FILTERED LIST TO THE TASKLIST
          tasks={filteredTasks}
          loading={loading}
          error={error}
          onDelete={handleDeleteTask}
          onEdit={handleEditClick}
        />
      </main>
      <EditModal
        show={!!editingTask}
        task={editingTask}
        onClose={handleCloseModal}
        onTaskUpdated={handleTaskUpdated}
        onApiError={handleApiError}
      />
    </div>
  );
}

export default Dashboard;