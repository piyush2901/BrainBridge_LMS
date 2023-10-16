import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useAdminAssignments} from "../features/Assignments/useAdminAssignments";
import {createAssignments} from "../services/assignments/createAssignments";
import {toast} from "react-hot-toast";
import {deleteAdminAssignments} from "../features/Assignments/useDeleteAssignments";
import Spinner from "../utils/Spinner";
import AdminAssg from "../ui/AdminAssg";

function AdminAssignments() {
  const {adminAssignments, isLoading} = useAdminAssignments();
  console.log(adminAssignments);

  const queryClient = useQueryClient();
  const {mutate} = useMutation({
    mutationFn: createAssignments,
    onSuccess: () => {
      toast.success("Announcement was approved by the admin");
      queryClient.invalidateQueries({queryKey: ["assignment"]});
    },
    onError: (err) => {
      toast.error("The announcement has already been approved");
    },
  });

  const {mutate: deleteAssignmentsAdmin} = useMutation({
    mutationFn: deleteAdminAssignments,
    onSuccess: () => {
      toast.success("Announcement was denied by the admin");
      queryClient.invalidateQueries({queryKey: ["adminAssignment"]});
    },
    onError: (err) => {
      toast.error("There was error processing the request");
    },
  });

  if (isLoading) return <Spinner />;
  console.log(adminAssignments);

  return (
    <div>
      <h1 className='text-xl font-bold text-center'>Approve Announcements</h1>
      <div>
        {adminAssignments.map((assignment) => (
          <AdminAssg
            assignment={assignment}
            mutate={mutate}
            adminDeny={deleteAssignmentsAdmin}
          />
        ))}
      </div>
    </div>
  );
}

export default AdminAssignments;
