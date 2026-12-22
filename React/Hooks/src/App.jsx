import { useState } from "react"
import LoginPage from "./components/LoginPage";
import Login from "./components/Login";
const App = () => {

  const [text, setText] = useState("");

  function taketext(e){
    setText(e.target.value);
  }
  return (
<> 
      {/* <div>App</div> */}
      <Login/>

       {/* <LoginPage/> */}
      {/* <input
       type="text"
       name="sometext"
       id="someText"
       className="border"
       onChange={taketext}
      /> */}

      {/* <p>{text}</p> */}
</>
  )
}

export default App