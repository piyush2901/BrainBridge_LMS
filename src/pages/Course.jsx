import {useParams} from "react-router-dom";
import {useCourses} from "../features/courses/useAdminCourses";

import Spinner from "../utils/Spinner";

function Course() {
  const {id} = useParams();
  console.log(id);

  const {courses: allCourses, isLoading} = useCourses();

  if (isLoading) return <Spinner />;
  console.log(allCourses);
  const coursee = allCourses.filter((course) => course.id === Number(id));
  const course = coursee[0];

  return (
    <div>
      <h1 className='text-center text-2xl font-bold mb-9'>{course.course}</h1>
      <div className='flex flex-col gap-6'>
        <p className='text-md text-semibold leading-9'>{course.description}</p>
        <p className='text-xl font-semibold'>
          Instructor : {course.instructor}
        </p>
        <p className='text-xl font-semibold'>Term: {course.term}</p>
      </div>
    </div>
  );
}

export default Course;
