import {useState} from "react";
import dateFormat from "./dateFormatter";

function AdminCour({course, mutate, adminDeny}) {
  const [approve, setApprove] = useState(false);
  const [deny, setDeny] = useState(false);

  return (
    <div
      key={course.id}
      className='flex flex-col gap-3 mb-7 shadow-md p-[20px]'>
      <h2 className='font-bold text-xl'>{course.course}</h2>
      <h3 className='text-sl font-semibold'>{course.description}</h3>
      <p className='w-3/5'>{course.instructor}</p>
      <p className='w-3/5'>{course.term}</p>
      <div className='flex items-center gap-[800px]'>
        <p>
          Posted on: <br />
          {dateFormat(course.created_at)}
        </p>
        <div className='flex gap-8 text-white'>
          <button
            hidden={approve}
            onClick={() => {
              setApprove(true);
              setDeny(false);
              mutate(course);
            }}
            className='py-2 px-4 bg-green-500 rounded-lg'>
            Aprrove
          </button>
          <button
            hidden={deny}
            onClick={() => {
              setApprove(false);
              setDeny(true);
              adminDeny(course.id);
            }}
            className='py-2 px-4 bg-red-500 rounded-lg'>
            Deny
          </button>
        </div>
      </div>
      <div
        className={
          (approve &&
            "py-2 px-4 w-[120px] bg-green-500 text-white rounded-md") ||
          (deny && "py-2 px-4 w-[120px] bg-red-500 text-white rounded-md")
        }>
        {(approve && "Approved") || (deny && "Denied")}
      </div>
    </div>
  );
}

export default AdminCour;
