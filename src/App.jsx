// import React, { useState } from 'react'

// const App = () => {
//  const[name, setchange]=useState(0)
//  const umer = () => {
//   setchange(name  )
//  }


//  const faiq = () => {
//   setchange(name-1)
//  }
//  const ali =()=>{
//   setchange(0)
//  }


//   return (
//     <>
//       <p className='text-3xl justify-center'>{name}</p>
//       <div className='gap-10 flex '>
//         <button onClick={umer} className='text-white font-medium   bg bg-green-500 py-4 px-5 rounded-md'>increment</button>
//       <button onClick={faiq} className='text-white font-medium   bg bg-red-500 py-4 px-5 rounded-md'>decrement</button>
//       <button onClick={ali} className='text-white font-medium   bg bg-purple-500 py-4 px-5 rounded-md'>reset</button>
//       </div>
//     </>
//   )
// }

// export default App






// import React, { useState } from 'react'



// const App = () => {
//   const [change ,setchange] = useState(true)
 
//   const [changes ,setchanges] = useState(false)


// const qqq = () => {
//   setchanges(!changes)
// }


//   return (
//     <div>
//       <button onClick={() => setchange(!change)} className='border p-2'>{change?"click":"clicks"}</button>
//       <p className={`${change ? "bg-green-700" : "bg-blue-700"}`} >{change ? "kuch b" : "hi"}</p>


//       <button onClick={qqq} className='p-2 rounded-2xl px-4 border-2 bg-red-600'>{changes ? "off": "on" }</button>
//       <ul className={`w-[20%] bg-gray-400 p-2 text-center ${changes ? "block" : "hidden"} `}>
//         <li>home</li>
//         <li>about</li>
//         <li>service</li>
//         <li>portfolio</li>
//         <li>blog</li>
//       </ul>

//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//   const[change,setchange] = useState(false)
  
//   return (
//     <div>
//      <button onClick={() => setchange(!change)} className='border p-2'>{change?"click":"clicks"}</button>
//       <p className={`${change ? "bg-green-700" : "bg-blue-700"}`} >{change ? "kuch b" : "hi"}</p>
//     </div>


//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//    const [changes ,setchanges] = useState(false)


//  const qqq = () => {
//   setchanges(!changes) 
// }
//   return (
//     <div>
//        <button onClick={qqq} className='p-2 rounded-2xl px-4 border-2 bg-red-600'>{changes ? "off": "on" }</button>
//      <ul className={`w-[20%] bg-gray-400 p-2 text-center ${changes ? "block" : "hidden"} `}>
//          <li>home</li>
//          <li>about</li>
//          <li>service</li>
//          <li>portfolio</li>
//          <li>blog</li>
//        </ul>
//     </div>
//   )
// }

// export default App












// import React, { useState } from 'react'

// const App = () => {
//   const[change,setchange] =useState(true)
//   const modes = () => {
//   setchange(!change) 
//  }

//  const [dark , light]=useState(true)
// const theam =()=>{
//   light(!dark)
// }
//   return (
//     <div className={`${dark?"bg-black":""}`}>
//       <button onClick={modes } className='p-2 rounded-2xl px-4 border-2 bg-red-600'>{change ? "off": "on" }</button>

//       <ul className={`w-[20%]  border  p-2 text-center ${change ? "block" : "hidden"} `}>
//         <li onClick={theam} className={`${dark?"bg-white":""}`} >light</li>
//         <li onClick={theam} className={`${light?" bg-white":" "}`}  >dark</li>
//        </ul>
//     </div>
//   )
// }

// export default App
















import React from 'react'
import Input from './Input'
import Todolist from './Todolist'
import Map from './Map'
import Search from './Search'

const App = () => {
  return (
    <div>
      {/* <Input/> */}
      {/* <Map/> */}
      {/* <Todolist/> */}
      <Search/>
    </div>
  )
}

export default App
























 