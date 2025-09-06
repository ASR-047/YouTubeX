
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { useEffect, useState } from "react";
import { getSEARCH_API, USER_INFO_API } from "../utils/constants";
import { cacheSearchResults } from "../utils/searchSlice";
import { setAccessToken, setUserProfile } from "../utils/userSlice";
import { logoutUser } from "../utils/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { useTheme } from "../Context/ThemeContext";


const Header = () => {
  // Using useDispatch to dispatch actions to the Redux store
  // This allows us to manage the state of the application, such as opening or closing the menu
  // The toggleMenu action will be dispatched when the menu icon is clicked
  // This is useful for responsive designs where the sidebar can be toggled on smaller screens
  // The useDispatch hook provides a way to access the dispatch function from the Redux store
  // This function can be used to send actions to the store, which will then update the state accordingly
  // In this case, we are using it to toggle the visibility of the sidebar
  // This is a common pattern in React applications that use Redux for state management
  // It allows for a clean separation of concerns, where the component handles the UI and the Redux store handles the state
  // This makes the application more maintainable and easier to understand

  const dispatch = useDispatch();

  const searchCache = useSelector((store) => store.search);

  const accessToken = useSelector((store) => store.user.accessToken);

  const userDetails = useSelector((store) => store.user.userProfile);
  const [searchInput, setSearchInput] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleToggleMenu = () => {
    dispatch(toggleMenu());
    console.log("Menu toggled");
  };

  useEffect(() => {
    if (!searchInput) return;
    let timer;
    timer = setTimeout(() => {
      if (searchCache[searchInput]) {
        setSearchResult(searchCache[searchInput]);
      } else {
        getSearchResult();
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const getSearchResult = async () => {
    const response = await fetch(getSEARCH_API(searchInput));
    //console.log("api call -" + searchInput);
    const data = await response.json();
    //console.log(data.items[1]);
    // setSearchResult(data?.items);
    setSearchResult(data?.items);
    console.log(data?.items);
    dispatch(
      cacheSearchResults({
        [searchInput]: data?.items,
      })
    );
  };

  const handleLogout = () => {
    if (window.google?.accounts?.id) {
      window.google.accounts.id.disableAutoSelect();
    }
    dispatch(logoutUser());
  };

  const handleSearchResultClick = (result) => {
    setShowSearchResults(false);
    navigate("/watch?v=" + result.id.videoId);
  };

  //Google Login with YouTube scope
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const accessToken = tokenResponse.access_token;
      dispatch(setAccessToken(accessToken));

      try {
        const response = await fetch(USER_INFO_API, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const userInfo = await response.json();
        console.log(userInfo);
        dispatch(setUserProfile(userInfo));
      } catch (err) {
        console.log("Failed fetching user info", err);
      }
    },
    onError: () => console.log("Login Failed"),
    scope: "https://www.googleapis.com/auth/youtube.force-ssl",
    flow: "implicit",
  });

  const handleSearchBtnClick = () => {
    navigate(`/suggestionPage?q=${encodeURIComponent(searchInput)}`); //encodeURIComponent()=>It's a built-in JavaScript function that safely encodes a string for use in a URL.Why use it?
    //Because user input can include spaces, special characters, emojis, etc. that break the URL.
  };

  const handleSearch=(e)=>{
    setShowSearchResults(false)
    if(e.key==="Enter")
    navigate(`/suggestionPage?q=${encodeURIComponent(searchInput)}`)
  }
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal =()=>{
    setIsModalOpen(false)
  }
const handleEsc=(e)=>{
    if(e.key === "Escape") closeModal();
  }
  useEffect(()=>{
    
  if(isModalOpen){
    document.addEventListener("keydown", handleEsc);
  }
  return ()=> document.removeEventListener('keydown',handleEsc);
  },[isModalOpen])
   
  const ThemeToggle = ()=>{
    const {theme,toggleTheme} = useTheme();

    return (

       <button
      
      onClick={toggleTheme}
    >
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
    )
  }

  const { name, picture } = userDetails || {};
  return (
    <div className="grid grid-flow-col p-5 m-2 shadow-lg relative">
      {/* left : logo + menu*/}
      <div className="flex col-span-1">
        <img
          onClick={handleToggleMenu}
          className="h-8 cursor-pointer"
          src="https://www.svgrepo.com/show/524617/hamburger-menu.svg"
          alt="menu-icon"
        />
        <Link to="/">
          <img
            className="h-8 mx-2 cursor-pointer"
            src="data:image/png;base64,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"
            alt="youtube-logo"
          />
        </Link>
      </div>
      <div className="col-span-10 ">
        {/* Center: Search Bar */}
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-1/2 ml-40 border border-gray-700 rounded-l-full p-2"
          type="text"
          onFocus={() => setShowSearchResults(true)}
          onBlur={() => setShowSearchResults(false)}
          onKeyDown={(e)=>{handleSearch(e)}}
        />
        {showSearchResults && searchResult && searchInput.trim() !== "" && (
          <div className="w-160 absolute border 1px solid black left-100 mt-2 p-2 z-10 bg-white rounded-lg shadow-lg text-align-left overflow-y-auto scrollbar-hide max-h-150 ">
            <ul>
              {searchResult.map((res) => (
                <li
                  className=" p-2 flex items-center gap-2 border-gray-200  hover:bg-gray-400 cursor-pointer rounded-lg"
                  key={res?.id.videoId}
                  onMouseDown={() => handleSearchResultClick(res)}
                >
                  <span className="p-2 m-2 text-xl">🔍</span>
                  <span className=" text-md">{res?.snippet?.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button
          className="border border-gray-700 rounded-r-full py-2  px-5 bg-gray-200"
          onClick={handleSearchBtnClick}
        >
          🔍{" "}
        </button>
      </div>
      {/* Right: Google Login or User Icon */}

      <div className="col-span-1 flex items-center gap-2 relative">
        {accessToken ? (
          <div className="relative">
            <img
              className="h-10 rounded-full cursor-pointer"
              src={picture}
              alt="user-icon"
              onClick={openModal}
            />
            {isModalOpen && (
              <div className="fixed inset-0 z-10" onMouseDown={closeModal} onKeyDown={handleEsc}>
              <div className="min-w-[200px] max-w-xs shadow-lg border 1px p-2 right-44 bg-slate-500
               text-white rounded-xl mt-2 top-12 absolute transition-transform scale-100 opacity-100 duration-3000 ease-out " onMouseDown={(e)=>e.stopPropagation()}>
                <div className="flex flex-col gap-2 " >
                  <div className="flex gap-2 items-center ">
                    <img src={picture} className="rounded-full h-10 w-10" />
                    <span className="text-xl font-semibold ">{name}</span>
                  </div>
                  <hr className="border-gray-300" />
                  <div className="flex flex-col">
                    <ThemeToggle/>
                    <button
                      onClick={handleLogout}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => login()}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Login with Google
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;
