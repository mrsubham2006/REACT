import { useState } from 'react'
import './App.css'
import Usercard from './Components/Usercard.jsx'                 
import subham from './assets/subham.jpeg'
import raj from './assets/raj.jpeg'
import raju from './assets/raju.jpeg'
import aman from './assets/aman.jpeg'
import ankit from './assets/ankit.jpeg'

function App() {

  return (
   <div className='container'>
    <Usercard name="Subham"  desc="Description for subham" image={subham}  />
    <Usercard name="Raj"  desc="Description for raj" image={raj}  />
    <Usercard name="Raju"  desc="Description for raju" image={raju}  />
    <Usercard name="Aman"  desc="Description for aman" image={aman}  />
    <Usercard name="Ankit"  desc="Description for ankit" image={ankit}  />


   </div>
  )
}

export default App
