import supabase from "../supabase";

export async function createAdminAnnouncements(newAnnouncement) {
  console.log(newAnnouncement);
  const {data, error} = await supabase
    .from("adminAnnouncements")
    .insert([newAnnouncement]);

  if (error) throw new Error("There was an error creating the announcement");

  return data;
}

export async function createAnnouncements(newAnnouncement) {
  const {data, error} = await supabase
    .from("announcements")
    .insert([newAnnouncement]);

  if (error) throw new Error("There was an error creating the announcement");

  return data;
}
