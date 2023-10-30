import {useState, useEffect} from "react";
import {Link} from "react-router-dom";
import supabase from "../services/supabase";
import {useForm} from "react-hook-form";
import {useSignup} from "../features/authentication/useSignup";
import {useLogin} from "../features/authentication/useLogin";
import {useGoogleAuth} from "../features/authentication/useGoogleAuth";
import {useFacebookAuth} from "../features/authentication/useFacebookAuth";

function Form({type}) {
  const [student, setStudent] = useState(true);
  const [instructor, setInstructor] = useState(false);

  const {signUp, isLoading: isLoadingSingUp} = useSignup();
  const {login, isLoading: isLoadingLogin} = useLogin();
  const {register, handleSubmit, setValue, reset} = useForm();
  const {googleAuth, isLoading} = useGoogleAuth();
  const {facebookAuth, isLoading: isLoadingFacebook} = useFacebookAuth();
  const active = (student && "student") || (instructor && "instructor");

  // useEffect(() => {
  //   const session = supabase.auth.session;
  //   if (session) {
  //     console.log("User details:", session.user);

  //     // If needed, you can capture the Google provider token here.
  //     const providerToken = session.provider_token;
  //     if (providerToken) {
  //       console.log("Provider Token:", providerToken);

  //       // Store this token appropriately based on your application's needs.
  //     }
  //   }
  // }, []);

  function onSubmitSignup({email, password, type, fullName, department}) {
    signUp(
      {email, password, type, fullName, department},
      {
        onSuccess: reset,
      }
    );
  }

  function onSubmitLogin({email, password}) {
    login(
      {email, password},
      {
        onSuccess: reset,
      }
    );
  }

  function handleGoogleAuth() {
    googleAuth();
  }

  function handleFacebookAuth() {
    facebookAuth();
  }

  const onSubmit = type === "login" ? onSubmitLogin : onSubmitSignup;

  return (
    <div>
      <div className='p-[30px]'>
        <Link to={"/"}>
          <span className='w-6 h-4 text-blue-600'>&#8592;</span>
        </Link>
      </div>
      <div className='flex flex-col gap-2 justify-center py-[50px]'>
        <div className='flex justify-center'>
          <img src='.././logos/brainbridgelogo.jpg' alt='logo' />
        </div>

        <div className='flex justify-center flex-col items-center gap-6 p-[30px] '>
          <div className='shadow-lg p-[30px] flex flex-col items-center gap-6 '>
            <div className='flex flex-col gap-8'>
              <h1
                className={
                  type === "login"
                    ? "text-xl text-gray-700 font-bold pl-[-10px] "
                    : "text-xl text-gray-700 pl-[35px] font-bold"
                }>
                {type === "login" ? "Sign in to your account" : "Sign up"}
              </h1>
              <div className='flex gap-4 '>
                <button
                  onClick={() => {
                    setInstructor(false);
                    setStudent(true);
                    setValue("type", "student");
                  }}
                  className={
                    student
                      ? "border-b-4 border-blue-500 transition-all duration-300'"
                      : "border-gray-600 border-b-4 transition-all duration-300'"
                  }>
                  Student
                </button>
                <button
                  onClick={() => {
                    setInstructor(true);
                    setStudent(false);
                    setValue("type", "instructor");
                  }}
                  className={
                    instructor
                      ? "border-b-4 border-blue-500  transition-all duration-300'"
                      : "border-gray-600 border-b-4 transition-all duration-300'"
                  }>
                  Instructor/Admin
                </button>
              </div>
            </div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className='flex flex-col gap-6'>
              {type === "signup" && (
                <div className='flex flex-col '>
                  <label className='pl-1 text-slate-500' htmlFor='fullname'>
                    Full Name
                  </label>

                  <input
                    className='border-2 py-2 px-4 rounded-md'
                    type='text'
                    placeholder='Enter your Full Name'
                    id='fullname'
                    {...register("fullName", {
                      required: "This field is required",
                    })}
                  />
                </div>
              )}
              {type === "signup" && (
                <div className='flex flex-col '>
                  <label className='pl-1 text-slate-500' htmlFor='department'>
                    Course
                  </label>

                  <input
                    className='border-2 py-2 px-4 rounded-md'
                    type='text'
                    placeholder='Enter your department'
                    id='department'
                    {...register("department", {
                      required: "This field is required",
                    })}
                  />
                </div>
              )}
              <div className='flex flex-col '>
                <label className='pl-1 text-slate-500' htmlFor='email'>
                  Email
                </label>

                <input
                  className='border-2 py-2 px-4 rounded-md'
                  type='email'
                  placeholder='Enter your email'
                  id='email'
                  {...register("email", {required: "This field is required"})}
                />
              </div>
              <div className='flex flex-col '>
                <label className='pl-1 text-slate-500' htmlFor='password'>
                  Password
                </label>

                <input
                  className='border-2 py-2 px-4 rounded-md mb-2'
                  type='password'
                  placeholder='Enter your password'
                  autoComplete='username'
                  id='password'
                  {...register("password", {
                    required: "This field is required",
                  })}
                />
                {type === "login" && (
                  <Link to={"/password-recovery"}>
                    <span className='text-sm text-blue-400 pl-2'>
                      Forgot Password?
                    </span>
                  </Link>
                )}
              </div>
              {type === "login" && (
                <div className='flex gap-3'>
                  <input className='mb-[-10px]' type='checkbox' />
                  <span className='mb-[-10px]'>Remember me</span>
                </div>
              )}

              <div>
                <input
                  type='hidden'
                  value={`${active}`}
                  {...register("type", {
                    required: "This field is required",
                  })}
                />
                <button className='border-1 px-[220px] bg-blue-700 rounded-md py-2 text-white'>
                  {type === "login" ? "Login" : "Create Account"}
                </button>
              </div>
              {type === "signup" && (
                <span className='text-sm'>
                  Already have an account?{" "}
                  <Link className=' text-blue-400 pl-2' to={"/login"}>
                    Sign In
                  </Link>
                </span>
              )}
              <p>
                --------------------------------or--------------------------------
              </p>
              <div className='flex flex-col gap-5'>
                <button
                  onClick={handleGoogleAuth}
                  className='border-[2px] border-blue-500 rounded-md'>
                  <div className='flex gap-[100px] items-center py-3 px-2'>
                    <img
                      className='w-[35px] h-[35px]'
                      src='.././Images/googleicon.png'
                      alt='google-logo'
                    />
                    <span className='text-blue-400'>Continue with google</span>
                  </div>
                </button>
                <button
                  onClick={handleFacebookAuth}
                  className='border-[2px] border-blue-500 rounded-md'>
                  <div className='flex gap-[100px] items-center py-3 px-2  '>
                    <img
                      className='w-[35px] h-[35px]'
                      src='.././Images/facebookicon.png'
                      alt='google-logo'
                    />
                    <span className='text-blue-400'>
                      Continue with facebook
                    </span>
                  </div>
                </button>
              </div>
              <p className='text-center text-blue-400'>
                &copy; 2023 Brainbridge. All rights reserved
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;
