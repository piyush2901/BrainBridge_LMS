import {useState} from "react";
import {useForm} from "react-hook-form";
import dateFormat from "../ui/dateFormatter";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import moment from "moment";

import {useAssignments} from "../features/Assignments/useAssignments";
import Spinner from "../utils/Spinner";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {toast} from "react-hot-toast";
import {createAssignments} from "../services/assignments/createAssignments";
import {deleteAssignments} from "../features/Assignments/useDeleteAssignments";
import {useCourses} from "../features/courses/useAdminCourses";
import {useParams} from "react-router-dom";

function InstructorAssignment() {
  const {courses, isLoading: isCourseLoading} = useCourses();
  const {assignments, isLoading} = useAssignments();
  const [showForm, setShowForm] = useState(false);
  const [day, setDay] = useState();
  const {register, reset, handleSubmit} = useForm();
  const {id} = useParams();

  const queryClient = useQueryClient();
  const {mutate} = useMutation({
    mutationFn: createAssignments,
    onSuccess: () => {
      toast.success("Announcement was successfully created");
      queryClient.invalidateQueries({queryKey: ["assignment"]});
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const {mutate: deleteAssgn} = useMutation({
    mutationFn: deleteAssignments,
    onSuccess: () => {
      toast.success("Announcement was successfully deleted");
      queryClient.invalidateQueries({queryKey: ["assignment"]});
    },
    onError: (err) => {
      toast.error("There was an error deleting the announcement");
    },
  });

  function handleAssignment(data) {
    mutate(data);
  }

  if (isLoading || isCourseLoading) return <Spinner />;

  const selectedAssignment = courses.filter(
    (assignment) => assignment.id === Number(id)
  );

  const assignmentMatch = assignments.filter(
    (assignment) => assignment.course === selectedAssignment[0].course
  );

  console.log(assignmentMatch);

  return (
    <div>
      <h1 className='text-xl font-bold text-center'>Create Assignment</h1>
      {assignmentMatch.map((assignment) => (
        <div
          key={assignment.id}
          className='shadow-md px-[20px] pt-[20px] pb-[5px] mb-4'>
          <h1 className='text-lg font-bold' font-bold>
            {assignment.title}
          </h1>
          <h2 className='text-md font-semibold mb-3'>{assignment.course}</h2>
          <h2>Due Date : {assignment.dueDate}</h2>
          <div className='flex gap-[650px]'>
            <p>
              created on:
              <br />
              {dateFormat(assignment.created_at)}
            </p>
            <button
              onClick={() => {
                deleteAssgn(assignment.id);
              }}
              className='py-2 px-4 rounded-md bg-red-500'>
              Delete
            </button>
          </div>
        </div>
      ))}
      {showForm && (
        <form onSubmit={handleSubmit(handleAssignment)}>
          <h1 className='text-center text-lg mb-4 font-bold'>New Assignment</h1>
          <div className='flex flex-col gap-4 mb-4 items-center justify-center'>
            <div className='flex gap-10'>
              <label className='justify-self-end'>Title :</label>
              <input
                className='border-2 border-black py-2 px-4 w-[400px] rounded-md'
                type='text'
                {...register("title", {required: "This field is required"})}
                placeholder='Enter the title'
              />
            </div>
            <div className='flex gap-2 '>
              <label className='pr-[40px]'>Course :</label>
              <input
                className='border-2 border-black py-2 px-4 w-[400px] ml-[-30px] rounded-md'
                type='text'
                {...register("course", {required: "This field is reuqired"})}
                placeholder='Enter the course name'
              />
            </div>
            <div className='flex gap-6 '>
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
            <div>
              <div className='ml-5'>
                <Calendar onChange={(e) => setDay(e)} value={day} />
              </div>
              <label>Due Date:</label>
              <input
                className='py-2 px-4 border-2 border-black ml-10 mt-6 rounded-md'
                type='text'
                value={moment(day).format("MMMM Do YYYY")}
                {...register("dueDate", {required: "This field is required"})}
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
                Create assignment
              </button>
            </div>
          </div>
        </form>
      )}
      <div className='text-center mt-8'>
        <button
          className={
            showForm
              ? "py-3 px-10 bg-red-500 w-[500px] rounded-lg text-white"
              : "py-3 px-10 bg-blue-600 w-[500px] rounded-lg text-white "
          }
          onClick={() => setShowForm((s) => !s)}>
          {showForm ? "Cancel" : "Create a new assignment"}
        </button>
      </div>
    </div>
  );
}

export default InstructorAssignment;
