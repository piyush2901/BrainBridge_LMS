import {useState} from "react";
import {useAnnouncements} from "../features/announcements/useAnnouncements";
import dateFormat from "../ui/dateFormatter";
import Spinner from "../utils/Spinner";
import {useForm} from "react-hook-form";

import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createAnnouncements} from "../services/announcements/createAnnouncements";
import {toast} from "react-hot-toast";
import {deleteAnnouncements} from "../features/announcements/useDeleteAnnouncements";
import {useParams} from "react-router-dom";
import {useCourses} from "../features/courses/useAdminCourses";

function InstructorAnnouncement() {
  const {courses, isLoading: isCourseLoading} = useCourses();
  const {announcements, isLoading} = useAnnouncements();

  const [showForm, setShowForm] = useState(false);
  const {register, reset, handleSubmit} = useForm();

  const {id} = useParams();

  const queryClient = useQueryClient();
  const {mutate} = useMutation({
    mutationFn: createAnnouncements,
    onSuccess: () => {
      toast.success("Announcement was successfully created");
      queryClient.invalidateQueries({queryKey: ["announcement"]});
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const {mutate: deleteAnnouncement} = useMutation({
    mutationFn: deleteAnnouncements,
    onSuccess: () => {
      toast.success("Announcement was successfully deleted");
      queryClient.invalidateQueries({queryKey: ["announcement"]});
    },
    onError: (err) => {
      toast.error("There was an error deleting the announcement");
    },
  });

  function handleAnnouncement(data) {
    console.log(data);
    mutate(data);
  }

  if (isLoading || isCourseLoading) return <Spinner />;

  const selectedAnnouncement = courses.filter(
    (announcement) => announcement.id === Number(id)
  );

  const announcementMatch = announcements.filter(
    (announcement) => announcement.course === selectedAnnouncement[0].course
  );

  return (
    <div>
      <h1 className='text-xl font-bold text-center'>Create Announcements</h1>
      {announcementMatch.map((announcement) => (
        <div
          key={announcement.id}
          className='shadow-md px-[20px] pt-[20px] pb-[5px] mb-4'>
          <h1 className='text-lg font-bold' font-bold>
            {announcement.title}
          </h1>
          <h2 className='text-md font-semibold mb-3'>{announcement.course}</h2>
          <div className='flex gap-[650px]'>
            <p>
              created on:
              <br />
              {dateFormat(announcement.created_at)}
            </p>
            <button
              onClick={() => {
                deleteAnnouncement(announcement.id);
              }}
              className='py-2 px-4 rounded-md bg-red-500'>
              Delete
            </button>
          </div>
        </div>
      ))}
      {showForm && (
        <form onSubmit={handleSubmit(handleAnnouncement)}>
          <h1 className='text-center text-lg mb-4 font-bold'>
            New announcement
          </h1>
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
                Create announcement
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
          {showForm ? "Cancel" : "Create a new announcement"}
        </button>
      </div>
    </div>
  );
}

export default InstructorAnnouncement;
