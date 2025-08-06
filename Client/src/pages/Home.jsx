import React, { useState } from 'react';
import { IoLogoYoutube } from "react-icons/io";
import { MdFormatLineSpacing } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { RiSignalTowerLine } from "react-icons/ri";
import { videos } from '../assets/data/data';
import { AiFillHome } from "react-icons/ai";
import { SiYoutubeshorts } from "react-icons/si";
import { MdOutlineSubscriptions } from "react-icons/md";
import { IoHappyOutline } from "react-icons/io5";
import { GrHistory } from "react-icons/gr";
import Register from '../components/Register';

export default function Home() {
  const [searchText, setSearchText]=useState("");
  const [videoss, setVideoss]=useState(videos);
  const [isClicked, setClick] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  function openModal() {
    setIsVisible(true);
  }

  function closeModal() {
    setIsVisible(false);
  }
 
  function handleSearch(){
  const filteredVideos =videos.filter(video=>video.title.toLowerCase().includes(searchText.toLowerCase()));
  setVideoss(filteredVideos);
  }

  return (
    <div className='youtube'>
      <header>
        <h1><u>YouTube Clone</u></h1>
        {/* Add search bar, filters, user profile or sign-in button */}
        <span className='inp'><input type="text" className='inps' onChange={(e)=>{setSearchText(e.target.value)}}/><span className='inp2' onClick={handleSearch}><CiSearch/></span></span>
        <span className='Sign' onClick={openModal}><RiSignalTowerLine/>Register</span>
      </header>

      <aside>
        {/* Static sidebar for navigation */}
        <span onClick={()=>setClick(!isClicked)}>< MdFormatLineSpacing/></span>&nbsp;&nbsp;
        <span><b>Youtube</b><IoLogoYoutube/></span><br/>
        {isClicked&&<Aside1/>}
        {!isClicked&&<Aside2/>}
      </aside>

      <main>
        {/* Grid of video thumbnails */}
        <h2>Recommended Videos</h2>
        <div className="youvideos">
        {
          videoss.map((video)=>{
           return(
              <div  key={video.videoId}>
            <p>{video.title}</p>
            <iframe
              width="300"
              height="200"
              src={`${video.videoUrl}?autoplay=0`}
              title={video.title}
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <p>{video.description}</p>
            <p>{video.channelId}</p>
            <p>{video.views}, {video.likes}, {video.dislikes}</p>
            <h3>{video.comments}</h3>
            </div>
          )})
        }
       </div> 
      </main>
      <Register isVisible={isVisible} onClose={closeModal}/>
    </div>
  );
}
function Aside1(){
return(
  <>
   <AiFillHome/>
  <span>Home</span><br/>
  <SiYoutubeshorts/>
  <span>Shorts</span><br/>
  <MdOutlineSubscriptions/>
  <span>Subscriptions</span><br/>
  <IoHappyOutline/>
  <span>You</span><br/>
  <GrHistory/>
  <span>History</span>
  </>
)
}
function Aside2(){
return(
  <>
  <AiFillHome/>
  <p>Home</p><br/>
  <SiYoutubeshorts/>
  <p>Shorts</p><br/>
  <MdOutlineSubscriptions/>
  <p>Subscriptions</p><br/>
  <IoHappyOutline/>
  <p>You</p><br/>
  <GrHistory/>
  <p>History</p>
  </>
)
}