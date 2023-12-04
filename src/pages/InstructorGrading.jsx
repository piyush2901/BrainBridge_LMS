import {useAssignmentSubmission} from "../features/Assignments/useAssignmentSubmission";
import Spinner from "../utils/Spinner";
import Grading from "./Grading";

function InstructorGrading() {
  const {assignmentSubmissions, isLoading} = useAssignmentSubmission();

  if (isLoading) return <Spinner />;

  return (
    <div className='shadow-sm px-5 py-[100px]'>
      <Grading assignmentSubmissions={assignmentSubmissions} />
    </div>
  );
}

export default InstructorGrading;
