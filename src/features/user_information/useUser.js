import {useQuery} from "@tanstack/react-query";
import {getCurrentUser} from "../../services/apiAuth";

export function useUser() {
  // Check for an existing user session and clear it
  const existingUserSession = localStorage.getItem("userSession");
  if (existingUserSession) {
    // Clear the existing session
    localStorage.removeItem("userSession");
  }

  // Proceed with the login logic for the new user

  const {isLoading, data: user} = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
  });

  return {
    isLoading,
    user,
    type: user?.user_metadata?.type,
    fullName: user?.user_metadata?.fullName,
    department: user?.user_metadata?.department,
  };
}
