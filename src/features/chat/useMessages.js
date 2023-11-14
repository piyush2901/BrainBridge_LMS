import {useQuery} from "@tanstack/react-query";

import {getMessages} from "../../services/chat/getMessage";

export function useMessages() {
  const {data: messages, isLoading} = useQuery({
    queryKey: ["messages"],
    queryFn: getMessages,
  });

  return {messages, isLoading};
}
