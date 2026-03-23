import React from 'react';
export default function AnimalList({animals}){
  return (<div className='animal-grid'>{animals.map(a=>(
    <div className='animal-card' key={a.id}>
      <img src={a.image_url} alt={a.name}/>
      <h3>{a.name}</h3>
      <p>{a.species}</p>
      <p>{a.description}</p>
    </div>
  ))}</div>);
}