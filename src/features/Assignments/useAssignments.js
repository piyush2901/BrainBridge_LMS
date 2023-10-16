import {useQuery} from "@tanstack/react-query";

import {getAssignments} from "../../services/assignments/getAssignments";

export function useAssignments() {
  const {data: assignments, isLoading} = useQuery({
    queryKey: ["assignment"],
    queryFn: getAssignments,
  });

  return {assignments, isLoading};
}
