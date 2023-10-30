import supabase from "../supabase";

export async function createAdminCourses(newCourse) {
  const {data, error} = await supabase.from("adminCourses").insert([newCourse]);

  if (error) throw new Error("There was an error creating the course");

  return data;
}

export async function createCourses(newCourse) {
  const {data, error} = await supabase.from("courses").insert([newCourse]);

  if (error) throw new Error("There was an error creating the course");

  return data;
}
