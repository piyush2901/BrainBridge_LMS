import supabase from "../supabase";

export async function createpeermessage(newMessage) {
  supabase.from("peerconnect").insert([newMessage]).then(() =>
   {
    console.log('Message sent!');
   });

  // if (error) throw new Error("There was an error creating the message");

}