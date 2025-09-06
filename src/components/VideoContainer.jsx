//import { useEffect, useState } from "react";
import { YOUTUBE_VIDEO_API } from "../utils/constants";
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";
import VideoCardSkeleton from "./VideoCardSkeleton";
import useGetVideos from "../customHooks/useGetVideos";

const VideoContainer = () => {
//   const [videos, setVideos] = useState([]);


//   useEffect(() => {
//     getVideos();
//   }, []);

//   const getVideos = async () => {
//     try {
//       const response = await fetch(YOUTUBE_VIDEO_API);

//       const data = await response.json();
//       console.log(data.items);
//       setVideos(data.items);
//     } catch (err) {
//       console.log("error while fetching the videos", err);
//     } finally {
//       setLoading(false);
//     }
//   };
const {videos,loading} = useGetVideos();
  return (
    <div className="flex flex-wrap ">
      {loading
        ? Array(12)
            .fill(0)
            .map((s, index) => <VideoCardSkeleton key={index} />)
        : videos?.map((video) => (
            <Link to={`/watch?v=${video.id}`} key={video.id}>
              <VideoCard info={video} />
            </Link>
          ))}
    </div>
  );
};

export default VideoContainer;
