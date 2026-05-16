import React, { useState } from "react";

export default function Textarea(props) {
  const [text, settext] = useState("");
  const clickuphandle = () => {
    const newText = text.toUpperCase();
    settext(newText);
    {
      props.showalert("Text Converted To Uppercase", "success");
    }
  };
  const clicklowhandle = () => {
    const newText = text.toLowerCase();
    settext(newText);
    {
      props.showalert("Text Converted To Lowercase", "success");
    }
  };
  const changehandler = (e) => {
    console.log(e.target.value);
    settext(e.target.value);
  };
  const clearInput = () => {
    settext("");
    {
      props.showalert("The Input is Cleared", "success");
    }
  };
  const copytoclip = () => {
    navigator.clipboard.writeText(text);
    {
      props.showalert("Copied to Clipboard successfully", "success");
    }
  };

  return (
    <>
      <h1
        className={`mb-3 mx-5 p-1 text-${
          props.style === "primary" ? "black" : "white"
        }`}
      >
        {props.textAreaHeading}
      </h1>
      <div className="mb-3 mx-5 p-1">
        <textarea
          className="form-control"
          id="exampleFormControlTextarea1"
          rows="10"
          value={text}
          placeholder="Enter your Text"
          onChange={changehandler} //else state would be readonly to change the state
        ></textarea>
      </div>
      <div className="buttonContainer  mb-3 mx-5 p-1">
        <button
          className={`btn btn-primary mx-3 text-${props.style === "primary" ? "black" : "white"} `}
          onClick={clickuphandle}
        >
          {props.btnText}
        </button>
        <button
          className={`btn btn-primary mx-3 text-${props.style === "primary" ? "black" : "white"} `}
          onClick={clicklowhandle}
        >
          {props.btnText}
        </button>
        <button
          className={`btn btn-primary mx-3 text-${props.style === "primary" ? "black" : "white"} `}
          onClick={clearInput}
        >
          Clear
        </button>
        <button
          className={`btn btn-primary mx-3 text-${props.style === "primary" ? "black" : "white"} `}
          onClick={copytoclip}
        >
          Copy to clipboard
        </button>
      </div>
      <div className="conatiner mb-3 mx-5 p-1">
        <h1 className={`text-${props.style === "primary" ? "black" : "white"}`}>
          Your Text Summary
        </h1>
        <p className={`text-${props.style === "primary" ? "black" : "white"}`}>
          {text.trim() === "" ? 0 : text.trim().split(/\s+/).length} Word and{" "}
          {/* //if there are more spaces and we dont wanna count */}
          {text.length} Characters
        </p>
        <p className={`text-${props.style === "primary" ? "black" : "white"}`}>
          {0.004 * text.split(" ").length} minutes to read
        </p>
        <h2 className={`text-${props.style === "primary" ? "black" : "white"}`}>
          Preview
        </h2>
        <p className={`text-${props.style === "primary" ? "black" : "white"}`}>
          {text.length > 0
            ? text
            : "The text Entered in the textbox will be previews here"}
        </p>
      </div>
    </>
  );
}
