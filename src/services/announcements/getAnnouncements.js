import supabase from "../supabase";

export async function getAnnouncements() {
  const {data, error} = await supabase.from("announcements").select("*");

  if (error) throw new Error("Data could not be loaded");
  return data;
}

export async function getAdminAnnouncements() {
  const {data, error} = await supabase.from("adminAnnouncements").select("*");

  if (error) throw new Error("Data could not be loaded");
  return data;
}
