export const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export const LIVE_CHAT_COUNT = 50;

export const YOUTUBE_VIDEO_API =
  "https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&key=" +
  YOUTUBE_API_KEY;

export const getRelatedVideoByIdUrl = (videoId) =>
  `https://www.googleapis.com/youtube/v3/search?part=snippet&relatedToVideoId=${videoId}&type=video&maxResults=20&key=${YOUTUBE_API_KEY}`;

export const getVideoByIdUrl = (videoId) =>
  `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails,liveStreamingDetails&id=${videoId}&key=${YOUTUBE_API_KEY}`;

export const getCommentUrl = (videoId) =>
  `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&key=${YOUTUBE_API_KEY}&maxResults=20`;

export const getSuggestionVideoByIdUrl = (videoIds) =>
  `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails,liveStreamingDetails&id=${videoIds.join(
    ","
  )}&key=${YOUTUBE_API_KEY}`;

export const getSEARCH_API = (searchInput) =>
  `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&q=${searchInput}&key=${YOUTUBE_API_KEY}`;

export const ADD_COMMENT_API =
  "https://www.googleapis.com/youtube/v3/commentThreads?part=snippet";

export const getLiveChatMessageUrl = (liveChatId) =>
  `https://youtube.googleapis.com/youtube/v3/liveChat/messages?liveChatId=${liveChatId}&part=snippet,authorDetails`;

export const USER_INFO_API = "https://www.googleapis.com/oauth2/v3/userinfo";

export const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
export const CLIENT_SECRET = import.meta.env.VITE_CLIENT_SECRET;
