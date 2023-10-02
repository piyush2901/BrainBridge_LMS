import {useSingOut} from "../features/authentication/useSingout";

function Dashboard() {
  const {singOut, isLoading: isLoadingSingOut} = useSingOut();

  function handleSingOut() {
    singOut();
  }
  return (
    <div>
      <div className='py-3 px-6'>
        <button
          onClick={handleSingOut}
          className='border-2 py-2 px-4 border-black'>
          Logout
        </button>
      </div>

      <h1 className='text-center'>Dashboard</h1>
    </div>
  );
}

export default Dashboard;
