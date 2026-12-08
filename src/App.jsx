import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [user,setUser]=useState("Loading...")
  
  return (
    <div>
      <button onClick= {async()=>{
        let response=await (axios.get('https://picsum.photos/v2/list?page=2&limit=100'))
        console.log(response.data);
        setUser(response.data)
        
        
      }}>Get User</button>

      <div>
        
      </div>
    </div>
  )
}

export default App
