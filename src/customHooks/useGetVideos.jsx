import { useEffect, useState } from "react"
import { YOUTUBE_VIDEO_API } from "../utils/constants";

const useGetVideos=()=>{

    const [videos,setVideos] = useState([]);
    const [loading,setLoading] = useState(true)
    const [firstVideos,setFirstVideos] = useState({})
    

   const fetchVideos = async()=>{

    try{
        const response = await fetch(YOUTUBE_VIDEO_API);
        const data = await response.json();
        setVideos(data?.items)
        setFirstVideos(data?.items[0])
    }catch(err){
        console.log("error while fetching the videos", err)
    }finally{
        setLoading(false)
    }



   }
   useEffect(()=>{fetchVideos()},[])
return {videos , firstVideos, loading};

}
export default useGetVideos;