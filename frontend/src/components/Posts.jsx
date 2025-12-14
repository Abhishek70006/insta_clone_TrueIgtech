import React, { useEffect, useState } from "react";
import { HiDotsVertical } from "react-icons/hi";
import {
  FaHeart,
  FaRegBookmark,
  FaRegComment,
  FaRegHeart,
} from "react-icons/fa6";
import { FiSend } from "react-icons/fi";
import { api_base_url } from "../helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Posts = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [activePost, setActivePost] = useState(null);

  const getPosts = () => {
    fetch(api_base_url + "/getPosts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: localStorage.getItem("token") }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) setData(res.data);
        else toast.error(res.msg);
      });
  };

  const toggleLike = (postId) => {
    fetch(api_base_url + "/toggleLike", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: localStorage.getItem("token"),
        postId,
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) getPosts();
      });
  };

  const addComment = (postId) => {
    if (!commentText[postId]) return;

    fetch(api_base_url + "/addComment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: localStorage.getItem("token"),
        postId,
        text: commentText[postId],
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setCommentText({ ...commentText, [postId]: "" });
          getPosts();
        }
      });
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <>
      <div className="Posts mt-5 pb-[70px]">
        {data.map((item, index) => (
          <div key={index} className="mb-4 border-b border-gray-700 pb-4">
            <div className="flex px-3 items-center justify-between">
              <div className="flex gap-2 items-center">
                <img
                  onClick={() => navigate(`/profile/${item.user._id}`)}
                  src="https://th.bing.com/th/id/OIG1.wQ7nqzXG6LLji1s3MrOP"
                  className="w-10 h-10 rounded-full cursor-pointer"
                />
                <div>
                  <p>{item.user.username}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(item.user.date).toDateString()}
                  </p>
                </div>
              </div>
              <HiDotsVertical />
            </div>

            <img
              src={api_base_url + "/uploads/" + item.post.image}
              className="w-full mt-3"
            />

            <div className="px-3 mt-3">
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <span
                    onClick={() => toggleLike(item.post._id)}
                    className="text-xl cursor-pointer"
                  >
                    {item.post.isYouLiked ? (
                      <FaHeart className="text-pink-600" />
                    ) : (
                      <FaRegHeart />
                    )}
                  </span>
                  <span
                    onClick={() => setActivePost(item)}
                    className="text-xl cursor-pointer"
                  >
                    <FaRegComment />
                  </span>
                  <FiSend className="text-xl cursor-pointer" />
                </div>
                <FaRegBookmark className="text-xl cursor-pointer" />
              </div>

              <p className="text-sm mt-2 text-gray-400">
                {item.post.likes} likes
              </p>
              <p className="text-sm text-gray-300">
                <b>{item.user.username}</b> {item.post.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {activePost && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50">
          <div className="absolute bottom-0 w-full bg-[#121212] rounded-t-xl p-4 max-h-[70vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gray-700 pb-2">
              <p className="font-semibold">Comments</p>
              <button onClick={() => setActivePost(null)}>✕</button>
            </div>

            <p className="text-sm text-gray-400 mt-2">
              ❤️ {activePost.post.likes} likes
            </p>

            <div className="mt-3">
              {activePost.post.comments.length > 0 ? (
                activePost.post.comments.map((c, i) => (
                  <p key={i} className="text-sm text-gray-300 mb-1">
                    <b className="text-white">{c.username}</b> {c.text}
                  </p>
                ))
              ) : (
                <p className="text-sm text-gray-500">No comments yet</p>
              )}
            </div>

            <div className="flex mt-3 gap-2">
              <input
                value={commentText[activePost.post._id] || ""}
                onChange={(e) =>
                  setCommentText({
                    ...commentText,
                    [activePost.post._id]: e.target.value,
                  })
                }
                className="flex-1 bg-gray-800 p-2 rounded text-sm"
                placeholder="Add a comment..."
              />
              <button
                onClick={() => addComment(activePost.post._id)}
                className="text-blue-500 font-bold"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Posts;
