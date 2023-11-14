import {Link} from "react-router-dom";
import {useCourses} from "../features/courses/useAdminCourses";
import Spinner from "../utils/Spinner";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {toast} from "react-hot-toast";
import {createAdminCourses} from "../services/courses/createCourses";
import {useUser} from "../features/user_information/useUser";

function Courses() {
  const {courses: allCourses, isLoading} = useCourses();
  const [showForm, setShowForm] = useState(false);
  const [searchCourse, setSearchCourse] = useState("");
  const [courseSort, setCourseSort] = useState("OlNe");
  const {register, reset, handleSubmit} = useForm();
  const {fullName, type, user, isLoading: isUserLoading} = useUser();

  const queryClient = useQueryClient();
  const {mutate} = useMutation({
    mutationFn: createAdminCourses,
    onSuccess: () => {
      toast.success("Course was successfully created");
      queryClient.invalidateQueries({queryKey: ["admincourses"]});
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  function handleCourses(data) {
    mutate(data);
  }

  if (isLoading || isUserLoading) return <Spinner />;

  let courseToBeDisplayed;

  if (type === "student") {
    const courseStudentsTaken = allCourses.filter((announcement) =>
      user.user_metadata.courses.some(
        (courseObj) => courseObj === announcement.course
      )
    );
    courseToBeDisplayed = courseStudentsTaken;
  } else if (type === "instructor") {
    const courses = allCourses.filter(
      (course) => course.instructor === fullName
    );
    courseToBeDisplayed = courses;
  }

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchCourse(value);
  };

  let ascendingCourses = [...courseToBeDisplayed].sort(
    (a, b) => new Date(a.created_at) - new Date(b.created_at)
  );
  let descendingCourses = [...courseToBeDisplayed].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  const handleSelectChange = (event) => {
    setCourseSort(event.target.value);
  };

  if (courseSort === "OlNe") {
    courseToBeDisplayed = descendingCourses;
  }

  if (courseSort === "NeOl") {
    courseToBeDisplayed = ascendingCourses;
  }

  if (searchCourse !== "") {
    const matchedCourses = courseToBeDisplayed.filter((courseObj) =>
      courseObj.course.toLowerCase().includes(searchCourse.toLowerCase())
    );
    courseToBeDisplayed = matchedCourses;
  }

  console.log(courseSort);
  console.log(allCourses);

  return (
    <div>
      <div>
        <h1 className='text-center text-2xl font-bold mb-5'>My Courses</h1>
        <div className=' flex gap-[200px] '>
          <div>
            <label className='mr-6'>Search Courses:</label>
            <input
              type='text'
              className='w-[500px] border-2 mb-6 border-black rounded-md px-4 py-2'
              placeholder='search course'
              value={searchCourse}
              onChange={handleSearchChange}
            />
          </div>
          <select
            className='border-2 border-black justify-self-start items-self-start px-4 py-2 rounded-lg'
            value={courseSort}
            onChange={handleSelectChange}>
            <option value='OlNe'>Oldest to Newest</option>
            <option value='NeOl'>Newest to Oldest</option>
          </select>
        </div>
        <div>
          {courseToBeDisplayed.map((course) => (
            <div
              key={course.id}
              className='flex flex-col gap-3 mb-7 shadow-md p-[20px]'>
              <h2 className='font-bold text-xl'>{course.course}</h2>
              <h3 className='text-sl font-semibold'>
                {course.description.slice(0, 100)}
              </h3>
              <p className='w-3/5'>{course.instructor}</p>
              <p className='w-3/5'>{course.term}</p>
              <Link className='text-blue-400' to={`${course.id}`}>
                View Full Course details &#8594;
              </Link>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(handleCourses)}>
          <h1 className='text-center text-lg mb-4 font-bold'>New Course</h1>
          <div className='flex flex-col gap-4 mb-4 items-center justify-center'>
            <div className='flex gap-10'>
              <label className='justify-self-end'>course :</label>
              <input
                className='border-2 border-black py-2 px-4 w-[400px] rounded-md'
                type='text'
                {...register("course", {required: "This field is required"})}
                placeholder='Enter the title'
              />
            </div>
            <div className='flex gap-10 '>
              <label className='ml-[-40px]'>Description :</label>
              <textarea
                className='border-2 border-black py-2 px-4 w-[400px] h-[100px] rounded-md'
                type='textbox'
                {...register("description", {
                  required: "This field is required",
                })}
                placeholder='Enter the description'
              />
            </div>
            <div className='flex gap-8 '>
              <label className='pr-[40px]'>Term :</label>
              <input
                className='border-2 border-black py-2 px-4 w-[400px] ml-[-30px] rounded-md'
                type='text'
                {...register("term", {
                  required: "This field is reuqired",
                })}
                placeholder='Enter the term'
              />
            </div>
            <div>
              <input
                type='hidden'
                value={fullName}
                {...register("instructor", {
                  required: "This field is required",
                })}
              />
            </div>
            <div className='flex gap-6 justify-end w-[450px] mt-3 text-white'>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  reset();
                }}
                className=' py-2 px-4 bg-red-500 rounded-lg'>
                Cancel
              </button>
              <button className=' py-2 px-4 bg-blue-500 rounded-lg'>
                Create Course
              </button>
            </div>
          </div>
        </form>
      )}
      {type === "instructor" && (
        <div className='text-center mt-8'>
          <button
            className={
              showForm
                ? "py-3 px-10 bg-red-500 w-[500px] rounded-lg text-white"
                : "py-3 px-10 bg-blue-600 w-[500px] rounded-lg text-white "
            }
            onClick={() => setShowForm((s) => !s)}>
            {showForm ? "Cancel" : "Create a new Course"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Courses;
