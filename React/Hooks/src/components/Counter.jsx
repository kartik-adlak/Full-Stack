import { useState } from "react"

const Counter = () => {

    const [Count,Counterr] = useState(0);
        
  return (
<> 
      <div>
        
        <button
        onChange={Counterr}
           className="border bg-blue-600 rounded text-white py-2 px-2"
        >Click</button>
      </div>


</>
  )
}

export default Counter