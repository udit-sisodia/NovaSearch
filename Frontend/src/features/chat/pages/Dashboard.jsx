import React , {useEffect} from 'react'
import { useSelector } from 'react-redux'
import { useChat } from '../hooks/useChat'

const Dashboard = () => {
    const {user}=useSelector((state) => state.auth)
    const chat=useChat()

    useEffect(() => {
      chat.initializeSocketConnection()
    }, [])
    
  return (
    <div>
      <h1>hello dashboard</h1>
    </div>
  )
}

export default Dashboard
