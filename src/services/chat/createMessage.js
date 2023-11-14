import supabase from "../supabase";

export async function createMessage(newMessage) {
  const {data, error} = await supabase.from("messages").insert([newMessage]);

  if (error) throw new Error("There was an error creating the message");

  return data;
}
