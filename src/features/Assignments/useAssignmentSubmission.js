import {useQuery} from "@tanstack/react-query";

import {getAssignmentSubmission} from "../../services/assignments/getAssignmentSubmission";

export function useAssignmentSubmission() {
  const {data: assignmentSubmissions, isLoading} = useQuery({
    queryKey: ["assignmentSubmission"],
    queryFn: getAssignmentSubmission,
  });

  return {assignmentSubmissions, isLoading};
}
