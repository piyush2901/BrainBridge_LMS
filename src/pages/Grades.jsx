import {useAssignmentSubmission} from "../features/Assignments/useAssignmentSubmission";
import {useUser} from "../features/user_information/useUser";
import Spinner from "../utils/Spinner";

function Grades() {
  const {assignmentSubmissions, isLoading} = useAssignmentSubmission();
  const {fullName} = useUser();

  if (isLoading) return <Spinner />;

  const studentmatch = assignmentSubmissions.filter((a) => a.name === fullName);

  return (
    <div className='px-5 py-[100px] shadow-sm'>
      {studentmatch.map((student) => (
        <div className='shadow-sm py-2 px-4 mb-4'>
          <h1 className='text-xl font-bold mb-4'>{student.courseAssignment}</h1>
          <p className='text-l font-semibold mb-2'>{student.course}</p>
          <p className='text-l font-semibold'>
            Grade : <span className='font-bold'>{student.grade}</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export default Grades;
