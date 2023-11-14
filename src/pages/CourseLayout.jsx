
import {
  HiOutlineBookOpen, 
  HiOutlineSquares2X2, 
  HiOutlineChatBubbleLeftEllipsis
} from "react-icons/hi2";
import {Link, Outlet} from "react-router-dom";



function CourseLayout() {
  return (
    <div className='grid grid-cols-[150px_1fr] gap-7 p-[30px] h-full box-border overflow-scroll'>
      <nav className='flex flex-col gap-6 mt-[80px]  '>
        <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
          <Link
            className='flex gap-4 justify-center items-center ml-[-72px] px-3 py-1.5'
            to={"home"}>
            <HiOutlineSquares2X2 />
            Home
          </Link>
        </div>
        <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
          <Link
            className='flex gap-4 justify-center items-center py-1.5 '
            to={"announcements"}>
            <HiOutlineSquares2X2 />
            Announcements
          </Link>
        </div>
        <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
          <Link
            className='flex gap-4 justify-center items-center ml-[-23px] px-3 py-1.5 '
            to={"assignments"}>
            <HiOutlineBookOpen />
            Assignments
          </Link>
        </div>
        <div className='hover:bg-blue-400 active:bg-blue-400 rounded-md'>
          <Link
            className='flex gap-4 justify-center items-center ml-[-23px] py-1.5 '
            to={"chats"}>
            <HiOutlineChatBubbleLeftEllipsis />
            Chat
          </Link>
        </div>

      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default CourseLayout;
