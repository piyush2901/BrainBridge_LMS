import supabase, {supabaseUrl} from "../supabase";

export async function createAssignmentSubmission(newAssignmentSubmission) {
  console.log(newAssignmentSubmission);
  const documentName = `${Math.random()}-${
    newAssignmentSubmission.assignmentDocument.name
  }`.replaceAll(" ", "");
  console.log(documentName);

  const documentPath = `${supabaseUrl}/storage/v1/object/public/AssignmentSubmissionBucket/${documentName}`;
  console.log(documentPath);
  console.log(newAssignmentSubmission);

  const {data, error} = await supabase
    .from("assignmentSubmission")
    .insert([{...newAssignmentSubmission, assignmentDocument: documentPath}]);

  if (error) {
    console.log(error);
    throw new Error("There was an error uploading the document");
  }

  const {error: bucketError} = await supabase.storage
    .from("AssignmentSubmissionBucket")
    .upload(documentName, newAssignmentSubmission.assignmentDocument);

  if (bucketError) {
    await supabase
      .from("assignmentSubmissiom")
      .delete()
      .eq("id", newAssignmentSubmission.id);
    console.log(bucketError);
    throw new Error("The document could not be uploaded");
  }

  return data;
}
