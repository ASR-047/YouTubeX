import { useDispatch, useSelector } from "react-redux";
import { getLiveChatMessageUrl } from "../utils/constants";
import LiveChatMessage from "./LiveChatMessage";
import { addLiveMessage, clearMessage } from "../utils/chatSlice";
import { useEffect, useRef } from "react";

const LiveChat = ({ liveChatId, accessToken }) => {
  const dispatch = useDispatch();
  const intervalRef = useRef();

  const messages = useSelector((store) => store.chat.liveMessages);
  console.log("Live chat messages:", messages);
  console.log("LiveChat mounted");
  console.log("LiveChatID:", liveChatId);
  console.log("AccessToken:", accessToken);

  const fetchMessage = async () => {
    const response = await fetch(getLiveChatMessageUrl(liveChatId), {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });
    console.log("Fetching live chat messages from:", liveChatId);

    const data = await response.json();
    console.log("Fetched data:", data);
    dispatch(addLiveMessage(data.items || []));
  };
  useEffect(() => {
    if (!liveChatId || !accessToken) return;

    fetchMessage(); //initial call;

    intervalRef.current = setInterval(() => {
      fetchMessage();
    }, 5000);

    return () => {
      clearInterval(intervalRef.current);
      dispatch(clearMessage());
    };
  }, [liveChatId, accessToken]);

  

  if (!accessToken) {
    return (
      <div className="text-center text-red-500 font-bold">
        Please login to view live chat.
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md h-[500px] bg-white border border-gray-300 rounded-lg shadow-lg  ">
      <div className="bg-black text-white px-4 py-2 flex justify-between items-center rounded-t-lg w-full align-items-center">
        <h2 className="font-bold ">Live Chat</h2>
        <button className="text-xl hover:text-red-500">X</button>
      </div>

      {/* Chat Messages Scroll Area */}
      <div className="w-full overflow-y-auto p-2 space-y-2 bg-gray-50">
        {messages?.length === 0 && (
          <p className="text-sm text-gray-500">No messages yet.</p>
        )}

        {messages.map((m) => (
          // console.log("Rendering message:", m)

          <LiveChatMessage
            key={m.id}
            name={m.authorDetails?.displayName}
            message={m.snippet.displayMessage}
            image={m.authorDetails?.profileImageUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default LiveChat;
