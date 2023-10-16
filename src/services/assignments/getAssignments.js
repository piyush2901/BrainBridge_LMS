import supabase from "../supabase";

export async function getAssignments() {
  const {data, error} = await supabase.from("assignments").select("*");

  if (error) throw new Error("Data could not be loaded");
  return data;
}

export async function getAdminAssignments() {
  const {data, error} = await supabase.from("adminAssignments").select("*");

  if (error) throw new Error("Data could not be loaded");

  return data;
}
