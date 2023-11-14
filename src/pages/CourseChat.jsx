
import {HiOutlinePaperAirplane} from 'react-icons/hi2'
import Spinner from '../utils/Spinner';
import User from '../assets/User.png';
import { useMessages } from '../features/chat/useMessages';
import dateFormat from "../ui/dateFormatter";
import {createMessage} from '../services/chat/createMessage';
// import {useMutation, useQueryClient} from "@tanstack/react-query";
// import {toast} from "react-hot-toast";
import {useUser} from "../features/user_information/useUser";
import {useForm} from "react-hook-form";
// import {useState} from "react";
// import {useParams} from "react-router-dom";



function CourseChat() {

    const {messages, isLoading} = useMessages();
    const {register, reset, handleSubmit} = useForm();
    const {fullName, type, user, isLoading: isUserLoading} = useUser();
    
    const form = document.querySelector('form')

    async function handleMessages() {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const message = {
          username : formData.get('username'),
          content : formData.get('content'),
        };
        console.log(message);

        createMessage(message);
        reset();

      });
    }

    // const queryClient = useQueryClient();
    // const {mutate} = useMutation({
    //   mutationFn: createMessages,
    //   onSuccess: () => {
    //   toast.success("Message posted successfully");
    //   reset();
    //   },
    //   onError: (err) => {
    //     toast.error("Error sending message");
    //   },
    //   });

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
    <div class="relative main-area md:container p-6 mt-4 bg-slate-100 p-4 h-screen">
    <div  class = "relative box-border overflow-auto overscroll-auto h-full w-full">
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
        {/*{setTimeout(() => {
          element.scrollIntoView({'behavior':'smooth'});
        },300)} */}
    </ul> 

    {/*<div class="cursor-pointer sticky"><HiChevronDoubleDown style={{marginLeft: '3px'}}/></div>*/}
    </div>
    
    <form autoComplete='off' class='form'>
    <div class="grid grid-cols-4 gap-2 flex-row">
    <input type='text' name='username' style={{padding: '5', alignItems:'center', justifyContent:'center', display:'flex', flexDirection:'row'}} defaultValue={fullName} readOnly/>
    <input  type="text" required name="content" {...register("content", {required: "This field is required"})}  id="content" class="col-span-2 py-2 mt-2 mb-1 rounded-md shadow-sm ring-inset focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 px-5 max-w-xl" placeholder="Enter a message"></input>
    <button type='submit' aria-label='Send' onSubmit={handleMessages()}  class="flex text-sm mt-2 mb-1 font-semibold leading-6 text-gray-900 hover:bg-blue-400 active:bg-blue-400 rounded-md items-center w-10 h-10"><HiOutlinePaperAirplane style={{justifyContent:'center', alignItems:'center', flex:1, width:'18px', height: '18px'}}/></button>            
    </div>
    </form>

      
    </div>
      </>

  );
}


export default CourseChat;

