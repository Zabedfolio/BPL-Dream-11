import { Suspense, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'
import Navbar from './components/NavBar/Navbar'
import Players from './components/players/Players';
import Banner from './components/HomePage/Banner/Banner';

const fetchPlayer = async () => {
  const res = await fetch("/data.json")
  return res.json();
}

function App() {

  const playersPromise = fetchPlayer();

  const [coin, setCoin] = useState(5000000)

  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players>
      </Suspense>

      {/* toastify */}
      <ToastContainer />

    </>
  )
}

export default App
