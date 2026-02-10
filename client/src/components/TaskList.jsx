// frontend/src/TaskList.jsx
import { Row, Col, Card, Badge, Button, Spinner } from 'react-bootstrap';

function TaskList({ tasks, loading, error, onDelete, onEdit }) {

  if (loading) {
    return <Spinner animation="border" />;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (tasks.length === 0) {
    return <div className="alert alert-info">No tasks yet. Create one in the sidebar!</div>;
  }

  // Helper function to format the due date
  const formatDueDate = (dateString) => {
    if (!dateString) {
      return 'No due date';
    }
    // new Date(dateString) can be off by one day due to timezones.
    // This line correctly interprets the date as local time.
    const date = new Date(dateString.replace(/-/g, '/').replace(/T.+/, ''));
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {tasks.map((task) => (
        <Col key={task._id}>
          <Card className={`shadow-sm border-${task.priority === 'High' ? 'danger' : (task.priority === 'Medium' ? 'warning' : 'secondary')}`}>
            <Card.Body>
              <Card.Title>{task.title}</Card.Title>
              <Card.Text className="flex-grow-5x">{task.description || 'No description'}</Card.Text>
              <Badge
                bg={task.priority === 'High' ? 'danger' : (task.priority === 'Medium' ? 'warning' : 'success')}
                text={task.priority === 'Medium' ? 'dark' : 'white'}
                className="mb-3 align-self-start"
              >
                {task.priority} Priority
              </Badge>
              <div className="mt-auto">
                <Button 
                  variant="primary" 
                  className="me-2"
                  onClick={() => onEdit(task)}
                >
                  Edit
                </Button>
                
                <Button
                  variant="outline-danger"
                  onClick={() => onDelete(task._id)}
                >
                  Delete
                </Button>
              </div>
            </Card.Body>
            
            {/* --- THIS BLOCK IS NOW UPDATED --- */}
            <Card.Footer className="text-muted" style={{ fontSize: '0.9rem' }}>
              Due: {formatDueDate(task.dueDate)}
            </Card.Footer>
            {/* --------------------------------- */}

          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default TaskList;