import supabase from "../../services/supabase";

export async function deleteAssignments(id) {
  const {data, error} = await supabase
    .from("assignments")
    .delete()
    .eq("id", id);

  if (error) throw new Error("Assignment could not be deleted");
  return data;
}

export async function deleteAdminAssignments(id) {
  const {data, error} = await supabase
    .from("adminAssignments")
    .delete()
    .eq("id", id);

  if (error) throw new Error("Assignment could not be deleted");
  return data;
}
