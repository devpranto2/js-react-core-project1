import { useState } from "react"

export default function Batsman(){
    const[runs,setRuns] =useState(0)

    const[sixes,setSixes]=useState(0)
    const[fourr,setrFour]=useState(0)

    const handleSingle=()=>{
        const updateRuns=runs+1;
        setRuns(updateRuns)
    }
    const handleFour=()=>{
        const updateFour=runs+4;
        const countFour=fourr+1;
        setrFour(countFour)
        setRuns(updateFour)
    }
    const handleSix=()=>{
        const updateSix=runs+6;
        const countsix=sixes+1;
        setSixes(countsix)
        setRuns(updateSix)
    }
    const handletwo=()=>{
        const updatetwo=runs+2;
        setRuns(updatetwo)
    }

    return(
        <div>
            <h3>Player: Batsman</h3>
            <h1>Score: {runs}</h1>
            <h2>Count Six: {sixes}</h2>
            <h2>Count Four: {fourr}</h2>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handletwo}>Two</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}