
// import VideoCardSkeleton from "./VideoCardSkeleton";
// import { Link } from "react-router-dom";
// import withNormalizedVideoInfo from "../HOC/withNoramalizedVideoInfo";
// import SimpleVideoCard from "./SimpleVideoCard";

// import useRelatedVideo from "../customHooks/useRelatedVideo";



// const EnhancedVideoCard = withNormalizedVideoInfo(SimpleVideoCard);
// const RightSideBar = () => {
//   const { videos, loading } = useRelatedVideo();
//   //console.log(videos)

//   return (
//     <div className="border flex flex-col w-full">
//       {loading || !Array.isArray(videos)
//         ? Array(12)
//             .fill(0)
//             .map((s, index) => <VideoCardSkeleton key={index} />)
//         : videos.map((video) => ( <Link to={`/watch?v=${video?.id?.videoId}`} key={video?.id?.videoId}><EnhancedVideoCard info={video}  /></Link>))}
//     </div>
//   );
// };

// export default RightSideBar;

// import VideoCardSkeleton from "./VideoCardSkeleton";
// import { Link } from "react-router-dom";
// import withNormalizedVideoInfo from "../HOC/withNoramalizedVideoInfo";
// import SimpleVideoCard from "./SimpleVideoCard";
// import useRelatedVideo from "../customHooks/useRelatedVideo";

// const EnhancedVideoCard = withNormalizedVideoInfo(SimpleVideoCard);

// const RightSideBar = () => {
//   const { videos, loading } = useRelatedVideo();
//   console.log(videos)

//   return (
//     <div className="border flex flex-col w-full">
//       {loading || !Array.isArray(videos)
//         ? Array(12)
//             .fill(0)
//             .map((_, index) => <VideoCardSkeleton key={index} />)
//         : videos.map((video) => (
//             <Link to={`/watch?v=${video?.id?.videoId}`} key={video?.id?.videoId}>
//               <EnhancedVideoCard info={video} />
//             </Link>
//           ))}
//     </div>
//   );
// };

// export default RightSideBar;


import VideoCard from "./VideoCard";
import VideoCardSkeleton from "./VideoCardSkeleton";
import { Link } from "react-router-dom";
import withNormalizedVideoInfo from "../HOC/withNoramalizedVideoInfo";
import SimpleVideoCard from "./SimpleVideoCard";
import useGetVideos from "../customHooks/useGetVideos";

const EnhancedVideoCard = withNormalizedVideoInfo(SimpleVideoCard);

const RightSideBar = () => {
  const { videos, loading } = useGetVideos();

  return (
      <div className=" flex flex-col w-full">
      {loading
        ? Array(12)
            .fill(0)
            .map((_, index) => <VideoCardSkeleton key={index} />)
        : videos.map((video) => {
            const { id, snippet, statistics } = video;
            const { title, channelTitle, publishedAt } = snippet;
            const { viewCount } = statistics || {};

            return (
              <Link to={`/watch?v=${id}`} key={id} className="flex gap-3 m-2">
                <EnhancedVideoCard info={video} />
                <div className="flex flex-col justify-between">
                  <h3 className="font-semibold text-sm line-clamp-2 m-3">{title}</h3>
                  <p className="text-xs text-gray-600">{channelTitle}</p>
                  <div className="text-xs text-gray-500">
                    <span>{Number(viewCount).toLocaleString()} views</span>
                    <span className="ml-2">{new Date(publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            );
          })}
    </div>
  );
};

export default RightSideBar;

