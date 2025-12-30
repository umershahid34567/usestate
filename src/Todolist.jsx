import React, { useState } from 'react'

const Todolist = () => {
    const [todo ,settodo] = useState("")
    const [umer ,setumer] = useState([])


    const handlechange =(e) =>{
        settodo(e.target.value) 
    }
    
    
    
    const handleclick= ()=>{
        setumer([...umer,todo])
        settodo("")
    }

  return (
    <div>
      <input type="text" placeholder='enter ....' value={todo} onChange={handlechange} />
      <button onClick={handleclick}>click</button>
      <ul>
            {umer.map((item,index) =>(
                <li key={index}>{item}</li>
            ))}
      </ul>
    </div>  
  )
}

export default Todolist
