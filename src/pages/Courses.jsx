import React from 'react';
import Card from '../components/Card';

function Courses() {
    
    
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
  return (

    <div className=" min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">My Courses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 w-full">
          {cardData.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              percentage={card.percentage}
              imageUrl={card.imageUrl}
            />
          ))}
        </div>
    </div>
        
      );
    };
    

export default Courses;
