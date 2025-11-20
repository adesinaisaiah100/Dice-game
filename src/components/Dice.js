import React from "react"


export default function Dice(props){

const styles = props.isHeld ? 
{
    backgroundColor: "#50c878"
} :
{
    backgroundColor: "#fff"
}   
    return(
        <>
        <button className="Die" style={styles} onClick={props.function}>
            {props.value}
        </button>
    
        </>
    )
}