import { Navbar, Container, Button, Nav, Form } from 'react-bootstrap';
import { BsJustifyLeft, BsSearch, BsMoonStarsFill, BsSunFill } from 'react-icons/bs'; 
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function AppNavbar({ toggleSidebar, toggleTheme, currentTheme, searchTerm, onSearchChange }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    // The navbar *always* has data-bs-theme="dark" for white text/buttons
    <Navbar data-bs-theme="dark" expand="lg" className="shadow-sm navbar-gradient">
      <Container fluid>
        <Button variant="outline-light" onClick={toggleSidebar} className="me-2">
          <BsJustifyLeft size={24} />
        </Button>
        
        <Navbar.Brand href="#" className="fw-bold">
          Project Dashboard
        </Navbar.Brand>

        {/* Search Bar Form */}
        <Form className="d-flex flex-grow-1 mx-3 mx-lg-5">
          <div className="search-bar-wrapper">
            {/* 1. Conditionally set the icon class */}
            <BsSearch 
              className={`search-icon-base ${currentTheme === 'light' ? 'search-icon-light' : 'search-icon-dark'}`} 
            />
            <Form.Control
              type="search"
              placeholder="Search for anything..."
              // 2. Conditionally set the input class
              className={`search-input-base ${currentTheme === 'light' ? 'search-input-light' : 'search-input-dark'}`}
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </Form>

        {/* Theme and Logout buttons */}
        <Nav className="ms-auto d-flex flex-row align-items-center">
          
          <Button variant="outline-light" onClick={toggleTheme} className="me-2">
            {currentTheme === 'light' ? <BsMoonStarsFill /> : <BsSunFill />}
          </Button>

          <Button variant="outline-light" onClick={handleLogout}>
            Logout
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;