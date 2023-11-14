import supabase from "../supabase";


export async function getMessages(){
    const { data, error } = await supabase.from('messages').select('*')

    if (error) throw new Error("Data could not be loaded");
    
    console.log(data);

    return data;

}

