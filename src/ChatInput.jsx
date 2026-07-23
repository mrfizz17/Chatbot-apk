import  loadingImage from './assets/loading-spinner.gif'
import {chatbot} from 'supersimpledev'
import { useState } from 'react';


export function ChatInput({chatMessages,setChatMessages}){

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