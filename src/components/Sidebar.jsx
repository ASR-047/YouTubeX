import { useSelector } from "react-redux";
import React from "react";
import { Link } from "react-router-dom";
const Sidebar =()=>{

    const isMenuOpen = useSelector((store)=> store.app.isMenuOpen);

    //Early return if menu is closed
    if(!isMenuOpen) return null;

    return (
        <div className="p-5 m-2 shadow-lg w-48">
            <div className="border-b-2  border-b-gray-700 p-2">
                <ul>
                <li><Link to={"/"}>Home</Link></li>
                 <li>Shorts</li>
                  <li>Subscription</li>
            </ul>
            </div>

            <div className="border-b-2  border-b-gray-700 p-2">
                <h1 className="font-bold">Subscriptions</h1>
                <ul>
                <li>Music</li>
                 <li>Sports</li>
                  <li>Movies</li>
            </ul>
            </div>

            <div className="border-b-2 border-b-gray-700 p-2">
                <h1 className="font-bold">Explore</h1>
                <ul>
                <li>Trending</li>
                 <li>Shopping</li>
                  <li>Movies</li>
                  <li>Music</li>
                 <li>Gaming</li>
                  <li>News</li>
            </ul>
            </div>
            <div>
                <h1 className="font-bold">Settings</h1>
                <ul>
                <li>Report History</li>
                 <li>Help</li>
                  <li>Send Feedback</li>
            </ul>
            </div>
        </div>
    )
}

export default Sidebar;
