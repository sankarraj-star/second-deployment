import React, { useEffect } from 'react'

function Childs({data}) {
    useEffect(()=>{
        console.log("Child componet",data)
    })
  return (
    <div className='bg-warning m-3 p-2'>
        <h3>Childs Component {data}</h3>
    </div>
  )
}

export default React.memo(Childs)