import React, { Children, useEffect, useState } from 'react'
import Childs from './Childs'
import C from './C';

function Parent() {
    const [count,SetCount]=useState(0)
    const [value,setValue]=useState(0)
    const increment=()=>{
        SetCount(count+1)
        if(count%4==0)
            setValue(count)
    
    }
    useEffect(()=>{
        console.log("Parent component")
    })
  return (
    <div className='bg-danger m-3 p-2'>
        <h1>Parent Component</h1>
        <h3 onClick={increment}>{count}</h3>
        <Childs data={value}/>
        </div>
  )
}

export default Parent