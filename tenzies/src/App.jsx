import { useState, useRef, useEffect } from 'react'
import Die from './components/Die'
import {nanoid} from 'nanoid';
import Confetti from "react-confetti";


function App() {

  const [dice, setDice] = useState(() => generateAllNewDice());
  const buttonRef = useRef(null);


  const gameWon = dice.every(die => die.value === dice[0].value && die.isHeld )

  useEffect(() => {
    if(gameWon){
      buttonRef.current.focus();
    }
  }, [gameWon])

 function generateAllNewDice(){

 return new Array(10)
             .fill(0)
             .map(() => ({
              value: Math.ceil(Math.random()*6),
              isHeld: false ,
              id: nanoid()
 }))
 }


   function rollDice(){
    if(!gameWon){
    setDice(prev => prev.map(dice => dice.isHeld ? dice : {...dice, value: Math.ceil(Math.random()*6)}));
     }
    else{
      setDice(generateAllNewDice());
    } }

   function hold(id){
    setDice(prev => prev.map(die => {
      return die.id === id ? {...die, isHeld: !die.isHeld} : die
    }))
   }
      const diceElements = dice.map(dieObj => 
      <Die key={dieObj.id} value={dieObj.value} isHeld={dieObj.isHeld} hold={hold} id={dieObj.id} />)

  return (
    <main>
      {gameWon && <Confetti width={window.innerWidth} height={window.innerHeight} />}
      <div aria-live="polite" className='sr-only'>
        {gameWon && <p>Congratulations! You won! Press "New Game" to a start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="container">
        {diceElements}
      </div>
      <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  )
}

export default App
