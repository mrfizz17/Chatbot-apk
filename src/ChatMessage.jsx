
export function ChatMessage({message,sender}){
    return(
        <div {sender==='user' ? className="js-user" : className="js-robot"}>
        ({sender === "user" && <img src="./assets/user.png" />})
        {message}
        ({sender==='robot' && <img src='./assets/robot.png' />})
        </div>
    )
}