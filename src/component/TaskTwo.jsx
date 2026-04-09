import styled from "styled-components";
const Card = styled.div`
  padding: 16px;
  border-radius: 6px;
  color: white;
  font-weight: bold;

  background-color: ${(props) =>
    props.type === "success"
      ? "green"
      : props.type === "error"
        ? "red"
        : "gray"};
`;

function TaskTwo({ type, message }) {
  return <Card type={type}>{message}</Card>;
}

export default TaskTwo;