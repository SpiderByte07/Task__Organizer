// 1. THE FIX IS HERE: We added 'useState' to the import
import { useState } from 'react';
import { Offcanvas, Button, Form, Alert } from 'react-bootstrap';
import axios from 'axios';

// 2. Accept the `onApiError` prop
function Sidebar({ show, handleClose, onTaskCreated, onApiError }) {
  // 3. These lines use useState and caused the error
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) {
      setError('Title is required.');
      return;
    }
    
    try {
      const taskData = { 
        title, 
        description, 
        priority,
        dueDate: dueDate || null
      };
      const response = await axios.post('/api/tasks', taskData);
      
      onTaskCreated(response.data);
      
      // Reset form
      setTitle('');
      setDescription('');
      setPriority('Medium');
      setDueDate('');
      setError(null);
      handleClose();

    } catch (err) {
      // 4. Use the onApiError handler
      if (err.response && err.response.status === 401) {
        onApiError(err);
      } else {
        setError('Failed to create task. Please try again.');
      }
    }
  };

  return (
    <Offcanvas show={show} onHide={handleClose}>
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Manage Tasks</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <h5>Create New Task</h5>
        <Form onSubmit={handleSubmit}>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form.Group className="mb-3" controlId="taskTitle">
            <Form.Label>Task Title*</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="e.g., Finish report" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="taskDescription">
            <Form.Label>Description</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={3} 
              columns
              placeholder="e.g., Finalize Q3 data" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="taskPriority">
            <Form.Label>Priority</Form.Label>
            <Form.Select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3" controlId="taskDueDate">
            <Form.Label>Due Date</Form.Label>
            <Form.Control 
              type="date" 
              value={dueDate} 
              onChange={(e) => setDueDate(e.target.value)} 
            />
          </Form.Group>
          <Button variant="success" type="submit" className="w-100">
            Create Task
          </Button>
        </Form>
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default Sidebar;