import {useAdminAnnouncements} from "../features/announcements/useAdminAnnouncements";

import Spinner from "../utils/Spinner";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createAnnouncements} from "../services/announcements/createAnnouncements";
import {toast} from "react-hot-toast";

import {deleteAdminAnnouncements} from "../features/announcements/useDeleteAnnouncements";
import AdminAnnoun from "../ui/AdminAnnoun";

function AdminAnnouncement() {
  const {adminAnnouncements, isLoading} = useAdminAnnouncements();

  const queryClient = useQueryClient();
  const {mutate} = useMutation({
    mutationFn: createAnnouncements,
    onSuccess: () => {
      toast.success("Announcement was approved by the admin");
      queryClient.invalidateQueries({queryKey: ["announcement"]});
    },
    onError: (err) => {
      toast.error("The announcement has already been approved");
    },
  });

  const {mutate: deleteAnnouncementsAdmin} = useMutation({
    mutationFn: deleteAdminAnnouncements,
    onSuccess: () => {
      toast.success("Announcement was denied by the admin");
      queryClient.invalidateQueries({queryKey: ["adminAnnouncement"]});
    },
    onError: (err) => {
      toast.error("There was error processing the request");
    },
  });

  if (isLoading) return <Spinner />;
  console.log(adminAnnouncements);

  return (
    <div>
      <h1 className='text-xl font-bold text-center'>Approve Announcements</h1>
      <div>
        {adminAnnouncements.map((announcement) => (
          <AdminAnnoun
            announcement={announcement}
            mutate={mutate}
            adminDeny={deleteAnnouncementsAdmin}
          />
        ))}
      </div>
    </div>
  );
}

export default AdminAnnouncement;

// import {useState} from "react";
// import {useAdminAnnouncements} from "../features/announcements/useAdminAnnouncements";
// import dateFormat from "../ui/dateFormatter";
// import Spinner from "../utils/Spinner";
// import {useMutation, useQueryClient} from "@tanstack/react-query";
// import {createAnnouncements} from "../services/announcements/createAnnouncements";
// import {toast} from "react-hot-toast";

// function AdminAnnouncement() {
//   const {adminAnnouncements, isLoading} = useAdminAnnouncements();
//   const [announcementStatus, setAnnouncementStatus] = useState({});
//   console.log(announcementStatus);

//   const queryClient = useQueryClient();
//   const {mutate} = useMutation({
//     mutationFn: createAnnouncements,
//     onSuccess: () => {
//       toast.success("Announcement was approved by the admin");
//       queryClient.invalidateQueries({queryKey: ["announcement"]});
//     },
//     onError: (err) => {
//       toast.error("The announcement has already been approved");
//     },
//   });

//   const handleApprove = (announcementId) => {
//     setAnnouncementStatus((prev) => ({
//       ...prev,
//       [announcementId]: "approved",
//     }));
//     mutate(announcementId); // assuming you still want to call this
//   };

//   const handleDeny = (announcementId) => {
//     setAnnouncementStatus((prev) => ({
//       ...prev,
//       [announcementId]: "denied",
//     }));
//   };

//   if (isLoading) return <Spinner />;

//   return (
//     <div>
//       <h1 className='text-xl font-bold text-center'>Approve Announcements</h1>
//       <div>
//         {adminAnnouncements.map((announcement) => (
//           <div
//             key={announcement.id}
//             className='flex flex-col gap-3 mb-7 shadow-md p-[20px]'>
//             <h2 className='font-bold text-xl'>{announcement.title}</h2>
//             <h3 className='text-sl font-semibold'>{announcement.course}</h3>
//             <p className='w-3/5'>{announcement.description}</p>
//             <div className='flex items-center gap-[800px]'>
//               <p>
//                 Posted on: <br />
//                 {dateFormat(announcement.created_at)}
//               </p>
//               <div className='flex gap-8 text-white'>
//                 <button
//                   onClick={() => handleApprove(announcement.id)}
//                   className='py-2 px-4 bg-green-500 rounded-lg'>
//                   Approve
//                 </button>
//                 <button
//                   onClick={() => handleDeny(announcement.id)}
//                   className='py-2 px-4 bg-red-500 rounded-lg'>
//                   Deny
//                 </button>
//               </div>
//             </div>
//             <div
//               className={
//                 (announcementStatus[announcement.id] === "approved" &&
//                   "py-2 px-4 w-[120px] bg-green-500 text-white rounded-md") ||
//                 (announcementStatus[announcement.id] === "denied" &&
//                   "py-2 px-4 w-[120px] bg-red-500 text-white rounded-md") ||
//                 ""
//               }>
//               {(announcementStatus[announcement.id] === "approved" &&
//                 "Approved") ||
//                 (announcementStatus[announcement.id] === "denied" &&
//                   "Denied") ||
//                 ""}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default AdminAnnouncement;
