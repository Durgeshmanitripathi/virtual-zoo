import React, {useEffect, useState} from 'react';
import API from '../api';
import AnimalList from '../components/AnimalList';

export default function Home(){
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    API.get('/animals')
      .then(res=> setAnimals(res.data))
      .catch(err=> console.error(err))
      .finally(()=> setLoading(false));
  },[]);

  return (
    <div>
      <h2>Animals</h2>
      {loading ? <p>Loading…</p> : <AnimalList animals={animals} />}
    </div>
  );
}
