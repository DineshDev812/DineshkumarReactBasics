import React, { useState } from 'react'

const State=()=>
     {
    const [count,setcount]=useState(0)
  return (
    <div>
        <h1>Use State Example</h1>
        <h2> count : {count}</h2>
        <button onClick={()=>setcount(count+1)}>+</button>
        <button onClick={()=>setcount(count-1)}>-👀</button>
    </div>
  )
}

export default State