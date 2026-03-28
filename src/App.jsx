import React, { useState } from "react";
import noteImg from "./assets/pngwing.com.png";
import { Delete } from 'lucide-react';


const App = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [task, setTask] = useState([]);

  function submitHandler(e) {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, content });

    setTask(copyTask);

    setTitle("");
    setContent("");
  }

  function deleteNote(idx){
    const copyTask=[...task];
    copyTask.splice(idx, 1)
    setTask(copyTask)


  }

  return (
    <div className="lg:flex  h-screen bg-custom text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-5 lg:w-1/2 flex-col items-start p-10 "
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>
        {/* Heading Input */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className=" outline-none px-5 w-full py-3 border-2  rounded "
          type="text"
          placeholder="Enter Notes Heading"
        />
        {/* Content Input */}
        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
          }}
          className=" outline-none px-5 h-30  py-2 border-2  rounded w-full "
          type="text"
          placeholder="Write Details"
        />
        <button className="hover:bg-transparent active:bg-white active:text-black hover:text-white border-2 border-white bg-white text-black px-5 py-2 rounded cursor-pointer ">
          Add Notes
        </button>
      </form>
      <div className=" lg:w-1/2   lg:border-l-2 p-10 bg-gray-900 ">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex  items-start justify-start flex-wrap gap-5 mt-5 overflow-auto h-[90%]">
          {task.map(function (ele, idx) {
            return (
              <div
                key={idx}
                className="h-52 py-9 relative px-4 bg-cover w-52 rounded-2xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black p-4"
              >
                <button onClick={()=>
                  deleteNote(idx)
                } className="absolute top-5 right-5  p-1 text-xs z-10 cursor-pointer active:scale-95"><Delete /> </button>
                <h3 className="font-bold text-xl leading-tight">{ele.title}</h3>
                <p className="mt-2 leading-tight font-medium text-gray-700">{ele.content}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
