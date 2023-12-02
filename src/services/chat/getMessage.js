import supabase from "../supabase";


export async function getMessages(course){

    const { data, error } = await supabase.from('messages').select('*').eq('course', course);

    if (error) throw new Error("Data could not be loaded");
    
    console.log(data);

    return data;

}
// import supabase from "../supabase";

// export async function getMessages(courseId) {
//   const { data, error } = await supabase
//     .from('messages')
//     .select('*')
//     .eq('courseId', courseId); // Add the filter for courseId

//   if (error) throw new Error("Data could not be loaded");

//   console.log(data);

//   return data;
// }


