import React from 'react'
import { Navbar } from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitedUI'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import NotesCard from '../components/NotesCard'
import NoNotesFound from '../components/NoNotesFound'
function Home() {
  const [isRateLimited,setIsRateLimited]=useState(false)
  const [notes,setNotes]=useState([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{
   const fetchNotes=async()=>{
       try {
     const res=await axios.get("http://localhost:5001/api/notes")
     setNotes(res.data);
    setIsRateLimited(false)
   } catch (error) {
    console.log(error.response);
    
    if(error.response?.status==429){
      setIsRateLimited(true)
    }
    else{
      toast.error("Failed loading notes")
    }
    
   }
   finally{
      setLoading(false)
    }

   }
   fetchNotes()
   


  },[])
  return (
    <>
    <div className='min-h-screen'>
      <Navbar/>
        {isRateLimited && <RateLimitedUI />}
    <div className='max-w-7xl mt-6 p-4 mx-auto '>
    { loading && <div className='text-center text-primary p-4'>Loading Notes ....</div>}
    { notes.length===0 && !isRateLimited && <NoNotesFound/>}
    {notes.length>0 && !isRateLimited && (
       <div className='grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-4'>
        {notes.map((note)=>(
          <NotesCard key={note._id} note={note}  setNotes={setNotes}/>
        ))}

       
        </div>

    )}

    </div>
    

    </div>
      
    </>
  )
}

export default Home