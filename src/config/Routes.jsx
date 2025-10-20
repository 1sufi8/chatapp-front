import React from 'react'
import { Route,Routes } from 'react-router'
import App from '../App'
import ChatPage from'../components/ChatPage'
import About from '../components/about'
import FeedbackForm from '../components/FeedbackForm'
import AdminFeedbackDashboard from '../components/AdminFeedbackDashboard'
import JoinCreateChat from '../components/JoinCreateChat'


const AppRoutes = () => {
  return (
   <Routes>
        <Route path='/' element={<App/>} />
        <Route path='/chat' element={<ChatPage/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/feedback' element={<FeedbackForm/>} /> 
        <Route path="/results" element={<AdminFeedbackDashboard />} />
        <Route path="/join" element={<JoinCreateChat />} />

    </Routes>
  )
}

export default AppRoutes