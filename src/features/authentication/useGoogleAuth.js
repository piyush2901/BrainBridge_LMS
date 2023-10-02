import {useMutation} from "@tanstack/react-query";

import {signInWithGoogle} from "../../services/apiAuth";

export function useGoogleAuth() {
  const {mutate: googleAuth, isLoading} = useMutation({
    mutationFn: signInWithGoogle,
    // onSuccess: () => {
    //   toast.success("Successfully logged in!");
    //   navigate("/dashboard");
    // },
  });
  return {googleAuth, isLoading};
}
