import { useState } from "react"
import "./Person.css"
import User from "./User"

function Personlist({data,deletePerson}) {
  const [show,setShow] = useState(true)

  return (
    <div className="Container">
      <div className="Header">
      <h2>จำนวนผู้คน : <span style={{color:"red", fontSize:"30px"}}> {data.length} </span> คน</h2>
      <button onClick={() => setShow(!show)}>
        {show ? "ซ่อนข้อมูล" : "แสดงข้อมูล"}
      </button>
      </div>
      <ul>
        {show &&
          data.map((item) => (  
            <User key={item.id} item={item} deletePerson={deletePerson}/>
          ))}
      </ul>
    </div>
  );
}

export default Personlist;
