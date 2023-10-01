import {Link} from "react-router-dom";

function LandingPage() {
  return (
    <div className='h-screen'>
      <nav className='flex gap-[1000px] items-center pr-[200px] shadow-sm'>
        <img src='.././logos/brainbridgelogo.jpg' alt='logo' />
        <div className='flex gap-10'>
          <Link to={"login"}>
            <button className='px-8 py-2 bg-red-100 rounded-md text-red-600'>
              Login
            </button>
          </Link>
          <Link to={"signup"}>
            <button className='px-6 py-2 bg-red-500 rounded-md text-white'>
              Sign Up
            </button>
          </Link>
        </div>
      </nav>
      <main className='pl-[150px] py-[150px] flex gap-[130px] '>
        <div className='flex flex-col gap-[35px]'>
          <h1 className='leading-[120px] text-[100px] text-gray-700'>
            <span className='text-red-600'>Brain Bridge</span>
            <br /> is the one stop <br />
            <span className='leading-[50px]'>for all students</span>
          </h1>
          <p className='text-gray-600 leading-[30px]'>
            Get access to your academic progress, course modules, study <br />
            material and the latest announcement on BrainBridge
          </p>
          <Link>
            <button className='px-6 py-2 bg-red-500 rounded-md text-white '>
              Get started
            </button>
          </Link>
        </div>
        <div>
          <div className='h-[600px] w-[600px] bg-gradient-to-br from-red-700 to-red-50 rounded-full relative'>
            <img
              className='w-[1400px] h-[400px] absolute top-[90px] left-[90px] rounded-md opacity-60'
              src='.././Images/landing-page.png'
              alt='landingPage'
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default LandingPage;
