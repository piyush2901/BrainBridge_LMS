// import {useMutation, useQueryClient} from "@tanstack/react-query";
// import {toast} from "react-hot-toast";
// import {createAnnouncements} from "../../services/announcements/getAnnouncements";

// export function useCreateAnnouncement() {
//   const queryCient = useQueryClient();
//   const {mutate: newAnnouncement, isLoading: isLoadingAnnouncement} =
//     useMutation({
//       mutationFn: createAnnouncements,
//       onSuccess: () => {
//         toast.success("Announcement was successfully created");
//         queryCient.invalidateQueries({queryKey: ["announcement"]});
//       },
//       onError: (err) => {
//         toast.error(err.message);
//       },
//     });
//   return {newAnnouncement, isLoadingAnnouncement};
// }
