import { useState } from "react"

export default function Counter(){
    const [count,setCount] = useState(0); 

    const handleadd=()=>{
        console.log('clicked')
        const newCount=count+1;
        setCount(newCount)
    }
    const counterstyle={
        border:'2px solid green'
    }
    return(
        <div style={counterstyle}>
            <h3>Count: {count}</h3>
            <button onClick={handleadd}>Add</button>
        </div>
    )
}