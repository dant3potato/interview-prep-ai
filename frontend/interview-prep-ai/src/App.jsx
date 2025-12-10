import React from 'react'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import {Toaster} from "react-hot-toast";



import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Home/Dashboard';
import InterviewPrep from './pages/InterviewPrep/InterviewPrep';

const App =() =>{
  return(
    <div className=''>
      <Router>
        <Routes>
          <Route path='/' element={<LandingPage></LandingPage>}></Route>
          
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/interview-prep/:sessionId' element={<InterviewPrep></InterviewPrep>}></Route>
        </Routes>
      </Router>
      <Toaster
      toastOptions={{
        className:"",
        style:{
          fontSize:"13px",
        }
      }}></Toaster>
    </div>
  )
}
export default App