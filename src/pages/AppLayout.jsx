import {Link, Outlet} from "react-router-dom";
import {useSingOut} from "../features/authentication/useSingout";
import {
  HiMiniArrowLeftOnRectangle,
  HiOutlineBookOpen,
  HiOutlineCalendar,
  HiOutlineChatBubbleLeftEllipsis,
  HiOutlineClipboardDocumentList,
  HiOutlineCog8Tooth,
  HiOutlineSquares2X2,
} from "react-icons/hi2";
import {useUser} from "../features/user_information/useUser";

function AppLayout() {
  const {singOut, isLoading: isLoadingSingOut} = useSingOut();
  const {user, isLoading, type, fullName, department} = useUser();

  const userType = type || "admin";

  function handleSingOut() {
    singOut();
  }
  return (
    <div className='grid grid-cols-[350px_1fr] p-[30px] h-full box-border overflow-scroll'>
      <div className='justify-self-center p-[50px] shadow-md'>
        <div className='flex flex-col gap-10 justify-between'>
          <div>
            <div className='ml-[20px] mb-[10px]'>
              <div className='w-[100px] h-[100px] rounded-full bg-slate-300'></div>
            </div>
            <div className='mb-8 ml-[20px]'>
              <p className='mb-[10px]'>{fullName}</p>
              <p>{department}</p>
            </div>
            <div className='flex flex-col gap-4'>
              <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                <Link
                  to='/dashboard'
                  className='py-3 pl-6  flex gap-4 items-center'>
                  <HiOutlineSquares2X2 />
                  Dashboard
                </Link>
              </div>
              {/* {userType === "instructor" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/create_announcement'
                    className='py-3 pl-6  flex gap-4 items-center'>
                    <HiOutlineSquares2X2 />
                    Create Announcement
                  </Link>
                </div>
              )} */}
              {/* {userType !== "instructor" && userType !== "student" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/approve_announcements'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineBookOpen />
                    Approve Announcements
                  </Link>
                </div>
              )} */}
              {userType !== "instructor" && userType !== "student" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/approve_courses'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineBookOpen />
                    Approve Courses
                  </Link>
                </div>
              )}
              {/* {userType !== "instructor" && userType !== "student" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/approve_assignments'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineBookOpen />
                    Approve Assignments
                  </Link>
                </div>
              )} */}
              {(userType === "student" || userType === "instructor") && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/courses'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineBookOpen />
                    My courses
                  </Link>
                </div>
              )}
              {userType === "student" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/schedule'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineCalendar />
                    Schedule
                  </Link>
                </div>
              )}
              {userType === "instructor" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/schedule_instructor'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineCalendar />
                    Schedule
                  </Link>
                </div>
              )}
              {userType === "student" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/assignment'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineClipboardDocumentList />
                    Assignments
                  </Link>
                </div>
              )}
              {/* {userType === "instructor" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/create_assignment'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineClipboardDocumentList />
                    Create Assignments
                  </Link>
                </div>
              )} */}
              {(userType === "student" || userType === "instructor") && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/chatbox'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineChatBubbleLeftEllipsis />
                    Peer Connect
                  </Link>
                </div>
              )}

              {userType === "student" && (
                <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                  <Link
                    to='/settings'
                    className='py-3 pl-6 rounded-md flex gap-4 items-center'>
                    <HiOutlineCog8Tooth />
                    Settings
                  </Link>
                </div>
              )}
              <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
                <button
                  onClick={handleSingOut}
                  className=' py-3 pl-6 flex gap-4 items-center rounded-md'>
                  <HiMiniArrowLeftOnRectangle />
                  Logout
                </button>
              </div>
            </div>
          </div>
          <div>
            <div className='ml-[-20px]'>
              <img src='.././logos/brainbridgelogo.jpg' alt='logo' />
              <p className='text-center text-blue-400'>
                &copy; 2023 Brainbridge. All rights reserved
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className='p-[30px]'>
        <Outlet />
      </div>
    </div>
  );
}

export default AppLayout;
