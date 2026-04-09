import { useState } from 'react'
import './App.css'
import TaskOne from './component/TaskOne'
import TaskTwo from './component/TaskTwo'
import TaskThreeHeader from './component/TaskThreeHeader'
import TaskThreeFooter from './component/TaskThreeFooter'
import TaskFour from './component/TaskFour'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <h3 className="customheading">TASK ONE </h3>
      <TaskOne />
      <br />
      <h3 className="customheading">TASK TWO(StatusCard component) </h3>
      <TaskTwo type="success" message="Transaction  Successful!" />
      <TaskTwo type="error" message="Something went wrong!" />
      <br />


      <h3 className="customheading">TASK THREE (Brand Primary color)</h3>
      <TaskThreeHeader />
      <br /> <br /> <br />
      <TaskThreeFooter />
      <br />


      <h3 className="customheading">TASK Four(navigation link)</h3>
      <TaskFour />
      <br />


    </div>
  )
}

export default App
