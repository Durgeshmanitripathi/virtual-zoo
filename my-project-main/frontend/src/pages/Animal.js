import React, {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import API from '../api';

export default function Animal(){
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);

  useEffect(()=>{
    API.get(`/animals/${id}`)
      .then(res=> setAnimal(res.data))
      .catch(err=> console.error(err));
  },[id]);

  if(!animal) return <p>Loading…</p>;

  return (
    <div>
      <h2>{animal.name}</h2>
      <img src={animal.image_url} alt={animal.name} style={{maxWidth: '400px'}} />
      <p><strong>Species:</strong> {animal.species}</p>
      <p>{animal.description}</p>
      <p><strong>Habitat:</strong> {animal.habitat}</p>
      <p><strong>Diet:</strong> {animal.diet}</p>
    </div>
  );
}
