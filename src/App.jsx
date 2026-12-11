import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './component/Card'

const App = () => {
  const [userData,setUserData]=useState([])
  const [index,setIndex]=useState(1)

  const getData=async()=>{
    let response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)
    setUserData(response.data)
  }
  

  useEffect(()=>{
    getData()
    
    
  },[index])

  let printUserData=<h3 className='absolute top-1/2 left-1/2'>Loading...</h3>
  if(userData.length>0){
    printUserData=userData.map((ele,idx)=>{
      return <div key={idx} >
        <Card ele={ele} />
      </div>
    })
  }
  return (
    <div className='bg-black h-screen p-4 text-white'>
      <div className='flex h-[82%] flex-wrap gap-4 p-2 justify-evenly'>
        {printUserData}
      </div>
      <div className='flex justify-center gap-6 items-center p-6 pl-18'>
        <button 
          onClick={()=>{
            if(index>1){
              setUserData([])
              setIndex(index-1)
            }
          }}
        >Prev</button>
        <h4>Page {index}</h4>
        <button 
          onClick={()=>{
            setUserData([])
            setIndex(index+1)
          }}
        >Next</button>
      </div>
    </div>
  )
}

export default App
