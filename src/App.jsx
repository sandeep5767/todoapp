import { useState } from 'react'
import { MdCheck,MdDeleteForever  } from "react-icons/md";

const App = () => {
  const [inputValue, setInputValue] = useState("")
  const [task, setTask] = useState([])

  const handleInputChange = (value) => {
    setInputValue(value)
  }


  const handleFormSubmit = (e) => {
    e.preventDefault()

    if (!inputValue) return;

    if (task.includes(inputValue)) {
       setInputValue("")
      return
    }

    setTask((prevData) => [...prevData, inputValue])

    setInputValue("")
  }
  return (
    <section className='todo-container'>
      <header>
        <h2>Todo App</h2>
      </header>
      <section className="form">
        <form onSubmit={handleFormSubmit}>
          <input type="text" value={inputValue} autoComplete='off' onChange={(e) => handleInputChange(e.target.value)} />
          <button type='submit' className='todo-btn'>Add Task</button>
        </form>
      </section>
      <section className='myUnOrdList'>
        {
          task.map((item,index)=>{
            return(
              <li key={index} className='todo-item'>
                <span>{item}</span>
                <button className='check-btn'><MdCheck/></button>
                <button className='delete-btn'><MdDeleteForever/></button>
              </li>

            )
          })
        }
      </section>
    </section >
  )
}

export default App