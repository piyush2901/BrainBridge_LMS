import {useAssignments} from "../features/Assignments/useAssignments";
import dateFormat from "../ui/dateFormatter";
import Spinner from "../utils/Spinner";

function Assignments() {
  const {assignments, isLoading} = useAssignments();

  if (isLoading) return <Spinner />;
  console.log(assignments);
  return (
    <div>
      <h1 className='text-center font-bold text-2xl mb-7'>Assignments</h1>
      {assignments.map((assignment) => (
        <div
          key={assignment.id}
          className='flex flex-col gap-3 mb-7 shadow-md p-[20px]'>
          <h2 className='font-bold text-xl'>{assignment.title}</h2>
          <h3 className='text-sl font-semibold'>{assignment.course}</h3>
          <p className='w-3/5'>{assignment.description}</p>
          <p>Due Date : {assignment.dueDate}</p>
          <div className='flex items-center gap-[800px]'>
            <p>
              Posted on: <br />
              {dateFormat(assignment.created_at)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Assignments;
