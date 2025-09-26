import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const [bowls, setBowls] = useState(0);
    const [cBowls, setcBowls] = useState(0);

    const handleSingle = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    const handleFour = () => {
        const updatedRuns = runs + 4;
        setRuns(updatedRuns);
    }
    const handleSix = () => {
        const updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setRuns(updatedRuns);
        setSixes(updatedSixes);
    }

    const handleBowled = () => {
        const updatedBowls = bowls + 1;
        const updatedcBowls = cBowls + 1;
        setcBowls(updatedcBowls);
        setBowls(updatedBowls);

    }
    const handleNoBowled = () => {
        const updatedBowls = bowls + 1;
        setBowls(updatedBowls);

    }
    const handleWideBowled = () => {
        const updatedBowls = bowls + 1;
        setBowls(updatedBowls);

    }

    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p>Six: {sixes} </p>
            {
               runs>50 && <p>Congratulations You scored 50.</p>

            }


            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>

            <h3>Player: Bowler</h3>
            <h1>Total Bowled: {bowls} </h1>
            <h1>Correct bowled: {cBowls} </h1>
            {
                cBowls === 6 && <p>You have complete an over.</p>
            }
            <button onClick={handleBowled}>Bowled</button>
            <button onClick={handleNoBowled}>No Bowled</button>
            <button onClick={handleWideBowled}> Wide Bowled</button>

        </div>
    )
}