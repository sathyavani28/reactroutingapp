import React, { useState } from 'react'

export default function DemoSession() 
{ 
     const [formdata,setFormData] = useState({
             name:"",
             location:"" 
         })
    
     const handleChange = (e) => {

             const {id,value} = e.target
             setFormData({...formdata,[id]:value})
     }



     const savedata = () => {
             sessionStorage.setItem("name",formdata.name)
             sessionStorage.setItem("location",formdata.location)

     }

     const removename = () => {
           sessionStorage.removeItem("name")
     }

     const cleardata = () => {
        sessionStorage.clear()
     }





  return (
    <div>
         <h3>Session Storage Demo</h3>

        <input type="text" id="name" placeholder='Enter Name' onChange={handleChange}/>
        <input type="text" id="location"  placeholder='Enter Location' onChange={handleChange}/>


        <button onClick={savedata}>Save</button>
        <button onClick={removename}>Remove Name</button>
        <button onClick={cleardata}>Clear All</button>

        <p>Name: {sessionStorage.getItem("name")}</p>
        
        <p>Location: {sessionStorage.getItem("location")}</p>
      

    </div>
  )
}
