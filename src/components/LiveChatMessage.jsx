const LiveChatMessage = ({name="unknown",message="",image}) => {
  return (
    <div>
    
      <div className="flex items-center">
         <img
        className="h-10 rounded-full mt-2"
        src={image}
        alt="user-icon"
        
      />

<span className="font-bold ml-2">{name}</span>
      <span className="ml-2">{message}</span>
      </div>
     
    </div>
  );
};
export default LiveChatMessage;
