import { useState } from "react"

const Login = () => {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        const LoginDataPacket = {
            userName: userName,
            password: password,
        };

        console.log("Login Successfull", LoginDataPacket);
        
    }
  return (
<> 
      <form onSubmit={handleSubmit} >
        <input 
            type="text"
            name="userName" 
            value={userName}
            placeholder="Enter your name"
            className="border m-5"
            onChange={(e) => setUserName(e.target.value)}
         />

        <input 
            type="password" 
            name="password" 
            value={password}
            placeholder="Your Password"
            className="border m-5" 
            onChange={(e) => setPassword(e.target.value)}

        />

        <button
            type="submit"
            className="border bg-blue-600 text-white py-2 px-5"
        >
            Login
        </button>
      </form>
</>
  )
}

export default Login