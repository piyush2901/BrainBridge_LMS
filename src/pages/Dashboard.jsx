import {useQuery} from "@tanstack/react-query";
import {getAnnouncements} from "../services/announcements/getAnnouncements";

function Dashboard() {
  const {
    data: announcements,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["announcement"],
    queryFn: getAnnouncements,
  });

  console.log(announcements);
  return (
    <div className='py-[20px]'>
      <h1 className='text-center font-bold text-2xl mb-7'>Announcements</h1>
      {/* <div>
        {announcements.map((course, title, description, created_at) => (
          <div className='flex flex-col gap-3 mb-7 shadow-md p-[20px]'>
            <h2 className='font-bold text-xl'>{title}</h2>
            <h3 className='text-sl font-semibold'>{course}</h3>
            <p className='w-3/5'>{description}</p>
            <p>{created_at}</p>
          </div>
        ))}
      </div> */}
    </div>
  );
}

export default Dashboard;

/*
<div className='py-3 px-6'>
        <button
          onClick={handleSingOut}
          className='border-2 py-2 px-4 border-black'>
          Logout
        </button>
      </div>
*/
