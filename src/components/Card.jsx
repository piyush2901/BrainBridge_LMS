import React from 'react';
import ProgressBar from './Progressbar';

const Card = ({ title,percentage, imageUrl }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover rounded-t-lg" />
      <div className='flex place-content-between pt-2'><p className='text-xs text-gray-600 px-2'>{title}</p>
      <p className='text-xs px-2 text-gary-500'>12 Sections|2 Assessments</p></div>
    
      <div className="p-3">
      <ProgressBar value={percentage} maxValue={100} />
        </div>
    <div className='grid justify-items-end pb-2 px-2'>
        <a href='/courses'>
        <p className='text-xs text-violet-600 '>Continue Learning</p>
        </a>
        
    </div>
    </div>
  );
};

export default Card;