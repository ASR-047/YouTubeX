// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useLocation } from "react-router-dom";
// import { getSEARCH_API, getSuggestionVideoByIdUrl} from "../utils/constants";
// import { cacheSearchResults } from "../utils/searchSlice";
// import withNormalizedVideoInfo from "../HOC/withNoramalizedVideoInfo";
// import VideoCard from "./VideoCard";
// const EnhancedVideoCard = withNormalizedVideoInfo(VideoCard);
// const SearchSuggestionPage = () => {
//   const location = useLocation(); // useLocation is used to read the query which is sent from the  search button inside the header comoponent
//   const query = new URLSearchParams(location.search).get("q");
//   const searchCache = useSelector((store) => store.search);
//   const dispatch = useDispatch();

//   const [searchResult, setSearchResult] = useState([]);

//   const getSearchResult = async (q) => {
//     try {
//         //basic search result
//       const response = await fetch(getSEARCH_API(query));
//       const data = await response.json();
//       const searchItems = data?.items || [];
      

//       //filter out channelIds/playlists
//       const videoIds = searchItems.map((item)=>item?.id?.videoId).filter(Boolean) //removes null/undefined

//       if(videoIds.length === 0){
//         setSearchResult([]);
//         return;
//       }

//       //Fetch full video details using `/videos` endpoint
//       const detailRes = await fetch(getSuggestionVideoByIdUrl(videoIds));
//       const videoDetails = await detailRes.json();
//         setSearchResult(videoDetails?.items || []);
        
//       dispatch(cacheSearchResults({ [q]: videoDetails?.items }));
      

//     } catch (err) {
//       console.log("Error fetching search results:", err);
//     }
//   };
// console.log(searchResult)
//   useEffect(() => {
//     if (!query) return;
//     if (searchCache[query]) {
//       setSearchResult(searchCache[query]);
//     } else {
//       getSearchResult(query);
//     }
//   }, [query]);

// const firstResult = searchResult[0] || {};
//   const {snippet={} ,statistics={}} = firstResult;

//   const {publishedAt, description, channelTitle,title} = snippet;

//   const {viewCount} = statistics;

//   return (
//     <div className="p-4 ">
//       <h1 className="text-2xl font-bold mb-4">
//         Search Results for: <span className="text-blue-600">{query}</span>
//       </h1>
//  <div className="grid grid-cols-1 gap-4 ">
//     {searchResult.length === 0 ? (<p>No Result Found</p>): (
//         searchResult.map((res)=>(<Link key={res.id} to={`/watch?v=${typeof res.id === "string" ? res.id : res.id?.videoId}`}><EnhancedVideoCard info={res} /></Link>))
//     )}

//  </div>
//  <div>
//  <h1>{title}</h1>
//  <div><span>{viewCount} view</span>
//  <span>{new Date(publishedAt).toLocaleDateString()}</span></div>
//  <span>{channelTitle}</span>
//  <p className="truncate max-w-2xl">{description}</p>
 
// </div>
     
//     </div>
//   );
// };

// export default SearchSuggestionPage;
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { getSEARCH_API, getSuggestionVideoByIdUrl } from "../utils/constants";
import { cacheSearchResults } from "../utils/searchSlice";
import withNormalizedVideoInfo from "../HOC/withNoramalizedVideoInfo";
import VideoCard from "./VideoCard";

const EnhancedVideoCard = withNormalizedVideoInfo(VideoCard);

const SearchSuggestionPage = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");
  const searchCache = useSelector((store) => store.search);
  const dispatch = useDispatch();

  const [searchResult, setSearchResult] = useState([]);

  const getSearchResult = async (q) => {
    try {
      const response = await fetch(getSEARCH_API(query));
      const data = await response.json();
      const searchItems = data?.items || [];

      const videoIds = searchItems.map((item) => item?.id?.videoId).filter(Boolean);

      if (videoIds.length === 0) {
        setSearchResult([]);
        return;
      }

      const detailRes = await fetch(getSuggestionVideoByIdUrl(videoIds));
      const videoDetails = await detailRes.json();
      setSearchResult(videoDetails?.items || []);
      dispatch(cacheSearchResults({ [q]: videoDetails?.items }));
    } catch (err) {
      console.log("Error fetching search results:", err);
    }
  };

  useEffect(() => {
    if (!query) return;
    if (searchCache[query]) {
      setSearchResult(searchCache[query]);
    } else {
      getSearchResult(query);
    }
  }, [query]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Search Results for: <span className="text-blue-600">{query}</span>
      </h1>

      <div className="flex flex-col gap-6">
        {searchResult.length === 0 ? (
          <p>No Result Found</p>
        ) : (
          searchResult.map((res) => {
            const { snippet = {}, statistics = {} } = res;
            const { publishedAt, description, channelTitle, title } = snippet;
            const { viewCount } = statistics;

            return (
              <Link
                key={res.id}
                to={`/watch?v=${typeof res.id === "string" ? res.id : res.id?.videoId}`}
                className="flex gap-4 p-4 rounded-lg hover:shadow transition"
              >
                <EnhancedVideoCard info={res} />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold mb-1">{title}</h2>
                  <div className="text-sm text-gray-600 mb-1 flex gap-4">
                    <span>{viewCount} views</span>
                    <span>{new Date(publishedAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-1">{channelTitle}</p>
                  <p
                    className="text-sm text-gray-800 line-clamp-2 max-w-2xl"
                    title={description}
                  >
                    {description}
                  </p>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};

export default SearchSuggestionPage;
