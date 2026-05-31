import "./Header.css"
const  Header = ({title,theme,setTheme}) => {

    function toggleTheme(){
        if(theme==="Light"){
            setTheme("Dark")
        }else{
            setTheme("Light")
        }
    }
    
    return(
        <nav>
        <div className="TextColor">
        <h1>{title}</h1>
        </div>
        <button className="ThemeButton" onClick={toggleTheme}>Theme : {theme}</button>
        </nav>
    )
}

export default Header;