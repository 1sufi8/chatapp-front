import React from 'react'

const About = () => {
  return (
    <div className='fixed w-full flex items-center justify-around'>
      <div className='py-5 px-10 w-2/3 h-screen mx-auto rounded dark:bg-gray-800 shadow border dark:border-orange-600 overflow-y-auto '>
        <div className='flex items-center justify-center p-5 font-semibold text-4xl'>About Page.</div>
        <div>
          <p className='flex items-start justify-start text-2xl py-3 text-left font-semibold'>  
            🧾About This Chat Application :
          </p>
            <ul className="list-disc list-inside text-white text-pretty">
              <li>
                Welcome to our real-time chat application <strong>&nbsp;CHAT CAFE&nbsp;</strong>- a fast, secure, and user-friendly platform built with modern web technologies. Designed to facilitate instant communication between users, this application allows you to join or create chat rooms and interact with others in real-time, all within a responsive and elegant user interface.
              </li>
            </ul>
          
        </div>

        <div className='p-3'>
          <p className='flex items-start justify-start text-2xl py-3 text-left font-semibold'>  
           💡What It Is :
          </p>
            <ul className="list-disc list-inside text-white text-pretty">
              <li>
                This application is a web-based chat platform developed using React <strong>(with Vite)</strong> for the frontend and Spring Boot for the backend. It is designed to demonstrate how real-time messaging can be implemented efficiently using modern JavaScript frameworks and REST APIs. The system enables users to enter a chat room by providing a room ID and a username. Once inside, users can exchange messages instantly, simulating real-time group conversations similar to common messaging apps.
              </li>
              <li>
                The frontend is styled using Tailwind CSS, ensuring a clean, modern, and responsive UI across devices. The backend handles room creation, user management, and message routing through structured APIs
              </li>
            </ul>
          
        </div>

        <div className='p-3'>
          <p className='flex items-start justify-start text-2xl py-3 text-left font-semibold'>  
            🛠️ How To Use :
          </p>
          <p className='text-pretty'>
            Using this chat application is simple and intuitive:
            </p>
            <ul className="list-decimal list-inside space-y-1 text-white">
              <li>
                <strong>Open the App:</strong> Launch the application in your browser.
              </li>
              <li>
                <strong> Enter Your Details:</strong> Provide your name and a room ID.
              </li>
              <ul className="list-disc list-inside space-y-1 text-white">
               <li>
                 If the room already exists, you can join it.
              </li>
              <li>
                 If not, you can create a new room using the same ID
              </li>
              </ul>
              <li>
               <strong>Start Chatting: </strong> Once inside the chat room, type your message and press enter to send. All users in the room will see your messages in real-time.
              </li>
              <li>
               <strong>Navigation:</strong>  Easily switch rooms by logging out or refreshing and entering new room details.
              </li>
            </ul>
           <p className='p-3 font-bold text-xl'>No sign-up or login is required — making it ideal for quick and informal chats.</p> 
        </div>


        <div className='p-3'>
          <p className='flex items-start justify-start text-2xl py-3 text-left font-semibold'>  
            👥 Who Should Use It ?
          </p>
          <p className='text-pretty'>
            This application is great for:
          </p>  
            <ul className="list-disc list-inside text-white text-pretty">
              <li>
                <strong>Students & Developers:</strong> A learning tool to understand real-time communication using React and backend APIs.interface.
              </li>
              <li>
                <strong>Small Teams:</strong> For quick discussions or brainstorming sessions without needing a full-blown chat service.
              </li>
              <li>
                <strong>Instructors & Demonstrators:</strong> To show real-time data flow, web sockets, or user interaction patterns in web development classes.
              </li>
              <li>
                <strong>Hackathons & Demos:</strong> Perfect for showcasing a working product built in a short time.
              </li>
            </ul>
            <p className='p-3 font-bold text-xl'>
              Although this app is simple by design, its modular structure makes it a great starting point for more advanced systems like encrypted chats, file sharing, or user authentication.
              </p> 
        </div>


        <div className='p-3'>
          <p className='flex items-start justify-start text-2xl py-3 text-left font-semibold'>  
            🚀 Technologies Used :
          </p>
            <ul className="list-disc list-inside text-white text-pretty">
              <li>
                <strong>Frontend:</strong>React + Vite, Tailwind CSS, React Router
              </li>
              <li>
                <strong>Backend:</strong>Spring Boot, REST APIs
              </li>
              <li>
                <strong>Database:</strong>MongoDb
              </li>
              <li>
                <strong>Other Tools:</strong>Axios, React Hot Toast (for notifications)
              </li>
            </ul>
        </div>


        <div className='p-3'>
          <p className='flex items-start justify-start text-2xl py-3 text-left font-semibold'>  
            📌 Key Features :
          </p>
            <ul className="list-disc list-inside text-white text-pretty">
              <li>
                Real-time messaging
              </li>
              <li>
                Room-based communication
              </li>
              <li>
                User-friendly UI
              </li>
              <li>
                Responsive design
              </li>
              <li>
               Instant feedback via toast messages
              </li>
            </ul>
        </div>

          <p className='p-3 font-bold text-xl'>
            This chat application is a demonstration of how powerful, fast, and user-centric modern web development can be. Whether you're a curious student, a developer exploring real-time apps, or a team looking for a lightweight chat tool — this app offers a seamless experience out of the box.

          </p>

        <div className='flex items-end justify-end p-4'>
          <p className='text-xl'>
            Created by :&nbsp;<strong>Sufiyan Shaikh Shujauddin.</strong>
          </p>
        </div>

        <div className='flex items-center justify-center font-extrabold text-3xl'>
          -x-x-x-x-x-
        </div>

      </div>     
    </div>  
  )
}

export default About