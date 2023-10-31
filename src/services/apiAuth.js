import supabase from "./supabase";

export async function signUp({email, password, type, fullName, department}) {
  const {data, error} = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        type,
        fullName,
        department,
        courses: [
          "CSCI-P565 Software Engineering",
          "CSCI-B505 Applied Algorithms",
          "CSCI-B565 Data Mining",
        ],
      },
    },
  });
  if (error) throw new Error("There was an error signing in! Please try again");
  return data;
}

export async function login({email, password}) {
  const {data, error} = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw new Error(error.message);

  return data;
}

export async function signInWithGoogle() {
  const {data, error} = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  });
}

export async function signInWithFacebook() {
  const {data, error} = await supabase.auth.signInWithOAuth({
    provider: "facebook",
    options: {
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  });
}

export async function logout() {
  const {error} = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function passwordReset(email) {
  console.log(email);
  const {data, error} = await supabase.auth.resetPasswordForEmail(email);
  if (error) throw new Error(error.message);
}

export async function updateCredenitals(email, password) {
  const {data, error} = await supabase.auth.updateUser({
    email: email,
    password: password,
  });
  if (error) throw new Error(error.message);

  return data;
}

export async function getCurrentUser() {
  const {data: session} = await supabase.auth.getSession();

  if (!session) return null;

  const {data, error} = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  return data?.user;
}
