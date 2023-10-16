import { Link } from "react-router-dom"
import {BiSolidMessageDetail } from "react-icons/bi"
import {PiNotePencilLight } from "react-icons/pi"
import React, { useState } from 'react';
// import Courses from "./Courses";
import Card from "../components/Card";

function Settings() {
  const cardData = [
    {
      title: 'Databases',
      percentage: 78,
      imageUrl: 'https://via.placeholder.com/300x200',
    },
    {
      title: 'Software Engineering',
      percentage: 100,
      imageUrl: 'https://via.placeholder.com/300x200',
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
    {
      title: 'Applied Algorithms',
      percentage: 30,
      imageUrl: 'https://via.placeholder.com/300x200',
      
    },
  ];
  const [showAllCards, setShowAllCards] = useState(false);

  const toggleShowCards = () => {
    setShowAllCards(!showAllCards);
  };
  return (

    <div  > 
        <h2 className="text-lg font-semibold pb-2"> Welcome ! </h2>
        <h1><p className="text-gray-600 ">This panel let’s you manage courses and it’s content. Here’s the summary for all of the courses taught in your institution. You can view detailed information by clicking on one of these.</p></h1>
        <div className="flex space-x-5">
        <div className="place-content-center content-between">
          <div className="grid grid-cols-1 gap-3 box-border bg-gray shadow-md ml-5 h-auto w-full m-10 b-4 pl-2 pr-10 mx-5">
            <div className="min-content-screen p-4">
              <h1 className="text-2xl font-bold mb-4">My Courses</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 w-full">
                {showAllCards
                  ? cardData.map((card, index) => (
                      <Card
                        key={index}
                        title={card.title}
                        percentage={card.percentage}
                        imageUrl={card.imageUrl}
                      />
                    ))
                  : cardData.slice(0, 3).map((card, index) => (
                      <Card
                        key={index}
                        title={card.title}
                        percentage={card.percentage}
                        imageUrl={card.imageUrl}
                      />
                    ))}
              </div>
              {cardData.length > 3 && (
                <button onClick={toggleShowCards} className="text-blue-500 cursor-pointer">
                  {showAllCards ? 'View Less' : 'View More'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    <div className="flex  ">
      <div className="box-border bg-gray shadow-md  h-[200px] w-1/2">
        <div className="flex">
        <div className="flex text-lg font-semibold pb-2 w-1/2 text-gray-600">
         <BiSolidMessageDetail className="w-5 h-5 text-gray-500 ml-5 mt-4 mr-4" style={{alignItems:"center"}}/>
          <p className="mt-3  ">Make Announcements</p>
         </div>
         </div>
         
       <h1> <p className="flex text-md text-gray-500 ml-5"> Here’s some example text that may answer an FAQ or give the user some helpful advice.</p></h1>
       <div className="pt-5 pl-5 ">
      

      <Link to="/" className="text-white">
  <button className="bg-blue-500 px-4 py-2 rounded-md shadow-md">
    Get Started
  </button>
</Link>
      </div>
      </div>
      <div className="box-border bg-gray shadow-md  h-[200px] w-1/2">
        <div className="flex">
        <div className="flex text-lg font-semibold pb-2 w-1/2 text-gray-600">
         <PiNotePencilLight className="w-5 h-5 text-gray-500 ml-5 mt-4 mr-4" style={{alignItems:"center"}}/>
          <p className="mt-3  ">Create Announcements</p>
         </div>
         </div>
         <h1> <p className="flex text-md text-gray-500 ml-5"> Here’s some example text that may answer an FAQ or give the user some helpful advice.</p></h1>
         <div className="pt-5 pl-5 ">
      

          <Link to="/" className="text-white">
      <button className="bg-blue-500 px-4 py-2 rounded-md shadow-md">
        Get Started
      </button>
    </Link>
          </div>
      </div>
    </div>
    </div>
   
   
    
         
         
        


  )
}

export default Settings;
