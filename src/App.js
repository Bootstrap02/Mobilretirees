
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import About from './Pages/About';
import Community from './Pages/Community';
import Spotlight from './Pages/Spotlight';
import { Dues } from './Pages/Dues';
import DuesPayment from './Pages/DuesPayment';
import Notifications from './Pages/Notifications';
import Messages from './Pages/Messages';
import {Signup, Signin, ForgotPassword, ResetPassword} from './Pages/Signup';
import Benefits from './Pages/Benefits'
import  NewsEvents from './Pages/NewsEvents';
import  News from './Pages/News';
import Dashboard from './Pages/Dashboard';
import Documents from './Pages/Documents';
import Elections from './Pages/Elections';
import CastVote from './Pages/CastVote';
import Resources from './Pages/Resources';
import Profile from "./Pages/Profile";
import Support from "./Pages/Support";
import Comingsoon from "./Pages/Comingsoon";
import Firstpage from "./Pages/Firstpage";
// import { VotingDashboard, ResultsPage } from "./Pages/Elections";
import Faqs from "./Pages/FAQuestions/Faqs";
import Privacy from "./Pages/Privacy";
import Terms from "./Pages/Terms";


function App() {
 
  return (
    <>
    
    <BrowserRouter>
    <Routes>
<Route path="/" element={<Firstpage />} />
<Route path='/profile/:id' element={<Profile />} />
<Route path='/dashboard/:id' element={<Dashboard />} />
 <Route path='/documents' element={<Documents />} />
<Route path='/elections/:id' element={<Elections />} />
<Route path='/elections/cast' element={<CastVote />} />
        <Route path='/newsevents' element={<NewsEvents /> }/>
        <Route path='/news/:id' element={<News /> }/>
        <Route path='/resources' element= {<Resources /> }/>          
        <Route path='/signup' element= {<Signup /> }/>
        <Route path='/signin' element= {<Signin /> }/>
        <Route path='/forgotpassword' element= {<ForgotPassword /> }/>
        <Route path='/resetpassword/:token' element= {<ResetPassword /> }/>
        {/* Old emailed payment links (/payment/:id) land on the new flat dues page */}
        <Route path='/payment/:id' element= {<Navigate to='/duespayment' replace /> }/>
        <Route path='/about' element= {<About /> }/>
        <Route path='/community' element= {<Community /> }/>
        <Route path='/spotlight' element= {<Spotlight /> }/>
        <Route path='/dues' element= {<Dues /> }/>
        <Route path='/duespayment' element= {<DuesPayment /> }/>
        <Route path='/duespayment/:id' element= {<Navigate to='/duespayment' replace /> }/>
        <Route path='/notifications/:id' element= {<Notifications /> }/>
        <Route path='/messages' element= {<Messages /> }/>
        <Route path='/support' element= {<Support /> }/>
        <Route path='/benefits' element= {<Benefits /> }/>
        <Route path='/comingsoon' element= {<Comingsoon /> }/>
        {/* <Route path='/voting/:id' element= {<VotingDashboard /> }/> */}
        {/* <Route path='/voting' element= {<VotingDashboard /> }/> */}
        {/* <Route path='/electionresults/:id' element= {<ResultsPage /> }/>
        <Route path='/electionresults' element= {<ResultsPage /> }/> */}
        <Route path='/faqs' element= {<Faqs /> }/>
        <Route path='/privacy' element= {<Privacy /> }/>
        <Route path='/terms' element= {<Terms /> }/>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
