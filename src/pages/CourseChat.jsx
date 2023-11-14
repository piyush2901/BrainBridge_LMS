
import {HiOutlinePaperAirplane} from 'react-icons/hi2'
import Spinner from '../utils/Spinner';
import User from '../assets/User.png';
import { useMessages } from '../features/chat/useMessages';
import dateFormat from "../ui/dateFormatter";


function CourseChat() {

    const {messages, isLoading} = useMessages();

    if (isLoading) return <Spinner />;
    
    console.log(messages); 

  return (
    <>
    <div style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize:'25px'
        }}
    >
    Course Chat
    </div>
    <div class="h-48 md:container mt-4  p-6 bg-slate-100 box-border p-4 h-screen">
    <div class = "relative box-border p-5 pt-15 overflow-auto overscroll-auto h-full w-full">
    <ul id='msg'>
        {messages.map((message) => (
            <li className ="card" key={message.userid}>
            <div class="card-body grid grid-rows-1 grid-flow-col gap-4">
            <div class="avatar-container row-span-1">
              <img src={User} style={{
                width:'25px',
                height:'25px',
              }} alt='avatar'></img>
              <p>{message.username}</p>
            </div>
            <div class="col-span-2">
              <p>{message.content}</p>
            </div>
          </div>
          <div class = "col-span-2">
            <p style={{fontSize:'10px', textAlign:'right'}}>{dateFormat(message.created_at)}</p>
            </div>
            </li>
        ))}
    </ul>      
    {/*<div class="cursor-pointer sticky"><HiChevronDoubleDown style={{marginLeft: '3px'}}/></div>*/}
            <form autoComplete='off' >
            <div class=" absolute grid grid-cols-2 gap-4 inset-x-0 bottom-0  bg-slate-200 place-items-stretch items-center justify-stretch flex w-full h-500">
                <input  type="text" name="message" id="message" class="flex py-3 mt-1 mb-1 rounded-md shadow-sm ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 px-5 ml-5 max-w-lg" placeholder="Enter a message"></input>
                <button type='submit' aria-label='Send' class="flex text-sm mt-1  mb-1 font-semibold leading-6 py-5 text-gray-900 hover:bg-blue-400 active:bg-blue-400 rounded-md items-center max-w-sm"><HiOutlinePaperAirplane style={{justifyContent:'center', alignItems:'center', flex:1, width:'18px', height: '18px'}}/></button>            
            </div>

            </form>
        </div>
    </div>
      </>

  );
}


export default CourseChat;

