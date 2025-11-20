import {React, useEffect, useState, useRef} from "react"
import "./App.css"
import Dice from "./Dice"
import { nanoid } from "nanoid"
import Confetti from 'react-confetti';

export default function App(){

const [Die , setDie] = useState(() => createArrayOfDice())
const [showLevels, setShowLevels] = useState(false)
const buttonRef = useRef(null)

function createArrayOfDice(){
   return new Array(10)
        .fill(0)
        .map(() => {
            return {
                value : Math.floor(Math.random() * 6 + 1),
                isHeld: false,
                id : nanoid()
            }
        })
}

let gameWon =  (Die.every(die => die.isHeld === Die[0].isHeld) && Die.every(die => die.value === Die[0].value))

function Hold(id){
    setDie(dieObj => dieObj.map(die => 
        die.id === id ? {...die, isHeld: !die.isHeld} : die
    )) 
}
function rollDice(){
    if(!gameWon){
        setDie(item => item.map(die => 
            die.isHeld ? 
            die : {...die, value:Math.floor(Math.random() * 6 + 1 )} 
        ))
    }else{
        setDie(createArrayOfDice())
    }
 
}useEffect(() => {
    if(gameWon) {
        buttonRef.current.focus()
    }
},[gameWon])

const eachDie = Die.map(dieObj => <Dice 
     id = {dieObj.id}
     function = {() => Hold(dieObj.id)}
     isHeld = {dieObj.isHeld} 
     value= {dieObj.value}/>)

function handleLevelShow(){
    setShowLevels(showvalue => !showvalue)
}


    return(
       <>
       <div className="gameContainer">
        {gameWon && <Confetti />}
    <div>
     <button className="button2" onClick={handleLevelShow}>
  <p className="svg">&#8595;</p>
  <div class="text">
    Levels
    </div>
     </button>
      {showLevels && <div className="package-container">
        <div className="package-tab-wrapper">
          <input type="radio" name="plan" defaultValue="daily" id="daily" className="input" defaultChecked />
          <label htmlFor="daily" className="package-tab"> Level 1 </label>
          <input type="radio" name="plan" defaultValue="weekly" id="weekly" className="input" />
          <label htmlFor="weekly" className="package-tab">  Level 2 </label>
          <input type="radio" name="plan" defaultValue="monthly" id="monthly" className="input" />
          <label htmlFor="monthly" className="package-tab"> Level 3 </label>
        </div>
      </div>}
    </div>

        <h1>Tenzies</h1>
        <p>Roll until all dice are the same. Click its die to freeze it at it's current value between rolls. </p>
       <div className="diceContainer">
       {eachDie}
       </div>
       <button className="gameDecide button" onClick={rollDice} ref={buttonRef}  >{gameWon ? "New Game" :"Roll" }</button>
       </div>
       </> 
    )
}