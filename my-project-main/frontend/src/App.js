import React from 'react';
import './styles.css';
import AnimalList from './AnimalList';

const sampleAnimals = [
  {id:1,name:'Lion',species:'Panthera leo',image_url:'/images/lion.jpg',description:'King of the Jungle',habitat:'Savannah',diet:'Carnivore'},
  {id:2,name:'Elephant',species:'Loxodonta',image_url:'/images/elephant.jpg',description:'Largest land animal',habitat:'Forest',diet:'Herbivore'},
  {id:3,name:'Penguin',species:'Spheniscidae',image_url:'/images/penguin.jpg',description:'Flightless bird',habitat:'Antarctica',diet:'Carnivore'}
];

export default function App(){
  return (<div className='container'>
    <h1>Virtual Zoo</h1>
    <AnimalList animals={sampleAnimals} />
  </div>);
}