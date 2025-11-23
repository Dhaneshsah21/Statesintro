import { useState } from "react";

const State=()=>{

  const[strings1,setString1]=useState("KING")
const[strings2,setString2]=useState("COOL")
const[strings3,setString3]=useState("HITMAN")
const[strings4,setString4]=useState("MR.IPL")

   const statestring=()=>{

    setString1 ("VIRAT KOLHI")
    setString2 ("MAHINDRA SINGH DHONI")
    setString3 ("ROHITH SHARMA")
    setString4 ("RAINA")

  }
return(
  <>
  <div>

    <div>
      <h1>Hook concept</h1>
      <h4>String</h4>
    </div>
    <div >
      <h3>RCB-{strings1}</h3>
       <h3>CSK-{strings2}</h3>
        <h3>MI-{strings3}</h3>
         <h3>CSK-{strings4}</h3>
    </div>
    <button onClick={statestring}>click here</button>
  </div>
  </>
)
}
export default State;


export const NumberState = () => {

  const [num1, setNum1] = useState(10);
  const [num2, setNum2] = useState(20);
  const [num3, setNum3] = useState(30);
  const [num4, setNum4] = useState(40);

  const changeNumbers = () => {
    setNum1(num1 + 10); 
    setNum2(num2 - 5);   
    setNum3(num3 * 2);    
    setNum4(num4 / 2);   
  };

  return (
    <>
      <div>
        <div>
          <h3>Math on Number State</h3>
        </div>

        <div>
          <h3>Value 1 ( +10 ) = {num1}</h3>
          <h3>Value 2 ( -5 ) = {num2}</h3>
          <h3>Value 3 ( *2 ) = {num3}</h3>
          <h3>Value 4 ( ÷2 ) = {num4}</h3>
        </div>

        <button onClick={changeNumbers}>Click Here</button>
      </div>
    </>
  );
}

export const BooleanState = () => {

  const [lightOn, setlightOn] = useState(true);

  const changeBoolean = () => {
    setlightOn(!lightOn);  
  };

  return (
    <>
      <div>
        <h2>Boolean State</h2>

        <h3>
          Status: {lightOn ? "TRUE - Light is ON" : "FALSE - Light is OFF"}
        </h3>

        <button onClick={changeBoolean}>Click me</button>
      </div>
    </>
  );
}
export const ArrayState = () => {

  const [players, setPlayers] = useState([
    "Virat",
    "Dhoni",
    "Rohit",
    "Raina"
  ]);

  const changeArray = () => {
    setPlayers([
      "ABD",
      "Jadeja",
      "Hardik",
      "Gill"
    ]);
  };

  return (
    <>
      <div>
        <h2>Array State</h2>

        {players.map((p, index) => (
          <h3 key={index}>{p}</h3>
        ))}

        <button onClick={changeArray}>Change Array</button>
      </div>
    </>
  );
}


export const ObjectState = () => {

  const [player, setPlayer] = useState({
    name: "Virat Kohli",
    team: "RCB",
    runs: 12000,
    country: "India"
  });

  const changeObject = () => {
    setPlayer({
      name: "MS Dhoni",
      team: "CSK",
      runs: 11000,
      country: "India"
    });
  };

  return (
    <>
      <div>
        <h2>Object State</h2>

        <h3>Name: {player.name}</h3>
        <h3>Team: {player.team}</h3>
        <h3>Runs: {player.runs}</h3>
        <h3>Country: {player.country}</h3>

        <button onClick={changeObject}>Change Player</button>
      </div>
    </>
  );
}

import viratImg from "../assets/images/virat.jpg";
import dhoniImg from "../assets/images/dhoni.avif";
import rohitImg from "../assets/images/rohit.avif";
import rainaImg from "../assets/images/raina.webp";

export const ArrayObjectState = () => {

  const [players] = useState([
    { name: "Virat Kohli", team: "RCB", img: viratImg },
    { name: "MS Dhoni", team: "CSK", img: dhoniImg },
    { name: "Rohit Sharma", team: "MI", img: rohitImg },
    { name: "Suresh Raina", team: "CSK", img: rainaImg }
  ]);

 
  const [showImages, setShowImages] = useState(false);

  const showAllImages = () => {
    setShowImages(true);
  };

  return (
    <>
      <h2>Players</h2>

      {players.map((p, index) => (
        <div key={index}>
          
          {showImages && <img src={p.img} alt={p.name} width="120" />}
          <h3>{p.name}</h3>
          <h4>{p.team}</h4>
        </div>
      ))}

      <button onClick={showAllImages}>Show Images</button>
    </>
  );
};


