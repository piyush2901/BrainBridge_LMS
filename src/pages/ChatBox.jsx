import User from "../assets/User.png";
import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import {useUser} from "../features/user_information/useUser";
import dateFormat from "../ui/dateFormatter";
import {usePeerconnect} from "../features/chat/peerconnect";
import Spinner from "../utils/Spinner";
import { createpeermessage } from '../services/chat/createpeermessages';
import { useForm } from 'react-hook-form';
function ChatBox() {
  
  const { register, reset, handleSubmit, formState } = useForm();
  const { fullName, type, user, isLoading: isUserLoading } = useUser();
   const { messages, isLoading } = usePeerconnect();
  const handleMessages = async (data) => {
    const message = {
      username: data.username,
      content: data.content,
    
    };
    console.log(message);

    await createpeermessage(message); // Wait for the message to be created
    reset();
  };
    if (isLoading) return <Spinner />;

  console.log(messages);

  return (
    <div>
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "25px",
        }}>
        chat
      </div>
      <div class='mt-6 flex items-center justify-end gap-x-6'>
        <button
          type='submit'
          class='rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'>
          New
        </button>
      </div>
      <div class='relative main-area md:container p-6 mt-4 bg-slate-100 p-4 h-screen'>
        <div class='relative box-border overflow-auto overscroll-auto h-full w-full'>
          <ul id='msg'>
            {messages.map((message) => (
              <li className='card' key={message.userid}>
                <div class='card-body grid grid-rows-1 grid-flow-col gap-4'>
                  <div class='avatar-container row-span-1'>
                    <img
                      src={User}
                      style={{
                        width: "25px",
                        height: "25px",
                      }}
                      alt='avatar'></img>
                    <p>{message.username}</p>
                  </div>
                  <div class='col-span-2'>
                    <p>{message.content}</p>
                  </div>
                </div>
                <div class='col-span-2'>
                  <p style={{fontSize: "10px", textAlign: "right"}}>
                    {dateFormat(message.created_at)}
                  </p>
                </div>
              </li>
            ))}
            
          </ul>
        </div>
        <form autoComplete="off" className="form" onSubmit={handleSubmit(handleMessages)}>
          <div className="grid grid-cols-4 gap-2 flex-row">
            <input
              type="text"
              name="username"
              style={{
                padding: '5',
                alignItems: 'center',
                justifyContent: 'center',
                display: 'flex',
                flexDirection: 'row',
              }}
              defaultValue={fullName}
              readOnly
              {...register('username')}
            />
            <input
              type="text"
              required
              name="content"
              {...register('content', { required: 'This field is required' })}
              id="content"
              className="col-span-2 py-2 mt-2 mb-1 rounded-md shadow-sm ring-inset focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 px-5 max-w-xl"
              placeholder="Enter a message"
            ></input>
            <button
              type="submit"
              aria-label="Send"
              className="flex text-sm mt-2 mb-1 font-semibold leading-6 text-gray-900 hover:bg-blue-400 active:bg-blue-400 rounded-md items-center w-10 h-10"
              disabled={formState.isSubmitting}
            >
              <HiOutlinePaperAirplane
                style={{ justifyContent: 'center', alignItems: 'center', flex: 1, width: '18px', height: '18px' }}
              />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChatBox;
