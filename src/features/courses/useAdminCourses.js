import {useQuery} from "@tanstack/react-query";
import {getAdminCourses, getCourses} from "../../services/courses/getCourses";

export function useAdminCourses() {
  const {data: courses, isLoading} = useQuery({
    queryKey: ["admincourses"],
    queryFn: getAdminCourses,
  });

  return {courses, isLoading};
}

export function useCourses() {
  const {data: courses, isLoading} = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  return {courses, isLoading};
}
