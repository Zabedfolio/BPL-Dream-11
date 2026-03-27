import { Suspense, useState } from 'react';
import './App.css'
import Navbar from './components/NavBar/Navbar'
import Players from './components/players/Players';

const fetchPlayer = async () => {
  const res = await fetch("/data.json")
  return res.json();
}

function App() {

  const playersPromise = fetchPlayer();

  const[coin,setCoin]=useState(5000000)

  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players>
      </Suspense>

    </>
  )
}

export default App
