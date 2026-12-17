import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'



function Home() {
  let navigate=useNavigate()
  const [input,setinput]=useState("")
  const handleJoin=()=>{
  navigate(`/room/${input}`)

}
  return (
    <div id='home'>
      <input type='text' placeholder='Enter room id'value={input} onChange={(e)=>setinput(e.target.val)}/>
      <button onClick={handleJoin}>Join Now</button>
    </div>
  )
}

export default Home
