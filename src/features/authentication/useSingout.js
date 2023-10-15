import {useMutation} from "@tanstack/react-query";
import {toast} from "react-hot-toast";
import {useNavigate} from "react-router-dom";
import {logout} from "../../services/apiAuth";

export function useSingOut() {
  const navigate = useNavigate();
  const {mutate: singOut, isLoading} = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      toast.success("User successfully signed out");
      navigate("/");
      localStorage.removeItem("userSession");
    },
  });

  return {singOut, isLoading};
}
