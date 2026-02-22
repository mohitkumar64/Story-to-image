import { useState } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState("");
  const [text, setText] = useState("");

  async function fetchImage() {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/handleStroy",
        { text },
        { responseType: "blob" }
      );

      const imageUrl = URL.createObjectURL(res.data);
      setImage(imageUrl);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      
      {/* LEFT SIDE - STORY INPUT */}
      <div className="w-1/2 p-10 flex flex-col gap-6 border-r border-gray-800">
        <h1 className="text-3xl font-bold">Story to Image</h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your story here..."
          className="flex-1 bg-gray-900 border border-gray-700 p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-white resize-none"
        />

        <button
          onClick={fetchImage}
          className="bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
        >
          Generate Image
        </button>
      </div>

      {/* RIGHT SIDE - IMAGE */}
      <div className="w-1/2 flex items-center justify-center p-10">
        {image ? (
          <img
            src={image}
            alt="generated"
            className="max-h-full max-w-full rounded-lg shadow-2xl"
          />
        ) : (
          <p className="text-gray-500">Generated image will appear here</p>
        )}
      </div>
    </div>
  );
}

export default App;
