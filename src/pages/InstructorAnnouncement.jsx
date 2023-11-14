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
import {useUser} from "../features/user_information/useUser";

function InstructorAnnouncement() {
  const {courses, isLoading: isCourseLoading} = useCourses();
  const [searchAnnouncement, setSearchAnnouncement] = useState("");
  const {announcements, isLoading} = useAnnouncements();
  const [announcementSort, setAnnouncementSort] = useState("");
  const {user, type, isLoading: isUserLoading} = useUser();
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

  if (isLoading || isCourseLoading || isUserLoading) return <Spinner />;

  const selectedAnnouncement = courses.filter(
    (announcement) => announcement.id === Number(id)
  );
  let announcementMatch;
  announcementMatch = announcements.filter(
    (announcement) => announcement.course === selectedAnnouncement[0].course
  );

  const handleAnnouncementChange = (event) => {
    const value = event.target.value;
    setSearchAnnouncement(value);
  };

  let ascendingCourses = [...announcementMatch].sort(
    (a, b) => new Date(a.created_at) - new Date(b.created_at)
  );
  let descendingCourses = [...announcementMatch].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );

  const handleAnnouncementSort = (event) => {
    setAnnouncementSort(event.target.value);
  };

  if (announcementSort === "OlNe") {
    announcementMatch = descendingCourses;
  }

  if (announcementSort === "NeOl") {
    announcementMatch = ascendingCourses;
  }

  if (searchAnnouncement !== "") {
    const matchedCourses = announcementMatch.filter((courseObj) =>
      courseObj.course.toLowerCase().includes(searchAnnouncement.toLowerCase())
    );
    announcementMatch = matchedCourses;
  }

  return (
    <div>
      <h1 className='text-xl font-bold text-center mb-6'>
        {type === "student" ? "Announcements" : "Create Announcements"}
      </h1>
      <div className='flex gap-[100px]'>
        <div>
          <label className='mr-6'>Search Announcement:</label>
          <input
            type='text'
            className='w-[500px] border-2 mb-6 border-black rounded-md px-4 py-2'
            placeholder='search course'
            value={searchAnnouncement}
            onChange={handleAnnouncementChange}
          />
        </div>
        <select
          className='border-2 border-black justify-self-start items-self-start px-4 py-2 rounded-lg'
          value={announcementSort}
          onChange={handleAnnouncementSort}>
          <option value='OlNe'>Oldest to Newest</option>
          <option value='NeOl'>Newest to Oldest</option>
        </select>
      </div>
      {announcementMatch.map((announcement) => (
        <div
          key={announcement.id}
          className='shadow-md px-[20px] pt-[20px] pb-[5px] mb-4'>
          <h1 className='text-lg font-bold mb-6' font-bold>
            {announcement.title}
          </h1>

          <h2 className='text-md font-semibold mb-3'>{announcement.course}</h2>
          <div className='mb-6 text-md'>{announcement.description}</div>
          <div className='flex gap-[650px]'>
            <p className='mb-6'>
              created on:
              <br />
              {dateFormat(announcement.created_at)}
            </p>
            {type === "instructor" && (
              <button
                onClick={() => {
                  deleteAnnouncement(announcement.id);
                }}
                className='py-2 px-4 rounded-md bg-red-500'>
                Delete
              </button>
            )}
          </div>
        </div>
      ))}
      {showForm && (

        <form onSubmit={handleSubmit(handleAnnouncement)}>
    <div class="space-y-8">
    <h1 class="text-xl mb-2 font-semibold leading-7 text-gray-900">
    New conversation
  </h1>
  <p class="mt-1 text-sm leading-6 text-gray-600">This information will be displayed publicly so be careful what you share.</p>
  <div class="mt-1 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

  <div class="sm:col-span-3">
          <label for="course" class="block text-sm font-medium leading-6 text-gray-900">Course</label>
          <div class="mt-2">
            <select id="course" name="course" {...register("title", {required: "This field is required"})} autocomplete="coursename" class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:max-w-xs sm:text-sm sm:leading-6">
              <option>CSCI-P565 : Software Engineering</option>
              <option>CSCI-B551 : Elements of AI</option>
              <option>CSCI-B505 : Data Mining</option>
            </select>
          </div>
  </div>
        <div class="sm:col-span-4">
          <label for="chat-title" class="block text-sm font-medium leading-6 text-gray-900">Title</label>
          <div class="mt-2">
            <div class="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
              <input type="text" name="chat-title" id="chat-title" {...register("title", {required: "This field is required"})} autocomplete="CourseName" class="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6" placeholder=" For eg. Doubt in Systems"/>
            </div>
          </div>
          <div class="col-span-4">
          <label for="about" class="block text-sm font-medium leading-6 text-gray-900 mt-4">About</label>
          <div class="mt-2">
            <textarea id="about" name="about" rows="3" {...register("title", {required: "This field is required"})}  class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"></textarea>
          </div>
        </div>
        </div>

        <div class="col-span-full">
          <label for="cover-photo" class="block text-sm font-medium leading-6 text-gray-900">Attachment</label>
          <div class="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
            <div class="text-center">
              <svg class="mx-auto h-12 w-12 text-gray-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clip-rule="evenodd" />
              </svg>
              <div class="mt-4 flex text-sm leading-6 text-gray-600">
                <label for="file-upload" class="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" class="sr-only"/>
                </label>
                <p class="pl-1">or drag and drop</p>
              </div>
              <p class="text-xs leading-5 text-gray-600">PNG, JPG, GIF up to 10MB</p>
            </div>
            </div>
          </div>
        </div>
  </div>
  <div class="mt-6 flex items-center justify-end gap-x-6">
    <button type="button" class="text-sm font-semibold leading-6 text-gray-900" onClick={(e) => {
      e.preventDefault();
      reset();
    }}>Cancel</button>
    <button type="submit" class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Save</button>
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
            {showForm ? "Cancel" : "Create a new announcement"}
          </button>
        </div>
      )}
    </div>
  );
}

export default InstructorAnnouncement;
