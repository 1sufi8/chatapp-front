import React, { useState } from 'react'
import chatIc1 from "../assets/live-chat-2.png"
import chatIc2 from "../assets/live-chat-1.png"
import chatIc3 from "../assets/chat.png"
import toast from 'react-hot-toast'
import { createRoomApi, joinChatApi } from '../services/RoomService'
import useChatContext from '../context/ChatContext'
import { useNavigate } from 'react-router'

const JoinCreateChat = () => {
const [detail,setDetail] = useState({
    roomId:'',
    userName:''
});

const{roomId,userName,connected,setRoomId,setCurrentUser,setConnected} =useChatContext()

const navigate = useNavigate();

function handleFormInputChange(event){
  setDetail({
    ...detail,
    [event.target.name]:event.target.value,
  })
}

function validateForm(){
  if (detail.roomId===''|| detail.userName==='') {
    toast.error("Invalid Input")
    return false;
  }
  return true;
  
}

async  function joinChat(){
    if (validateForm()) {
      
   try {
      const room =await joinChatApi(detail.roomId);
      toast.success("joined.")
      setCurrentUser(detail.userName);
      setRoomId(room.roomId);
      setConnected(true);
      navigate("/chat");
      } catch (error) {
        if (error.status==400) {
          toast.error(error.response.data);
        }
        else{
          toast.error("Error in joining the room")
        }
         console.log(error);
        
      }
    }
  }

async  function createRoom(){
    if (validateForm()) {
      
      console.log(detail);

      try {
        const response = await createRoomApi(detail.roomId);
        console.log(response);
        toast.success("Room Created Successfully");
        //join the room
        setCurrentUser(detail.userName);
        setRoomId(response.roomId);
        setConnected(true);
        navigate("/chat");

      } catch (error) {
        console.log(error);
        if (error.status==400) {
          toast.error("Room Id already exists")
        }
        else{
          console.log("Error in creating room");
        }
      }
    }
  }

  return (
   
    <div className='min-h-screen flex items-center justify-center'>
      <div className='p-10 w-full flex flex-col gap-4 max-w-md rounded dark:bg-gray-900 shadow border dark:border-gray-600'>
<div className='flex items-center justify-center  text-6xl font-sans font-extrabold'>Chat Cafe</div>
      <div className="flex items-center justify-center gap-4 ">
          <img src={chatIc1} alt="Image Icon" className="w-16" />
          <img src={chatIc2} alt="Image  Icon" className="w-16" />
           <img src={chatIc3} alt="Image Icon" className="w-16" />
      </div>


        <h1 className='text-2xl font-semibold text-center justify-center '>Join Room/Create Room</h1>
{/* Name */}
        <div className=''>
            <label htmlFor='name' className='mb-2 block font-medium'>Your Name</label>
            <input 
             onChange={handleFormInputChange}
             value={detail.userName}
             name='userName'
             type="text" 
             placeholder='Enter your name' 
             className='w-full dark:bg-slate-600 rounded-full px-4 py-2 border dark:border-orange-500 focus:outline-none focus:ring-2 focus:ring-blue-500'/>
        </div>
{/* RoomId */}
        <div className=''>
            <label htmlFor='name' className='mb-2 block font-medium'>Room ID / New Room ID</label>
            <input 
             onChange={handleFormInputChange}
             value={detail.roomId}
             name='roomId'
             type="text" 
             placeholder='Enter RoomID' 
             className='w-full dark:bg-slate-600 rounded-full px-4 py-2 border dark:border-orange-500 focus:outline-none focus:ring-2 focus:ring-blue-500'/>
        </div>
{/* button */}
        <div className=' flex justify-center py-3 gap-2'>
          <button onClick={joinChat} className='px-3 py-2 dark:bg-blue-500 dark:hover:bg-blue-800 rounded-s-full dark:border-orange-500 border'>Join Room</button>

          <button onClick={createRoom} className='px-3 py-2 dark:bg-lime-600 dark:hover:bg-lime-800 rounded-e-full  dark:border-orange-500 border'>Create Room</button>
{/*about and feedback link*/}
        </div>
         <div className='p-2 flex items-end justify-end gap-3 '>
          <a href="/about" className="cursor-pointer text-white hover:text-amber-400 hover:drop-shadow-[0_0_6px_rgb(0,212,255)] transition duration-300">About</a>
          <a href="/feedback" className="cursor-pointer text-white hover:text-amber-400 hover:drop-shadow-[0_0_6px_rgb(0,212,255)] transition duration-300">Feedback</a>
        </div>
      </div>
    </div>
  )
}

export default JoinCreateChat