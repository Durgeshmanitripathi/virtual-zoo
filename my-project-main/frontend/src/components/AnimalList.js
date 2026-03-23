import React from 'react';
import AnimalCard from './AnimalCard';

export default function AnimalList({animals}){
  return (
    <div className="animal-list">
      {animals.map(a => <AnimalCard key={a.id} animal={a} />)}
    </div>
  );
}
