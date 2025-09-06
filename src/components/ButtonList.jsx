import Buttons from "./Buttons";

const BtnList = [
  "All",
  "Music",
  "Gaming",
  "News",
  "Movies",
  "Live",
  "Sports",
  "Learning",
];

const ButtonList = () => {
  return (
    
      <div className="flex  flex-wrap whitespace-nowrap gap-2 px-2">
        {BtnList.map((btn) => (
          <Buttons key={btn} text={btn} />
        ))}
      </div>
    
  );
};

export default ButtonList;
