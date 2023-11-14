import supabase from "../supabase";

export async function createMessage(newMessage) {
  supabase.from("messages").insert([newMessage]).then(() =>
   {
    console.log('Message sent!');
   });

  // if (error) throw new Error("There was an error creating the message");

}
