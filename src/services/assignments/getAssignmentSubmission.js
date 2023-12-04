import supabase from "../supabase";

export async function getAssignmentSubmission() {
  const {data, error} = await supabase.from("assignmentSubmission").select("*");

  if (error) throw new Error("Data could not be loaded");
  return data;
}
