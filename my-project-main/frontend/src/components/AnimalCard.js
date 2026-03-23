import React from 'react';
import { Link } from 'react-router-dom';

export default function AnimalCard({animal}){
  return (
    <div className="animal-card">
      <img src={animal.image_url} alt={animal.name} />
      <h3>{animal.name}</h3>
      <p>{animal.species}</p>
      <Link to={`/animal/${animal.id}`}>View</Link>
    </div>
  );
}
