import React from 'react'

const Map = () => {
    const list =[
        {
        name:"yousaf",email: "yousaf@gmail.com",number:22323, Image:"/vite.svg"
    },
        {
        name:"ali",email: "yousaf@gmail.com",number:23456
    },
        {
        name:"hamza",email: "yousaf@gmail.com",number:87654
    },
        {
        name:"saad",email: "yousaf@gmail.com",number:64533
    },
]
  return (
    <div>
      <ul>
        {list.map((item ,index) =>{
            return(
                <div>
                    <li>{item.name}</li>
                    <li>{item.email}</li>
                    <li>{item.number}</li>
                    <img src={item.Image} alt="" />
                </div>
            )
        })}
      </ul>
    </div>
  )
}

export default Map
