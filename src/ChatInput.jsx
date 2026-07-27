import  loadingImage from './assets/loading-spinner.gif'
import {Chatbot} from 'supersimpledev'
import { useState } from 'react';
import dayjs from 'dayjs';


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
        id : crypto.randomUUID(),
        time: dayjs().valueOf()
      }
      

    ]

    // setChatMessages(newChatMessage) 

    setChatMessages([
      ...newChatMessage,
      {
        message:<img src={loadingImage} className='loading-spinner' />,
        sender:'robot',
        id : crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ]
      
    )

    const response = await Chatbot.getResponseAsync(inputMessage);

    
     
      

    
    
    setChatMessages([
      ...newChatMessage,
      {
        message:response,
        sender:'robot',
        id : crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ]
       
    ) 






  }

  function clearMessage(){
     setChatMessages([]);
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

       <button

          className='js-send-button'
          onClick={()=>[
            clearMessage()
          ]}
        
       >Clear</button>
    
    </div>
   
  )
}