import supabase from "../../services/supabase";

export async function deleteAnnouncements(id) {
  const {data, error} = await supabase
    .from("announcements")
    .delete()
    .eq("id", id);

  if (error) throw new Error("Announcement could not be deleted");
  return data;
}

export async function deleteAdminAnnouncements(id) {
  const {data, error} = await supabase
    .from("adminAnnouncements")
    .delete()
    .eq("id", id);

  if (error) throw new Error("Announcement could not be deleted");
  return data;
}
