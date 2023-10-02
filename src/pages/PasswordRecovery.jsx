import {useForm} from "react-hook-form";
import {usePasswordRecovery} from "../features/authentication/usePasswordRecovery";
import {passwordReset} from "../services/apiAuth";

function PasswordRecovery() {
  const {register, handleSubmit, reset} = useForm();

  const {passwordRecovery, isLoading} = usePasswordRecovery();

  function onSubmit({email}) {
    passwordRecovery(email);
  }

  return (
    <div className='flex items-center justify-center py-[200px]'>
      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
        <h1 className='text-2xl font-bold px-[75px]'>Forgot Password</h1>
        <p>Please enter the email address to get the reset link:</p>
        <input
          type='email'
          className='w-[400px] px-2 py-4 rounded-lg border-black border-2'
          placeholder='Enter your email'
          {...register("email", {required: "This field is required"})}
        />
        <button className='px-4 py-2 border-black border-1 bg-blue-600 text-white rounded-md'>
          Submit
        </button>
      </form>
    </div>
  );
}

export default PasswordRecovery;
