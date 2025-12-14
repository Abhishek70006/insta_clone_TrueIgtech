import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import Avatar from "react-avatar";
import BottomNav from "../components/BottomNav";
import { api_base_url } from "../helper";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { HiDotsVertical } from "react-icons/hi";

const Profile = () => {
  let { id } = useParams();
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState(null);
  const [posts, setPosts] = useState(null);
  const [isYouFollowed, setIsYouFollowed] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const getUserDetails = () => {
    fetch(api_base_url + "/getUserDetails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: id,
        token: localStorage.getItem("token"),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUserDetails(data.data);
          setIsYouFollowed(data.data.isYouFollowed);
        } else toast.error(data.msg);
      });
  };

  const getMyPosts = () => {
    fetch(api_base_url + "/getMyPosts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: id,
        token: localStorage.getItem("token"),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setPosts(data.data);
      });
  };

  const toggleFollow = () => {
    fetch(api_base_url + "/toggleFollow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: id,
        token: localStorage.getItem("token"),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          toast.success(`${data.action} Successfully`);
          setIsYouFollowed(data.action === "Follow");
          getUserDetails();
        }
      });
  };

  useEffect(() => {
    getUserDetails();
    getMyPosts();
  }, []);

  return (
    <>
      <NavBar />

      <div className="flex justify-between items-start px-3">
        <div className="flex gap-3">
          <Avatar name={userDetails?.username} round size="60" />
          <div>
            <h3>{userDetails?.username}</h3>
            <p className="text-gray-400 text-sm">
              Join In {userDetails && new Date(userDetails.date).toDateString()}
            </p>
            <p className="text-gray-400 text-sm">
              <b>{userDetails?.followers}</b> Followers |{" "}
              <b>{userDetails?.posts}</b> Posts
            </p>

            {userDetails && !userDetails.isThisYou && (
              <button
                onClick={toggleFollow}
                className={`btnNormal mt-2 ${
                  isYouFollowed ? "!bg-red-500" : ""
                }`}
              >
                {isYouFollowed ? "Unfollow" : "Follow"}
              </button>
            )}
          </div>
        </div>

        {userDetails?.isThisYou && (
          <div className="relative">
            <HiDotsVertical
              className="text-xl cursor-pointer"
              onClick={() => setShowMenu(!showMenu)}
            />

            {showMenu && (
              <div className="absolute right-0 mt-2 bg-[#1e1e1e] rounded shadow-md w-[120px]">
                <p
                  onClick={logout}
                  className="px-3 py-2 text-red-500 cursor-pointer hover:bg-[#333]"
                >
                  Logout
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="posts mt-6 grid grid-cols-3 gap-1 px-1">
        {posts && posts.length > 0 ? (
          posts.map((post, index) => (
            <img
              key={index}
              src={api_base_url + "/uploads/" + post.image}
              className="w-full h-[120px] object-cover"
            />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-3">No Posts</p>
        )}
      </div>

      <BottomNav />
    </>
  );
};

export default Profile;
