import supabase from "../../services/supabase";

export async function deleteAdminCourses(id) {
  const {data, error} = await supabase
    .from("adminCourses")
    .delete()
    .eq("id", id);

  if (error) throw new Error("Course could not be deleted");
  return data;
}
