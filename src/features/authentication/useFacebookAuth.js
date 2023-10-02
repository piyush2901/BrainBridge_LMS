import {useMutation} from "@tanstack/react-query";
import {signInWithFacebook} from "../../services/apiAuth";

export function useFacebookAuth() {
  const {mutate: facebookAuth, isLoading} = useMutation({
    mutationFn: signInWithFacebook,
  });
  return {facebookAuth, isLoading};
}
