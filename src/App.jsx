import styled from "styled-components";
import { Alert, Button, Container, Navbar, NavDropdown, Nav } from 'react-bootstrap';
import { useRef } from "react";
function App() {

  const StyleBtn = styled.button`
    background-color: #4CAF50; /* Green */
    border: none;
    color: white;
    padding: 15px 32px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 16px;
    margin: 4px 2px;
    cursor: pointer;
  `
  const Heading = styled.h1`
    color: red;
    border : 1px solid green;
    border-radius: 5px;
    margin: 20px;
    padding: 20px;
  `

  const inputRef = useRef(null);
  const handleInput = () => {
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.style.color='red';
  }
 
  return (
    <div>
      <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
      <h2>Style Component with react js</h2>
      <Heading>Hello Heading</Heading>
      <StyleBtn>Click Me</StyleBtn>
      <Button variant="success" size="lg">OK</Button>
      <Alert variant="success"> Hello Alert </Alert>

      <h2>useRef use in React</h2>
      <input ref={inputRef} type="text" placeholder="Enter your name" />
      <Button onClick={handleInput}>Submit</Button>
    </div>
  )
}

export default App
