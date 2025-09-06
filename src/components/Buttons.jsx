const Buttons = ({text}) => {
  return (
    <div>
      <button className=" btn border border-gray-700 rounded-lg py-2 px-5 m-5 bg-gray-200 cursor-pointer">
        {text}
      </button>
      
    </div>
  );
};

export default Buttons;
