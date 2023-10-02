import {useMutation} from "@tanstack/react-query";
import {signUp as signUpApi} from "../../services/apiAuth";
import {toast} from "react-hot-toast";
import {useNavigate} from "react-router-dom";

export function useSignup() {
  const navigate = useNavigate();
  const {mutate: signUp, isLoading} = useMutation({
    mutationFn: signUpApi,
    onSuccess: (user) => {
      console.log(user);
      toast.success(
        "Account successfully created! Please verify the account from the user's email address"
      );
      navigate("/login");
    },
  });
  return {signUp, isLoading};
}
