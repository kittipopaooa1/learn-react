  import { useEffect, useState } from "react";
  import Header from "./components/Header";
  import Personlist from "./components/Person";
  import "./App.css";
  import Addform from "./components/Addform";

  function App() {

    const [data, setData] = useState([
      { id: 1, name: "กิตติภพ", gender: "ชาย" },
      { id: 2, name: "พั้นรักใคร", gender: "หญิง" },
      { id: 3, name: "อุฟุฟวย", gender: "หญิง" },
      { id: 4, name: "ภพติกิต", gender: "ชาย" },
    ]);

    const [theme,setTheme] = useState(localStorage.getItem("Mode") || "Light")

    function deletePerson(id){
        const result = data.filter((person)=>person.id !==id) //array ใหม่
        setData(result)
    }

    useEffect(()=>{
      localStorage.setItem("Mode",theme)
    },[theme])

    return (
      <div className={theme}>
      <div className="app">
        <Header title="แอพของใคร" theme={theme} setTheme={setTheme}/>
        <main>
          <Addform data={data} setData={setData}/>
          <Personlist data={data} deletePerson={deletePerson}/>
        </main>
      </div>
      </div>
    );
  }

  export default App;
