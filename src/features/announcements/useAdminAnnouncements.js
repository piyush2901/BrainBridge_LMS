import {useQuery} from "@tanstack/react-query";
import {getAdminAnnouncements} from "../../services/announcements/getAnnouncements";

export function useAdminAnnouncements() {
  const {data: adminAnnouncements, isLoading} = useQuery({
    queryKey: ["adminAnnouncement"],
    queryFn: getAdminAnnouncements,
  });

  return {adminAnnouncements, isLoading};
}
