import User from "../assets/User.png";
import {useUser} from "../features/user_information/useUser";
import dateFormat from "../ui/dateFormatter";
import {useMessages} from "../features/chat/useMessages";
import Spinner from "../utils/Spinner";

function ChatBox() {
  const {messages, isLoading} = useMessages();

  if (isLoading) return <Spinner />;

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
        Course Chat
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
            {/*{setTimeout(() => {
          element.scrollIntoView({'behavior':'smooth'});
        },300)} */}
          </ul>

          {/*<div class="cursor-pointer sticky"><HiChevronDoubleDown style={{marginLeft: '3px'}}/></div>*/}
        </div>
      </div>
    </div>
  );
}

export default ChatBox;
