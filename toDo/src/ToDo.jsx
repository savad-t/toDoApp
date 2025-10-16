import { useState } from "react"

export default function ToDo(){

    const[task,setTask]=useState("")
    const[tasks,setTasks]=useState([])

    function AddTask(){
        if(task !== ""){
            setTasks([...tasks,task])
            setTask("")
        }
    }
    function DeleteTask(index){
        setTasks(tasks.filter((e,i)=>i !== index))
    }

    return(
        <div>
            <h1>ToDo App</h1>
            <input 
            type="text" 
            value={task}
            onChange={(e)=>setTask(e.target.value)}
            />
            <button onClick={AddTask}>ADD</button>
            <ol>
                {tasks.map((t,index)=>(
                    <li key={index}>
                        {t}
                        <button onClick= {()=>DeleteTask (index)}>Delete</button>
                    </li>
                ))}
            </ol>
        </div>
    )
}