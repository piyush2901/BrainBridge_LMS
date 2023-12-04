import supabase from "../supabase";


export async function getpeermessages(){

    const { data, error } = await supabase.from('peerconnect').select('*');

    if (error) throw new Error("Data could not be loaded");
    
    console.log(data);

    return data;

}