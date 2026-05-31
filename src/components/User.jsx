import girl from "../assets/IMG_3460.png"
import boy from "../assets/JoG.jpg"

function User({item,deletePerson}) {
  return (
    <>
      <li style={{borderStyle: "solid",borderColor: item.gender == "ชาย" ? "Blue" : "Pink",}}>
        <img src={item.gender == "ชาย" ? boy : girl} width={50} height={50} />
        <p>
          {item.id} | {item.name} | {item.gender}
        </p>
        <div className="Control">
          <button className = "DeleteButton" onClick={()=>deletePerson(item.id)}>ลบ</button>
        </div>
      </li>
    </>
  );
}

export default User;
