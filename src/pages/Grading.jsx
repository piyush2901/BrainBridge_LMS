import {HiOutlineDocumentArrowDown, HiOutlineXMark} from "react-icons/hi2";
import {useModal} from "../contexts/ModalProvider";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updateGrade} from "../services/assignments/updateGrade";
import {toast} from "react-hot-toast";

function Grading({assignmentSubmissions}) {
  const {subOpen, setSubOpen} = useModal();

  const {register, handleSubmit, reset} = useForm();
  const queryClient = useQueryClient();

  const {mutate} = useMutation({
    mutationFn: updateGrade,
    onSuccess: () => {
      toast.success("The assignment has been graded");
      queryClient.invalidateQueries("assignmentSubmission");
      reset();
    },
    onError: (err) => {
      toast.error("The was an issue in grading the assignment");
    },
  });

  function handleGrading(data, submissionId) {
    const gradeKey = `grade_${submissionId}`;
    const grade = data[gradeKey];
    if (grade) {
      console.log(`Grading submission ${submissionId} with grade ${grade}`);
      mutate({mark: grade, id: submissionId});
    }
  }
  return (
    <div>
      {assignmentSubmissions.map((submission) => (
        <div key={submission.id}>
          <h1 className='text-2xl font-bold mb-8'>{submission.course}</h1>
          <p className='text-xl font-bold mb-2'>
            {submission.courseAssignment}
          </p>
          <p className='text-l mb-6'>Student : {submission.name}</p>
          <div className='mb-6 flex gap-5'>
            <div
              className='text-blue-400 '
              onClick={() =>
                setSubOpen((prev) =>
                  prev === submission.id ? null : submission.id
                )
              }>
              {submission.courseAssignment.slice(0, 20)}....
            </div>
            <a
              href={submission.assignmentDocument}
              target='_blank'
              rel='noopener noreferrer'>
              <HiOutlineDocumentArrowDown />
            </a>
          </div>
          {subOpen === submission.id && (
            <div className='fixed top-0 left-0 bottom-0 right-0'>
              <div
                className=' absolute  right-0 py-2 pt-[15px] text-gray-500'
                onClick={() => setSubOpen(false)}>
                <HiOutlineXMark size={25} />
              </div>
              <div className='h-full mb-5'>
                <object
                  data={submission.assignmentDocument}
                  type='application/pdf'
                  className='w-full h-full overflow-scroll'>
                  <p>
                    <a href={submission.assignmentDocument}>Link to the PDF</a>
                  </p>
                </object>
              </div>
            </div>
          )}
          <form
            onSubmit={handleSubmit((data) =>
              handleGrading(data, submission.id)
            )}>
            <input type='hidden' value={submission.id} {...register("id")} />
            <p>
              Grade :
              <input
                className='w-[70px] border-2 border-black rounded-md px-2 mb-4 '
                {...register(`grade_${submission.id}`, {
                  required: "This field is required",
                })}
                type='number'
              />
              / 100
            </p>
            <button className='border-1 border-black bg-blue-400 py-2 px-4 rounded-md text-white'>
              Submit
            </button>
          </form>
        </div>
      ))}
    </div>
  );
}

export default Grading;
