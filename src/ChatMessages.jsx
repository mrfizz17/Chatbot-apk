import { ChatMessage } from './ChatMessage';
import { useRef } from 'react';
import { useEffect } from 'react';


 export function ChatMessages({chatMessages}){
    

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
                        time ={messages.time}
                        key={messages.id}
                    />
                    
                    
                  )
                })
            }

          </div>
          
        )

           
        

        
           
    
   


}

