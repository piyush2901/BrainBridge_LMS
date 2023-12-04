import { useQuery } from "@tanstack/react-query";
import { getpeermessages } from "../../services/chat/getpeermessages";

export function usePeerconnect() {
  const { data: messages, isLoading, isError, error } = useQuery({
    queryKey: ["peerconnect"],
    queryFn: () => getpeermessages(),
  });

  if (isError) {
    console.error("Error fetching peer messages:", error);
    
  }

  return { messages, isLoading, isError };
}
