import React, {useState} from "react";
import { ThemeContext, Theme } from "./ThemeContext";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ThemeContext.Provider
    value = {{darkMode, setDarkMode}}>
    <div style={{
      padding:'20px',
      backgroundColor:darkMode? '#333' : '#fff',
      color:darkMode? '#fff' : '#000',
      minHeight:'100vh'
    }}>
      <h1>{darkMode? 'Dark!' : 'Light!'}</h1>
      <Theme />
    </div>
    </ThemeContext.Provider>
  );
}

export default App;