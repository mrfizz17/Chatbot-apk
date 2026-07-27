import userImage from './assets/user.png'
import robotImage from './assets/robot.png'
import dayjs from 'dayjs'
 
export function ChatMessage({message,sender,time}){
  

    return(
        <div className={sender==='user' ? 'js-user': 'js-robot'}>
        {sender ==='robot' && <img src={robotImage} width="50px"/>}
        <div className="js-text-box">
             <p>{message} </p>
             <p className="chat-time">{dayjs(time).format('h:mma')}</p>
         </div>
        {sender === "user" && <img src={userImage} width="50px"/> }
        </div>
    )
}