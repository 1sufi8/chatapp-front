import React, { useEffect, useRef, useState } from 'react'
import sendic from '../assets/right-arrow.png'
import attic from '../assets/attach-file.png'
import useChatContext from '../context/ChatContext'
import { useNavigate } from 'react-router'
import SockJS from 'sockjs-client'
import { Stomp } from '@stomp/stompjs'
import toast from 'react-hot-toast'
import {baseURL} from '../config/AxiosHelper'
import { getMessage } from '../services/RoomService'
import { timeAgo } from '../config/helper'
import { Input } from 'postcss'


const ChatPage = () => {

  const {roomId,currentUser,connected,setConnected,setRoomId,setcurrentUser} =useChatContext();
 // console.log(roomId);
  //console.log(currentUser);
  //console.log(connected);

  const navigate= useNavigate()
  useEffect(()=>{
        if (!connected) {
          navigate('/');
        }
  },[connected,roomId,currentUser])

const [messages,setMessages]= useState([

]);  
const [input,setInput] =useState("");
const inputref = useRef(null);
const chatBoxRef =useRef(null);
const [stompClient,setStompClient] = useState(null);
const [selectedImage,setSelectedImage] =useState(null);

//page init:
//message ko load karne hoge

useEffect(()=>{
  async function loadMessages() {
    try {
    
        const messages = await getMessage(roomId);
       // console.log(messages);
        setMessages(messages)

    } 
    catch (error) {
    
  }
  }
    if (connected) {
      loadMessages();
    }
},[])

//scroll down
useEffect(()=>{

  if(chatBoxRef.current){

    chatBoxRef.current.scroll({
      top:chatBoxRef.current.scrollHeight,
      behavior:"smooth"
    })

  }

},[messages]);

//stompclient ko init karna hoga
  //subscribe

useEffect(()=>{
  const connectWebSocket = () => {

    //sockjs
    const sock = new SockJS(`${baseURL}/chat`);
    const client=Stomp.over(sock);

    client.connect({},()=>{

      setStompClient(client);
      toast.success("connected");
      client.subscribe(`/topic/room/${roomId}`,(message)=>{
        console.log(message);
        const newMessage = JSON.parse(message.body);
        setMessages((prev) => [...prev,newMessage]);
      })

    });

  };
    if (connected) {
      connectWebSocket();
    }
  //stomp client 
},[roomId])



//send message handle  
const sendMessage = async () => {
  if (!input.trim()) { 
    toast.error("Input is empty! Type something before sending."); 
    return; 
  }

  if(stompClient && connected && input.trim){
    console.log(input);

    const message={
      sender:currentUser,
      content:input,
      roomId:roomId

    }
    stompClient.send(`/app/sendMessage/${roomId}`,{},JSON.stringify(message)
    );
    setInput("");
  }
};

  function handleLogout(){
    stompClient.disconnect()
    setConnected(false)
    setRoomId("")
    setcurrentUser("")
    navigate('/')
  };

  return (
    <div className=''>
{/* This is header part */}
      <header className='flex fixed w-full dark:bg-slate-900 shadow justify-around py-3 items-center '>
{/* RoomId */}
        <div>
          <h1 className='text-xl font-semibold '>Room:<span>{roomId}</span> </h1>
        </div>

{/* userName container */}

        <div>
          <h1 className='text-xl font-semibold '>User:<span>{currentUser}</span></h1>
        </div>

{/* leave */}

        <div>
          <button onClick={handleLogout} className='dark:bg-red-600 dark:hover:bg-red-800 rounded-full px-3 py-2'>Leave Room</button>
        </div>
      </header>

{/* content */}
      <main ref={chatBoxRef} 
      className='py-16 px-10 h-screen dark:bg-slate-600 overflow-auto w-2/3 mx-auto'>
        {
          messages.map((message,index)=>(
         <div key={index} className={`flex ${message.sender===currentUser?'justify-end':'justify-start'}`}>
             <div className={`my-2 rounded ${message.sender===currentUser ?'bg-lime-600':'bg-blue-500'}  p-2 max-w-xs`}>
                <div className='flex flex-row gap-3 '>
                  <img src='https://avatar.iran.liara.run/public/42' alt='Image icon' className='h-10 w-10'/>
                   <div className='flex flex-col gap-1 '>
                    <p className='text-sm font-bold'>{message.sender}</p>
                    <p>{message.content}</p>
                    <p className='text-xs text-gray-700'>{timeAgo(message.timeStamp)}</p>
                   </div>
                </div>
            </div>
         </div>
          ))
        }
      </main>

{/* this is input part */}

      <div className='fixed bottom-0 w-full h-14'>
        <div className='h-full w-2/3 mx-auto dark:bg-slate-900 flex items-center justify-between gap-2 pr-4 pl-4 pt-1 pb-1'>
           <input 
           value={input}
           onChange={(e)=>{setInput(e.target.value)}}
           onKeyDown={(e)=>{
              if (e.key === "Enter") {
                if (!input.trim()) {
                     toast.error("Input is empty! Type something before sending.");
                      return;
                  }
                sendMessage();
              }
           }}
           type='text' placeholder='Type your Message Here...' className='dark:bg-gray-800 dark:border-gray-500 border w-10/12 focus:outline-none focus:ring-0 px-3 py-2 rounded-2xl h-full'/>
{/*
          <button className="flex items-center justify-center p-2 dark:bg-violet-500 dark:hover:bg-violet-700 rounded-full gap-3 focus:outline-none focus:ring-0">
            <img src={attic} alt="Click Icon" className="w-8 h-8 items-center justify-center" />
           
           </button>
*/}          
           <button 
           onClick={sendMessage}
           className=" flex items-center justify-center p-2 dark:bg-lime-500 dark:hover:bg-lime-700 rounded-full gap focus:outline-none focus:ring-0">
            <img src={sendic} alt="Click Icon" className="w-8 h-8" />
           </button>

        </div>
      </div>

    </div>
  )
}

export default ChatPage