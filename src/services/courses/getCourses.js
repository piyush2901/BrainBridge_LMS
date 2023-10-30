import supabase from "../supabase";

export async function getAdminCourses() {
  const {data, error} = await supabase.from("adminCourses").select("*");

  if (error) throw new Error("Data could not be loaded");

  return data;
}

export async function getCourses() {
  const {data, error} = await supabase.from("courses").select("*");

  if (error) throw new Error("Data could not be loaded");

  return data;
}
