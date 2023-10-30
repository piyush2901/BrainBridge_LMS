import Spinner from "../utils/Spinner";
import {useMutation, useQueryClient} from "@tanstack/react-query";

import {toast} from "react-hot-toast";

import {createCourses} from "../services/courses/createCourses";
import {deleteAdminCourses} from "../features/courses/useDeleteCourses";
import AdminCour from "../ui/AdminCour";

import {useAdminCourses} from "../features/courses/useAdminCourses";

function AdminCourses() {
  const {courses, isLoading} = useAdminCourses();

  const queryClient = useQueryClient();
  const {mutate} = useMutation({
    mutationFn: createCourses,
    onSuccess: () => {
      toast.success("Course was approved by the admin");
      queryClient.invalidateQueries({queryKey: ["courses"]});
    },
    onError: (err) => {
      toast.error("The course has already been approved");
    },
  });

  const {mutate: deleteCoursesAdmin} = useMutation({
    mutationFn: deleteAdminCourses,
    onSuccess: () => {
      toast.success("Course was denied by the admin");
      queryClient.invalidateQueries({queryKey: ["adminAnnouncement"]});
    },
    onError: (err) => {
      toast.error("There was error processing the request");
    },
  });

  if (isLoading) return <Spinner />;

  console.log(courses);

  return (
    <div>
      <h1 className='text-xl font-bold text-center'>Approve Courses</h1>
      <div>
        {courses.map((course) => (
          <AdminCour
            course={course}
            mutate={mutate}
            adminDeny={deleteCoursesAdmin}
          />
        ))}
      </div>
    </div>
  );
}

export default AdminCourses;
