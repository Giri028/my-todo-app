interface MessageProps{
    greetmessage:string;
    greetFunction:() =>void;
}
function Message(props:MessageProps)
{
    const message=props.greetmessage;
    return <h1>Hello {message}</h1>
    
}
 export default Message;