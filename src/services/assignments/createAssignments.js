import supabase, {supabaseUrl} from "../supabase";

export async function createAdminAssignments(newAssignment) {
  console.log(newAssignment);
  const {data, error} = await supabase
    .from("adminAssignments")
    .insert([newAssignment]);

  if (error) throw new Error("There was an error creating the announcement");

  return data;
}

export async function createAssignments(newAssignment) {
  const documentName = `${Math.random()}-${
    newAssignment.document.name
  }`.replaceAll(" ", "");
  console.log(documentName);

  const documentPath = `${supabaseUrl}/storage/v1/object/public/AssignmentBucket/${documentName}`;
  console.log(documentPath);

  const {data, error} = await supabase
    .from("assignments")
    .insert([{...newAssignment, document: documentPath}]);

  if (error) throw new Error("There was an error creating the announcement");

  const {error: bucketError} = await supabase.storage
    .from("AssignmentBucket")
    .upload(documentName, newAssignment.document);

  if (bucketError) {
    await supabase.from("assignments").delete().eq("id", newAssignment.id);
    console.log(bucketError);
    throw new Error("The document could not be uploaded");
  }

  return data;
}
