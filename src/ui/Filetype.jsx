import {useState} from "react";

import {useForm} from "react-hook-form";
import {useUser} from "../features/user_information/useUser";

function Filetype({submissionMutate, assignment}) {
  const [fileType, setFileType] = useState("file");
  const {register, reset, handleSubmit, setValue} = useForm();
  const {fullName} = useUser();
  console.log(assignment);
  console.log(fullName);

  function handleSubmission(data) {
    console.log(data.assignmentDocument[0].name);
    submissionMutate({...data, assignmentDocument: data.assignmentDocument[0]});
  }

  return (
    <div>
      <form onSubmit={handleSubmit(handleSubmission)}>
        <div className='flex gap-3'>
          <div>
            <input
              className='border-black border-2 py-1 px-2 rounded-md'
              type={fileType}
              multiple
              {...register("assignmentDocument", {
                required: "This field is required",
              })}
            />
            <input
              type='hidden'
              value={assignment.course}
              {...register("course")}
            />
            <input
              type='hidden'
              value={assignment.title}
              {...register("courseAssignment")}
            />
            <input type='hidden' value={fullName} {...register("name")} />
          </div>
          <select
            className=' border-2 px-2 py-1 border-black rounded-md'
            value={fileType}
            onChange={(e) => setFileType(e.target.value)}>
            <option value='file'>Document</option>
            <option vlaue='text'>Url</option>
            <option value='file'>Media</option>
            <option value='text'>Text</option>
          </select>
          <button className='ml-6 border-1 bg-blue-400 px-3 py-1.5 rounded-md'>
            Upload
          </button>
        </div>
      </form>
    </div>
  );
}

export default Filetype;
