import supabase from "../supabase";

export async function createAdminAssignments(newAssignment) {
  console.log(newAssignment);
  const {data, error} = await supabase
    .from("adminAssignments")
    .insert([newAssignment]);

  if (error) throw new Error("There was an error creating the announcement");

  return data;
}

export async function createAssignments(newAssignment) {
  const {data, error} = await supabase
    .from("assignments")
    .insert([newAssignment]);

  if (error) throw new Error("There was an error creating the announcement");

  return data;
}
