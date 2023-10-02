import {useMutation} from "@tanstack/react-query";
import {passwordReset} from "../../services/apiAuth";
import {toast} from "react-hot-toast";

export function usePasswordRecovery() {
  const {mutate: passwordRecovery, isLoading} = useMutation({
    mutationFn: passwordReset,
    onSuccess: () => {
      toast.success("A link has been sent to the registered email");
    },
  });
  return {passwordRecovery, isLoading};
}
