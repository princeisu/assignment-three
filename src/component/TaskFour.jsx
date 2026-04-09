import styled from "styled-components";

const NavLink = styled.a`
  color: black;
  text-decoration: none;
  font-size: 16px;
  padding :5px;

  /* Hover effect */
  &:hover {
    color: red;
  }

  /* Hide on mobile screens */
  @media (max-width: 600px) {
    display: none;
  }
`;

function TaskFour() {
    return(<>
    <nav>
  <NavLink href="#">Home</NavLink>
  <NavLink href="#">About</NavLink>
  <NavLink href="#">Contact</NavLink>
</nav></>)
    
}


export default TaskFour;