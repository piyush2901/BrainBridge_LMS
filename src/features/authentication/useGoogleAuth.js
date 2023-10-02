import {useMutation} from "@tanstack/react-query";
import {useNavigate} from "react-router-dom";
import {signInWithGoogle} from "../../services/apiAuth";
import {toast} from "react-hot-toast";

export function useGoogleAuth() {
  const navigate = useNavigate();
  const {mutate: googleAuth, isLoading} = useMutation({
    mutationFn: signInWithGoogle,
    // onSettled: () => {
    //   toast.success("Successfully logged in!");
    //   navigate("/dashboard");
    // },
  });
  return {googleAuth, isLoading};
}
