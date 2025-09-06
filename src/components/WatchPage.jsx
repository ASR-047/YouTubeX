import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import { getVideoByIdUrl} from "../utils/constants";
import Comments from "./Comments";
import LiveChat from "./LiveChat";
import RightSideBar from "./RigthSideBar";

const WatchPage = ()=>{

     const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const [videoDetails,setVideosDetails] = useState(null)
    const accessToken = useSelector((store)=> store.user.accessToken);
    const liveChatId = videoDetails?.liveStreamingDetails?.activeLiveChatId;
    

    const videoId = searchParams.get("v");


useEffect(() => {
  dispatch(closeMenu());
}, []);
   
    useEffect(() => {
  if (videoId) {
    getVideoDetails();
  }
}, [videoId]);


    const getVideoDetails = async()=>{

        const response = await fetch(getVideoByIdUrl(videoId));

        const data = await response.json();
        // console.log(data)
        // console.log("Video data:", data); 
        
        setVideosDetails(data?.items[0])
        //const video = data?.items[0];
  //console.log("Video Data:", video);
  // console.log("Live Chat ID:", video?.liveStreamingDetails?.activeLiveChatId);
  
        
    }

    if (!videoDetails) return <div>Loading...</div>;

    const { snippet, statistics } = videoDetails;
  const { title, channelTitle} = snippet;
  const { viewCount, likeCount } = statistics;


    return(
      <div className="flex flex-row">
    <div className="p-5 w-full">
      
      <div className="flex border border-gray-200 rounded-lg shadow-lg mb-5 ">
      <div>
      <iframe
        className="aspect-video"
        width="1200"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        
        allowFullScreen
      ></iframe>
     
     
  </div>{ liveChatId && accessToken && (
  <div className="ml-2 border-l border-gray-200 pl-2 bg-slate-200 w-full max-w-[350px]">
    <LiveChat liveChatId={liveChatId} accessToken={accessToken}/>
  </div>)}
  </div>
      <h1 className="text-xl font-bold mt-2">{title}</h1>
      <p className="text-gray-600">By {channelTitle}</p>
      <p className="text-gray-600">{viewCount} views • {likeCount} likes</p>
      <div>
     <Comments videoId={videoId} />
     </div>
    </div>
     <RightSideBar/>
     </div>
    )
}
export default WatchPage;