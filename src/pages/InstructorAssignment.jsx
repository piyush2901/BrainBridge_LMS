import {useEffect, useState} from "react";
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
import {useUser} from "../features/user_information/useUser";
import {useModal} from "../contexts/ModalProvider";
import {HiOutlineDocumentArrowDown, HiOutlineXMark} from "react-icons/hi2";
import Filetype from "../ui/Filetype";
import {createAssignmentSubmission} from "../services/assignments/createAssignmentSubmission";

function InstructorAssignment() {
  const {courses, isLoading: isCourseLoading} = useCourses();
  const {assignments, isLoading} = useAssignments();
  const [searchAssignment, setSearchAssignment] = useState("");
  const [showForm, setShowForm] = useState(null);

  const [assignmentSort, setAssignmentSort] = useState("");
  const [day, setDay] = useState();
  const {register, reset, handleSubmit, setValue} = useForm();
  const {id} = useParams();
  const {user, type, isLoading: isUserLoading} = useUser();
  const {docOpen, setdocOpen} = useModal();

  const queryClient = useQueryClient();
  const {mutate} = useMutation({
    mutationFn: createAssignments,
    onSuccess: () => {
      toast.success("Assignment was successfully created");
      queryClient.invalidateQueries({queryKey: ["assignment"]});
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const {mutate: submissionMutate} = useMutation({
    mutationFn: createAssignmentSubmission,
    onSuccess: () => {
      toast.success("Document Successfully uploaded");
      queryClient.invalidateQueries({queryKey: ["assignmentSubmission"]});
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  useEffect(() => {
    if (day) {
      setValue("dueDate", moment(day).format("MMMM Do YYYY"));
    }
  }, [day, setValue]);

  const {mutate: deleteAssgn} = useMutation({
    mutationFn: deleteAssignments,
    onSuccess: () => {
      toast.success("Assignment was successfully deleted");
      queryClient.invalidateQueries({queryKey: ["assignment"]});
    },
    onError: (err) => {
      toast.error("There was an error deleting the assignment");
    },
  });

  function handleAssignment(data) {
    console.log(data.document[0]);
    console.log(data.document[0].name);
    mutate({...data, document: data.document[0]});
  }

  if (isLoading || isCourseLoading || isUserLoading) return <Spinner />;

  const selectedAssignment = courses.filter(
    (assignment) => assignment.id === Number(id)
  );

  let assignmentMatch;
  assignmentMatch = assignments.filter(
    (assignment) => assignment.course === selectedAssignment[0].course
  );

  const handleAssignmentChange = (event) => {
    const value = event.target.value;
    setSearchAssignment(value);
  };

  let ascendingCourses = [...assignmentMatch].sort(
    (a, b) => new Date(a.created_at) - new Date(b.created_at)
  );
  let descendingCourses = [...assignmentMatch].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  const handleAssignmentSort = (event) => {
    setAssignmentSort(event.target.value);
  };

  if (assignmentSort === "OlNe") {
    assignmentMatch = descendingCourses;
  }

  if (assignmentSort === "NeOl") {
    assignmentMatch = ascendingCourses;
  }

  if (searchAssignment !== "") {
    const matchedCourses = assignmentMatch.filter((courseObj) =>
      courseObj.course.toLowerCase().includes(searchAssignment.toLowerCase())
    );
    assignmentMatch = matchedCourses;
  }

  return (
    <div>
      <h1 className='text-xl font-bold text-center mb-6'>
        {type === "student" ? "Assignment" : "Create Assignment"}
      </h1>
      <div className='flex gap-[100px]'>
        <div>
          <label className='mr-6'>Search Assignment:</label>
          <input
            type='text'
            className='w-[500px] border-2 mb-6 border-black rounded-md px-4 py-2'
            placeholder='search course'
            value={searchAssignment}
            onChange={handleAssignmentChange}
          />
        </div>
        <select
          className='border-2 border-black justify-self-start items-self-start px-4 py-2 rounded-lg'
          value={assignmentSort}
          onChange={handleAssignmentSort}>
          <option value='OlNe'>Oldest to Newest</option>
          <option value='NeOl'>Newest to Oldest</option>
        </select>
      </div>
      {assignmentMatch.map((assignment) => (
        <div
          key={assignment.id}
          className='shadow-md px-[20px] pt-[20px] pb-[20px] mb-4 '>
          <h1 className='text-lg font-bold mb-6'>{assignment.title}</h1>
          <h2 className='text-md font-semibold mb-3'>{assignment.course}</h2>
          <div className='mb-6 text-md '>{assignment.description}</div>
          <h2 className='mb-6'>Due Date : {assignment.dueDate}</h2>
          <div className='mb-6 flex gap-5'>
            <div
              className='text-blue-400 '
              onClick={() =>
                setdocOpen((prev) =>
                  prev === assignment.id ? null : assignment.id
                )
              }>
              {assignment.title.slice(0, 20)}....
            </div>
            <a
              href={assignment.document}
              target='_blank'
              rel='noopener noreferrer'>
              <HiOutlineDocumentArrowDown />
            </a>
          </div>
          {docOpen === assignment.id && (
            <div className='fixed top-0 left-0 bottom-0 right-0'>
              <div
                className=' absolute  right-0 py-2 pt-[15px] text-gray-500'
                onClick={() => setdocOpen(false)}>
                <HiOutlineXMark size={25} />
              </div>
              <div className='h-full mb-5'>
                <object
                  data={assignment.document}
                  type='application/pdf'
                  className='w-full h-full overflow-scroll'>
                  <p>
                    <a href={assignment.document}>Link to the PDF</a>
                  </p>
                </object>
              </div>
            </div>
          )}

          <div className='flex gap-[650px] mb-6'>
            {type === "student" && (
              <Filetype
                submissionMutate={submissionMutate}
                assignment={assignment}
              />
            )}

            {type === "instructor" && (
              <p>
                created on:
                <br />
                {dateFormat(assignment.created_at)}
              </p>
            )}
            {type === "instructor" && (
              <button
                onClick={() => {
                  deleteAssgn(assignment.id);
                }}
                className='py-2 px-4 rounded-md bg-red-500'>
                Delete
              </button>
            )}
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
            <div className='flex gap-6'>
              <label>Assignment :</label>
              <input className='' type='file' {...register("document")} />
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
                readOnly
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
      {type === "instructor" && (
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
      )}
    </div>
  );
}

export default InstructorAssignment;
