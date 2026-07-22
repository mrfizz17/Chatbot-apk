import { ChatMessage } from "./ChatMessage.jsx"

export function ChatMessages(){
    const chatMessages=[
        {
            message:'hello',
            sender:'user'
        },
        {
            message:'hi',
            sender:'robot'
        },
        {
            message:'how are you ?',
            sender:'user'
        },
        {
            message:'I am fine ! You ?',
            sender:'user'
        }
    ]

    // {chatMessages.forEach((message)=>{
    //     return(
    //         <ChatMessage 
    //             message={message.message}
    //             sender={message.sender}
            
    //         />
    //     )
    // })}

     
    return(

        // <ChatMessage 
        //     {chatMessages.forEach((message)=>{
        //         message=message.message
        //         sender=message.sender
        //     })}
        
        // />
        <>

            {
                chatMessages.forEach((messages)=>{
            
                    <ChatMessage 
                        message={messages.message}
                        sender={messages.sender}
                    
                    />
            
                })
            }
        </>

        
           
    )
   


}