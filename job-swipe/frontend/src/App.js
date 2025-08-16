import './App.css';
import Router from './components/Router';
import { themeGet } from './components/Darkmode';
import { useEffect } from 'react';


function App() {
  console.log(localStorage.getItem('theme'));

  useEffect(() => {
    themeGet();
  })



  return(
    <>
      <Router /> 
    </>
  )
}

export default App;
