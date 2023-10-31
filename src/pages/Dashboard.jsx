import {useAnnouncements} from "../features/announcements/useAnnouncements";
import Spinner from "../utils/Spinner";
import dateFormat from "../ui/dateFormatter";
import {useUser} from "../features/user_information/useUser";
import {useCourses} from "../features/courses/useAdminCourses";

function Dashboard() {
  const {announcements, isLoading} = useAnnouncements();
  const {user, isLoading: isUserLoading, fullName, type} = useUser();
  const {courses, isLoading: isCourseLoading} = useCourses();

  if (isLoading || isCourseLoading || isUserLoading) return <Spinner />;

  const courseMatch = courses.filter(
    (course) => course.instructor === fullName
  );

  const coursesTaught = announcements.filter((announcement) =>
    courseMatch.some((match) => match.course === announcement.course)
  );
  let courseSelection;
  if (type === "student") {
    const courseStudentsTaken = announcements.filter((announcement) =>
      user.user_metadata.courses.some(
        (courseObj) => courseObj === announcement.course
      )
    );
    const courseStudents = courseStudentsTaken.slice(0, 2);
    courseSelection = courseStudents;
  } else if (type === "instructor") {
    const courseTaughts = coursesTaught.slice(0, 2);
    courseSelection = courseTaughts;
  }

  if (type !== "student" && type !== "instructor") {
    courseSelection = [];
  }

  return (
    <div className='py-[20px]'>
      <h1 className='text-center font-bold text-2xl mb-7'>
        Recent Announcements
      </h1>
      <div>
        {courseSelection.map((announcement) => (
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
