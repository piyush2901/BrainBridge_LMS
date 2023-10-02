import {useMutation} from "@tanstack/react-query";
import {login as loginApi} from "../../services/apiAuth";
import {useNavigate} from "react-router-dom";
import {toast} from "react-hot-toast";

export function useLogin() {
  const navigate = useNavigate();
  const {mutate: login, isLoading} = useMutation({
    mutationFn: loginApi,
    onSuccess: (user) => {
      console.log(user);
      toast.success("Successfully logged in!");
      navigate("/dashboard", {replace: true});
    },
    onError: (err) => {
      toast.error("Provided email or password is incorrect");
    },
  });
  return {login, isLoading};
}
