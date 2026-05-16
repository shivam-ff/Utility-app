import { useState } from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Textarea from "./Components/Textarea";
import Alert from "./Components/Alert";
import About from "./Components/About";

// import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  const [mystyle, mystyleset] = useState("primary");
  const [btntxt, setbtntxt] = useState("switch to dark mode");
  const [alert, setalert] = useState(null);

  const showalert = (message, type) => {
    setalert({
      msg: message,
      msgtyp: type,
    });

    setTimeout(() => {
      setalert(null);
    }, 1500);
  };

  const togglecolor = () => {
    if (mystyle === "primary") {
      mystyleset("dark");
      setbtntxt("switch to light mode");
      document.body.style.backgroundColor = "black";
      showalert("Switched to darkmode", "success");
      document.title = "Text Utils-dark";
    } else {
      mystyleset("primary");
      setbtntxt("switch to dark mode");
      document.body.style.backgroundColor = "white";
      showalert("Switched to lightmode", "success");
      document.title = "Text Utils-Light";
    }
  };

  return (
    // <BrowserRouter>
    //   <Navbar
    //     title="TextUtils"
    //     aboutText="About Us"
    //     style={mystyle}
    //     togglecolor={togglecolor}
    //     btnTxt={btntxt}
    //   />

    //   <Alert alert={alert} />

    //   <Routes>
    //     <Route
    //       path="/Textarea"
    //       element={
    //         <Textarea
    //           textAreaHeading="Enter text for Modifications"
    //           btnText="Convert To Uppercase"
    //           style={mystyle}
    //           togglecolor={togglecolor}
    //           showalert={showalert}
    //         />
    //       }
    //     />

    //     <Route path="/about" element={<About />} />
    //   </Routes>
    // </BrowserRouter>    this will not work in ghh pages
    <>
      <Navbar
        title="TextUtils"
        aboutText="About Us"
        style={mystyle}
        togglecolor={togglecolor}
        btnTxt={btntxt}
      />
      <Alert alert={alert} />
      <Textarea
        textAreaHeading="Enter text for Modifications"
        btnText="Convert To Uppercase"
        style={mystyle}
        togglecolor={togglecolor}
        showalert={showalert}
      />
    </>
  );
}

export default App;
