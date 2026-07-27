
import './App.css'
import { useEffect, useState } from 'react';
import { ChatInput } from './ChatInput';
import { ChatMessages } from './ChatMessages';
import { Chatbot } from 'supersimpledev';



function App() {

  useEffect(()=>{
     Chatbot.addResponses({
        'goodbye' : 'Always there for you ,Good bye !  ',

      }
     )
  },[]);

  


  const [chatMessages, setChatMessages]= useState(

    JSON.parse(localStorage.getItem('message'))
    || 
    [
        // {
        //     message:'hello',
        //     sender:'user',
        //     id : '1'
        // },
        // {
        //     message:'hi',
        //     sender:'robot',
        //     id : '2'

        // },
        // {
        //     message:'how are you ?',
        //     sender:'user',
        //     id : '3'

        // },
        // {
        //     message:'I am fine ! You ?',
        //     sender:'robot',
        //     id : '4'

        // }
    ]

     
  );

 useEffect(()=>{
      localStorage.setItem('message',JSON.stringify(chatMessages));
    },[chatMessages]) ;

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
