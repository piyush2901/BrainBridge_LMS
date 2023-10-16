import {useState} from "react";
import dateFormat from "./dateFormatter";

function AdminAssg({assignment, mutate, adminDeny}) {
  const [approve, setApprove] = useState(false);
  const [deny, setDeny] = useState(false);
  return (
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
        <div className='flex gap-8 text-white'>
          <button
            hidden={approve}
            onClick={() => {
              setApprove(true);
              setDeny(false);
              mutate(assignment);
            }}
            className='py-2 px-4 bg-green-500 rounded-lg'>
            Aprrove
          </button>
          <button
            hidden={deny}
            onClick={() => {
              setApprove(false);
              setDeny(true);
              adminDeny(assignment.id);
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

export default AdminAssg;
