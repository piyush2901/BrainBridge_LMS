import {useState} from "react";
import {useForm} from "react-hook-form";
import {Link} from "react-router-dom";

function UpdateCredentials() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const {handleSubmit, register, reset} = useForm();
  return (
    <div className='flex items-center justify-center py-[200px]'>
      <form className='flex flex-col gap-6 shadow-lg p-[40px]'>
        <h1 className='text-2xl font-bold px-[120px] text-blue-500 mb-5'>
          Reset your Credentials
        </h1>
        <div className='flex gap-[62px]'>
          <label className='text-xl'>Email:</label>
          <input
            className='border-2 border-black py-2 px-4 rounded-lg w-[300px]'
            type='email'
            placeholder='Enter your new email'></input>
        </div>
        <div className='flex gap-6'>
          <label className='text-xl'>Password:</label>
          <input
            className='border-2 border-black py-2 px-4 rounded-lg w-[300px]'
            type='password'
            placeholder='Enter your new password'
            autoComplete='password'></input>
        </div>
        <Link to={"/login"}>
          <button className='border-black border-1 py-2 px-4 bg-blue-600 text-white rounded-lg w-[450px]'>
            Update account
          </button>
        </Link>
      </form>
    </div>
  );
}

export default UpdateCredentials;
