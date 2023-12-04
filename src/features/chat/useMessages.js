// import {useQuery} from "@tanstack/react-query";

// import {getMessages} from "../../services/chat/getMessage";

// export function useMessages() {
//   const {data: messages, isLoading} = useQuery({
//     queryKey: ["messages"],
//     queryFn: getMessages,
//   });

//   return {messages , isLoading};
// }
// useMessages.js

import { useQuery } from "@tanstack/react-query";
import { getMessages } from "../../services/chat/getMessage";

export function useMessages(course) {
  const { data: messages, isLoading } = useQuery({
    queryKey: ["messages", course],
    queryFn: () => getMessages(course),
    enabled: !!course, // Enable the query only when courseId is available
  });

  return { messages, isLoading };
}

