import { Link } from "react-router-dom";


const VideoCard = ({ info }) => {
  if (!info) return null; // ✅ prevents crash

 // const { snippet, statistics, id:rawId } = info;
 const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails, publishedAt } = snippet;
  const { viewCount } = statistics;

  
  return (
    //<Link to={`/watch?v=${id}`} className="block w-full">
    <div className="p-3 m-2 w-72 shadow-lg cursor-pointer hover:shadow-2xl">
      <img className="rounded-lg" src={thumbnails?.medium?.url} alt="video thumbnail" />
      <ul>
        <li className="font-bold">{title}</li>
        <li>{channelTitle}</li>
        <li>{viewCount} views</li>
        <li>{new Date(publishedAt).toLocaleDateString()}</li>
      </ul>
    </div>
    //</Link>
  );
};
export default VideoCard;