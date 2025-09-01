import {useState} from 'react';
export default function Batsman(){

    const [runs, setRuns] = useState(0);
    const [sixs, setSixs] = useState(0);

    const handleSingle = ()=>{
        setRuns(runs+1); 
    }
    const handleFour = ()=>{
        setRuns(runs+4); 
    }
    const handleSix = ()=>{
        setRuns(runs+6);
        setSixs(sixs+1); 
    }
    
    return(
        <div>
            <h3>Player: Mighty Batsman</h3>
            {runs>=50 && <p>Your scored 50+</p>}
            <h2>Score: {runs}</h2>
            <p>Number of six: {sixs}</p>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}