import React from 'react'

function Usercard({name,role,status}) {
  return (
    <div>
        <h1>name:{name}</h1>
        <h3>role:{role}</h3>
        <h3>status:{status}</h3>
    </div>
  )
}

export default Usercard