import React, { useState } from 'react'

const Search = () => {
    const [names ,setname] = useState("")
    const list = [
        {
        name:"yousaf",email: "yoousaf@gmail.com",number:22323,
    },
        {
        name:"ali",email: "alli@gmail.com",number:23456
    },
        {
        name:"hamza",email: "haamza@gmail.com",number:87654
    },
        {
        name:"saad",email: "saaad@gmail.com",number:64533
    },
    ]

    const filteritem = list.filter((item,index) =>
        item.name.toLowerCase().includes(names.toLowerCase())
    )



  return (
    <div>
      <input type="text" placeholder='search anything' value={names} onChange={(e) => setname(e.target.value)} />
        <div className="">
            {filteritem.map((item, index) =>{
                return(
                    <div key={index}>
                        <li >{item.name}</li>   
                        <li >{item.email}</li>
                        <li >{item.number}</li>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default Search
