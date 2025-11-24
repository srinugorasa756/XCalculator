import "./XCalculator.css"
import { useState } from "react"


export default function XCAL(){

    const[digit, setDigit] = useState("")

    const digitHandler = (e) => {
        const digitVal = e.target.value
        setDigit((prev)=>prev+digitVal)
    }

    console.log(digit)

    const inputHandler = () => {

    }

    return(
        <>
           <h1> React Calculator </h1>
           <div>
            <input type="text" value={digit} onChange={inputHandler}/>
           </div>
           <div className="calc-grid">
                <button value="7" onClick={digitHandler}>7</button>
                <button value="8" onClick={digitHandler}>8</button>
                <button value="9" onClick={digitHandler}>9</button>
                <button>+</button>

                <button value="4" onClick={digitHandler}>4</button>
                <button value="5" onClick={digitHandler}>5</button>
                <button value="6" onClick={digitHandler}>6</button>
                <button>-</button>

                <button value="1" onClick={digitHandler}>1</button>
                <button value="2" onClick={digitHandler}>2</button>
                <button value="3" onClick={digitHandler}>3</button>
                <button>*</button>

                <button>C</button>
                <button value="0" onClick={digitHandler}>0</button>
                <button>=</button>
                <button>/</button>
            </div>
        </>
    )
}