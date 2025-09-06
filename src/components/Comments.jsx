

import { useEffect, useState } from "react";
import { ADD_COMMENT_API, getCommentUrl } from "../utils/constants";
import { useSelector } from "react-redux";

const Comments = ({ videoId }) => {
  const [comments, setComments] = useState([]);
  const [addComment,setAddComment] = useState("");
  const [isLoading,setIsLoading]  = useState(false);

  const accessToken = useSelector((store)=> store.user.accessToken);

  useEffect(() => {
    if (videoId) {
      getComments();
    }
  }, [videoId]);

  const getComments = async () => {
    try {
      const response = await fetch(getCommentUrl(videoId));
      const data = await response.json();
      //console.log("Fetched Comments:", data);
      setComments(data.items || []); // Ensure we set an empty array if no items are found
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  const postComment = async()=>{

    if(!addComment.trim()) return; 
   setIsLoading(true);

   try{

    const response = await fetch(ADD_COMMENT_API,{
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`, // Must be OAuth token
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            snippet: {
              videoId: videoId,
              topLevelComment: {
                snippet: {
                  textOriginal: addComment,
                },
              },
            },
          }),
        });

        const data = await response.json();
       // console.log("Comment Posted:", data);
        setAddComment("");
        getComments(); // Refresh comments after posting 
    

   }catch(error){
     console.error("Error posting comment:",error);
    
  } finally{
    setIsLoading(false);
  }
}
  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-4">Comments</h2>
      <div className="flex gap-2 m-2 p-2">
        <input type="text" placeholder="Add a comment" value={addComment} onChange={(e)=> setAddComment(e.target.value)}
        className="p-2 border-l-black"/>
        <button onClick={postComment}
        disabled={isLoading}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
           { isLoading ? "Submitting..." : "Submit"}
            </button>
      </div>



      {comments.length === 0 && <p>No comments found.</p>}
      {comments.map((commentThread) => {
        const { id, snippet } = commentThread;
        const { topLevelComment } = snippet;
        const {
          textOriginal,
          authorDisplayName,
          authorProfileImageUrl,
          likeCount,
          updatedAt,
        } = topLevelComment.snippet;

        return (
          <div key={id} className="flex mb-4 border-b pb-4">
            <img
              src={authorProfileImageUrl}
              alt={authorDisplayName}
              className="w-10 h-10 rounded-full mr-4"
            />
            <div>
              <div className="text-sm font-bold">{authorDisplayName}</div>
              <div className="text-xs text-gray-500">{updatedAt}</div>
              <p className="text-sm mt-1">{textOriginal}</p>
              <div className="text-xs text-gray-600 mt-1">{likeCount} Likes</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Comments;
