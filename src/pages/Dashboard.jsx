import {useAnnouncements} from "../features/announcements/useAnnouncements";
import Spinner from "../utils/Spinner";
import dateFormat from "../ui/dateFormatter";

function Dashboard() {
  const {announcements, isLoading} = useAnnouncements();

  if (isLoading) return <Spinner />;

  return (
    <div className='py-[20px]'>
      <h1 className='text-center font-bold text-2xl mb-7'>Announcements</h1>
      <div>
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            className='flex flex-col gap-3 mb-7 shadow-md p-[20px]'>
            <h2 className='font-bold text-xl'>{announcement.title}</h2>
            <h3 className='text-sl font-semibold'>{announcement.course}</h3>
            <p className='w-3/5'>{announcement.description}</p>
            <p>
              Posted on: <br />
              {dateFormat(announcement.created_at)}
            </p>
          </div>
        ))}
      </div>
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
