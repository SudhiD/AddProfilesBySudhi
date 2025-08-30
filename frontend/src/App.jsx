import { useState,useEffect } from 'react'
import {BrowserRouter,Routes, Route} from "react-router-dom"
import Profile from './Profile/Profile';
import Post from './Post/Post';
import Nav from './Nav/Nav';
import './App.css'

function App() {
  const [profile, setProfile] = useState([])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/list/")
      .then((res) => res.json())
      .then((data) => setProfile(data.candidates)) // <-- fix here
      .catch((err) => console.log(err));
  }, []);

console.log(profile)
  return (
    <div className='container'>
       <BrowserRouter>
        <Nav/>
         <Routes>
           <Route path="/list" element={<Profile profile={profile}/>}/>
           <Route path="/" element={<Post />} />
         </Routes>
        </BrowserRouter>
    </div>
  );
}

  /*useEffect(()=>{
    fetchBooks();
  },[]);

  const fetchBooks = async () => {
    try{
      const response = await fetch("http://127.0.0.1:8000/api/resume/");
      const data = await response.json();
      setProfile(data);
    } catch(err) {
      console.log(err);
    }
    console.log(profile)
  }


  return (
    <>
    </>
  )
}

export default App
*/
export default App