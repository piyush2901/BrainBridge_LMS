import {useQuery} from "@tanstack/react-query";
import {getAnnouncements} from "../../services/announcements/getAnnouncements";

export function useAnnouncements() {
  const {data: announcements, isLoading} = useQuery({
    queryKey: ["announcement"],
    queryFn: getAnnouncements,
  });

  return {announcements, isLoading};
}
