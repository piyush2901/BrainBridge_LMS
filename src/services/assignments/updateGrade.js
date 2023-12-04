import supabase from "../supabase";

export async function updateGrade({mark, id}) {
  console.log(mark, id);
  const {data, error} = await supabase
    .from("assignmentSubmission")
    .update({grade: mark})
    .eq("id", id);

  if (error) {
    throw new Error("There was an error grading the assignment");
  }
  return data;
}
