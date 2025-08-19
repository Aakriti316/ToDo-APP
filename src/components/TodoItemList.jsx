import React from 'react'
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png'
import delete_tick from '../assets/delete.png'

const TodoItemList = ({text, isComplete, id, isDeleted,  IsCompletedorNot}) => {
  return (
    <div className="my-2 gap-3 flex items-center">
     <div onClick={()=>{IsCompletedorNot(id)}} className="flex items-center flex-1 cursor-pointer">
      <img src ={isComplete ? tick : not_tick} alt="completed" className="w-6"/>
      <h1 className={`ml-6 text-lg ${isComplete? "line-through": ""}`}>{text}</h1>
      {/* DOUBT  difference between {} and ${} */}
    </div> 
    {/* Image also has OnClick property */}
    <img onClick={()=>{isDeleted(id)}} src={delete_tick} className="w-4 cursor-pointer"/>  
    {/* img tag inside the div wasnt going to the cornor as the div has flex and flex-end will vertically bring it down. */}
    {/* the flex-1 in div streches it hence the here delete icon comes in the exact cornor */}
    </div>
  )
}

export default TodoItemList
