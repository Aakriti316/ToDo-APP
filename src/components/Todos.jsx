import React, { useRef, useState, useEffect } from 'react'
import Todosimg from '../assets/todo_icon.png'
import TodoItemList from './TodoItemList'

const Todos = () => {

    const [newtodo,setNewTodo]=useState(localStorage.getItem("Todos")? JSON.parse(localStorage.getItem("Todos")): []);
    const inputRef= useRef();
    const add=()=>{
    const inputText=inputRef.current.value.trim();
    console.log(inputText);
    if(inputText==="") return null; 
    const addnewtodo={
          id: Date.now(),
          text: inputText,
          IsComplete: false
    }

    setNewTodo((prev)=>[...prev,addnewtodo])
    inputRef.current.value="";
}  
//    in callback to setter function full array is getting passed
   const deletetodo=(id)=>{
           setNewTodo((prev)=>{
                return prev.filter((previtems)=>
                previtems.id!==id
               )
           })
   }

   const IsCompletedorNot=(id)=>{
      setNewTodo((prev)=>{
             return prev.map((items)=>{if(items.id===id){return {...items, IsComplete: !items.IsComplete}}
             return items;})
             
      })
   }

   useEffect(()=>{
      localStorage.setItem("Todos",JSON.stringify(newtodo));
   },[newtodo])
  return (


      <div className="text-red-700 bg-white rounded-xl w-11/12 max-w-md flex flex-col p-7 min-h-[590px] place-self-center py-4">
        {/* 1. used place-self-center and justify-center, 1st one works in CSS Grid only (not in flex). 
        It centers a single grid item both vertically and horizontally inside its grid cell.
        2nd one works when the parent is made flex/grid and to it we add justify-center, then the child is aligned horizontally
        (along the main axis in flex, or inline axis in grid).
        2. w-11/12 and max-w-md is added together so that on a mobile screen (375px wide) → width ≈ 343px (11/12 of 375).
        On a big desktop (1200px wide) → width would normally be ≈ 1100px with w-11/12, but thanks to max-w -md, it caps at 448px. */}
        <div className="flex items-center mt-7 gap-2">
         <img className='w-8' src={Todosimg}  />
        <h1 className='text-4xl'>Todos</h1>
        </div>
      <div className="flex items-center bg-gray-200 rounded-full my-4">
        {/* mt adds margin only from top and my from both above and below vertically */}
        {/* border-0 make the border to remove or make its width as 0. Outline-none is not same as border, 
        doesnt take any width but when the element is hovered over no outline comes */}
        {/* if flex-1 was not added then there is some space between the button and right side */}
        <input ref={inputRef} className="bg-transparent border-0 outline-none placeholder: text-slate-600 pl-6 pr-2 h-14 flex-1" type="text" placeholder="Add Item"></input>
        <button className="border-none bg-orange-400 cursor-pointer h-14 rounded-full text-white text-l w-32" onClick={add}>Add</button>
      </div>  
      <div>
        {newtodo.map((item, index)=>{
            return <TodoItemList key={index} text={item.text} isComplete={item.IsComplete} isDeleted={deletetodo} id={item.id}  IsCompletedorNot={IsCompletedorNot}/>  })}
        
      </div>
     </div> 
  )
}

export default Todos
