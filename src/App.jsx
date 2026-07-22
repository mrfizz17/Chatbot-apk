
import './App.css'
import userImage from './assets/user.png'
import robotImage from './assets/robot.png'
import  loadingImage from './assets/loading-spinner.gif'
import { useState } from 'react';
import {chatbot} from 'supersimpledev'
import { useRef } from 'react';
import { useEffect } from 'react';

function ChatInput({chatMessages,setChatMessages}){

  const [inputMessage,setInputMesage] = useState('');

  function saveInputMessage(event){
    setInputMesage(event.target.value);
  }

  async function sendMessage(){

    setInputMesage('')

    const newChatMessage =[
      ...chatMessages,
      {
        message:inputMessage,
        sender:'user',
        id : crypto.randomUUID()
      }
      

    ]

    // setChatMessages(newChatMessage) 

    setChatMessages([
      ...newChatMessage,
      {
        message:<img src={loadingImage} className='loading-spinner' />,
        sender:'robot',
        id : crypto.randomUUID()
      }
    ]
      
    )

    const response = await chatbot.getResponseAsync(inputMessage);

    
     
      

    
    
    setChatMessages([
      ...newChatMessage,
      {
        message:response,
        sender:'robot',
        id : crypto.randomUUID()
      }
    ]
       
    ) 






  }


  return(
    <div className='Input-fields'>
       <input 
          placeholder="Send a message to Chatbot" 
          size="30"
          type='text' 
          className='js-input-field'
          onChange={saveInputMessage}
          value={inputMessage}

          onKeyDown={(event)=>{
            if(event.key==='Enter'){
              sendMessage();
            }else if (event.key==='Escape'){
              setInputMesage('');
            }
          }}
       
       />

       <button

          className='js-send-button'
          onClick={()=>[
            sendMessage()
          ]}
        
       >SEND</button>
    
    </div>
   
  )
}

function ChatMessage({message,sender}){
    return(
        <div className={sender==='user' ? 'js-user': 'js-robot'}>
        {sender ==='robot' && <img src={robotImage} width="50px"/>}
        <div className="js-text-box">
             {message} 
         </div>
        {sender === "user" && <img src={userImage} width="50px"/> }
        </div>
    )
}

 function ChatMessages({chatMessages}){
    

      const containerElem = useRef(null);

      useEffect(()=>{
        const element = containerElem.current;

        if(element){
          element.scrollTop = element.scrollHeight;
        }

        
      },[chatMessages])
  

        return (

          <div className='js-all-messages'
            ref={containerElem}
          >
          
             {
                chatMessages.map((messages)=>{
                  return(
                    
                    <ChatMessage 
                        message={messages.message}
                        sender={messages.sender}
                        key={messages.id}
                    />
                    
                    
                  )
                })
            }

          </div>
          
        )

           
        

        
           
    
   


}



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
