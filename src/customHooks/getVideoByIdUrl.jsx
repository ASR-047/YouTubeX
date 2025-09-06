import { useEffect, useState } from "react"
import { getVideoByIdUrl } from "../utils/constants";
import { useSearchParams } from "react-router-dom";

const useGetVideoIdByUrl =()=>{


    const [videos,setVideos] = useState(null)
    const [loading,setLoading] = useState(true);
    const [searchParams] = useSearchParams();

    const videoId = searchParams.get("v")

    useEffect(()=>{

        const fetchVideoById = async()=>{
            try{
                 const response = await fetch(getVideoByIdUrl(videoId));
            const data = await response.json();
            setVideos(data?.items[0]);
            }catch(err){
                console.log("error while fetching the videos by id", err)
            }finally{
                setLoading(false)
            }
           
        };
        fetchVideoById()
    },[videoId]);

    return {videos,loading ,searchParams}
}

export default useGetVideoIdByUrl;