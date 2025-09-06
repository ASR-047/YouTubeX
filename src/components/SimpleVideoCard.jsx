import { Link } from "react-router-dom";


const SimpleVideoCard = ({ info }) => {
  if (!info) return null; // ✅ prevents crash

  //console.log(info)

 const { snippet } = info;
  const {  thumbnails} = snippet;
//   const { viewCount } = statistics;

  
  return (
   
    <div className="min-w-[120px] max-w-[240px] h-[160px] overflow-hidden shadow-lg cursor-pointer hover:shadow-2xl">
      <img className="rounded-lg" src={thumbnails?.medium?.url} alt="video thumbnail" />

      
    </div>
    //</Link>
  );
};
export default SimpleVideoCard;