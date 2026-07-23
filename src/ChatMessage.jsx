import userImage from './assets/user.png'
import robotImage from './assets/robot.png'

export function ChatMessage({message,sender}){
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