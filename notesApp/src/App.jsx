import { useState } from 'react'
import './App.css'

function App() {

  const [title,setTitle]=useState('');
  const [details,setDetails]=useState('')
  const [task, setTask] = useState([])
 
  const submitHandler=(e)=>{
    e.preventDefault();
    console.log(title);
    console.log(details);
    setTask(prev=>[...prev,{title,details}]);
    console.log(task);
    
    
    setTitle('');
    setDetails('')
  }

  const deleteTask=(id)=>{
    const copyTask=[...task]
    copyTask.splice(id,1);
    
    setTask(copyTask)
    console.log(copyTask);
    
  }
  return (
    <>
     <div className="h-screen bg-black lg:flex gap-8 text-white p-6 ">
      {/* <div className='flex justify-evenly w-1/2 items-center'> */}
        <form action="" onSubmit={submitHandler} className="flex flex-col lg:w-1/2 gap-4 lg:items-center">
        <h2 className='text-4xl font-bold'>Add notes</h2>
          <input type="text" className="px-5 py-2 border-2 rounded w-full  outline-none" value={title} onChange={e=>setTitle(e.target.value)} placeholder='Enter notes title' />
          <textarea type="text" className="px-5 py-2 border-2  rounded w-full h-24 outline-none" 
          value={details} onChange={e=>setDetails(e.target.value)} placeholder='Enter details'/>
          <button className='bg-white text-black px-5 py-2 rounded w-1/2'>Add notes</button>
        </form>
        {/* <img src="notes.png" alt="" className="invert h-60 rotate-y-180 " /> */}
      {/* </div> */}
      <div className=" lg:w-1/2 lg:border-l-2 lg:pl-8">
      <h2 className='text-4xl font-bold'>Your notes</h2>

        <div className="flex flex-wrap gap-5 mt-4 h-[90%] overflow-auto">
          {task.map((item,id)=>{
              return (<div key={id} className="h-52 w-40 rounded-xl bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black p-4 flex flex-col justify-between">
                <div className="">
                  <h3 className='font-bold text-2xl'>{item.title}</h3>
                  <p>{item.details}</p>
                </div>
                <button className='bg-red-500 rounded-2xl px-4 cursor-pointer hover:bg-gray-400 active:bg-white' onClick={()=>{
                  deleteTask(id)
                }}>Delete</button>
              </div>)
          })}

        </div>
      </div>
     </div>
    </>
  )
}

export default App
