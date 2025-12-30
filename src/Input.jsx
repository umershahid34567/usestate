import React, { useState } from 'react'

const Input = () => {
    const [name,setname] = useState(["firstname" ,"secondname"])

    const handlechange = (e) =>{
        setname({...name ,[e.target.name] : e.target.value})
    }
    
  return (
    <div>
      <input type="text" placeholder='enter any button' name='firstname' value={name.firstname} onChange={handlechange} />
      <input type="text" placeholder='enter any button' name='secondname' value={name.secondname} onChange={handlechange} />
      <p>hello {name.firstname} {name.secondname}</p>
    </div>
  )
}

export default Input
