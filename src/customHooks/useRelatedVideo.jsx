// import { useEffect, useState } from "react"
// import { getRelatedVideoByIdUrl } from "../utils/constants";
// import { useSearchParams } from "react-router-dom";

// const useRelatedVideo = ()=>{

//     const [videos,setVideos] = useState([]);
//     const [loading,setLoading] = useState(true);
//     const [searchParams] = useSearchParams();

//     const videoId = searchParams.get("v");
//     console.log("video id ", videoId)


//     useEffect(()=>{
//         const fetchRelatedVideos = async() => {

//             try{
//                 if (!videoId) return;
//                 const response = await fetch(getRelatedVideoByIdUrl(videoId));
//                 const data = await response.json();
//                 console.log("Fetched related data:", data)
//                 setVideos(data?.items);

//             }catch(err){
//                 console.log('error while fetcing the related videos',err);
//             }finally{
//                 setLoading(false)
//             }

//         }
//         fetchRelatedVideos();

//     },[videoId])

    

//     return {videos, videoId, loading}
// }
// export default useRelatedVideo;

import { useEffect, useState } from "react";
import { getRelatedVideoByIdUrl } from "../utils/constants";
import { useSearchParams } from "react-router-dom";

const useRelatedVideo = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const videoId = searchParams.get("v");

  useEffect(() => {
    const fetchRelatedVideos = async () => {
      if (!videoId) {
        console.warn("Missing videoId");
        setLoading(false);
        return;
      }

      try {
        const url = getRelatedVideoByIdUrl(videoId);
        console.log("Fetching related videos from:", url);

        const response = await fetch(url);
        const data = await response.json();

        if (data?.items) {
          setVideos(data.items);
        } else {
          console.warn("No related videos returned", data);
          setVideos([]);
        }
      } catch (err) {
        console.error("Error fetching related videos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedVideos();
  }, [videoId]);

  return { videos, videoId, loading };
};

export default useRelatedVideo;
