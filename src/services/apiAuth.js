import supabase from "./supabase";

export async function signUp({email, password, type}) {
  const {data, error} = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        type,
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
  console.log(data);
  return data;
}

export async function signInWithGoogle() {
  return new Promise(async (resolve, reject) => {
    const {data, error} = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });

    if (error) {
      reject(error);
    } else {
      resolve(data);
    }
  });
}
