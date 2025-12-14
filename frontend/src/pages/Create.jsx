import React, { useState } from "react";
import NavBar from "../components/NavBar";
import BottomNav from "../components/BottomNav";
import { toast } from "react-toastify";
import { api_base_url } from "../helper";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const create = () => {
    if (!caption.trim()) {
      toast.error("Caption cannot be empty");
      return;
    }
    if (!image) {
      toast.error("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);
    formData.append("caption", caption.trim());
    formData.append("token", localStorage.getItem("token"));

    fetch(api_base_url + "/createPost", {
      mode: "cors",
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          toast.success("Post created successfully!");
          setCaption("");
          setImage(null);
          navigate("/");
        } else {
          toast.error(data.msg);
        }
      })
      .catch((err) => toast.error("Something went wrong"));
  };

  return (
    <>
      <NavBar />
      <div className="create px-[10px]">
        <h1 className="text-xl mb-5">Create</h1>
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          accept="image/*"
        />
        <div className="inputBox mt-4">
          <textarea
            placeholder="Caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
        </div>
        <button className="btnNormal w-full mt-2" onClick={create}>
          Create
        </button>
      </div>
      <BottomNav />
    </>
  );
};

export default Create;
