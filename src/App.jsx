
import './App.css'
import { useState } from 'react';
import { ChatInput } from './ChatInput';
import { ChatMessages } from './ChatMessages';



function App() {


  const [chatMessages, setChatMessages]= useState([
        {
            message:'hello',
            sender:'user',
            id : '1'
        },
        {
            message:'hi',
            sender:'robot',
            id : '2'

        },
        {
            message:'how are you ?',
            sender:'user',
            id : '3'

        },
        {
            message:'I am fine ! You ?',
            sender:'robot',
            id : '4'

        }
    ])
  

  return (
    <>
      <ChatMessages 

        chatMessages={chatMessages}

      />

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      
      />
    </>
  )
}

export default App
