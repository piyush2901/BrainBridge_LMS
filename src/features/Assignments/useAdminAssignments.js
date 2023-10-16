import {useQuery} from "@tanstack/react-query";

import {getAdminAssignments} from "../../services/assignments/getAssignments";

export function useAdminAssignments() {
  const {data: adminAssignments, isLoading} = useQuery({
    queryKey: ["adminAssignment"],
    queryFn: getAdminAssignments,
  });

  return {adminAssignments, isLoading};
}
