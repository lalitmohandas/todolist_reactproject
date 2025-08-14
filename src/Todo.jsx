import React, { useState } from 'react'
import { MdDelete } from 'react-icons/md';

function Todo() {
    let[input,setinput]=useState("")
    let[data,setdata]=useState([])

  function getinput(e){
      console.log(e.target.value);
      setinput(e.target.value)
  }
  function getdata(){
    if(input.trim()=== "")return;
    console.log(input);
      setdata([...data,input])
      setinput("")
  }
  function deletetask(index){
      let deletedata=data.filter((value,i)=>{
        return i!=index
      })
      setdata(deletedata)
  }
  function deleteall(){
    setdata([])
  }
  return (
    <>
    <div className="container">
        <div className="taskinput">
             <input type="text" placeholder='Enter Task Here' onChange={getinput} value={input}/>
            <button onClick={getdata}>Add</button>
        </div>
      { data.map((element, index) => {
        return(
           <div className="taskdata" key={index}>
            <p>{element}</p>
            <i onClick={() => deletetask(index)}><MdDelete /></i>
          </div>
        )
      }
      )}
         {data.length > 0 && <button onClick={deleteall}>Delete All</button>}
    </div>
    </>
  )
}

export default Todo