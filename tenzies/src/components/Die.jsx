import React from 'react'

function Die(props) {
  return (
    <button onClick={() =>props.hold(props.id)} style={props.isHeld ? {backgroundColor: "#59e391"} : {backgroundColor: "white" }}
    aria-pressed = {props.hold}
    aria-label={`Die with value ${props.value}, 
    ${props.isHeld ? "held" : "not held"}`}>{props.value}</button>
  )
}

export default Die