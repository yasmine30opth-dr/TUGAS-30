import React, {createContext, useContext} from "react";

export const ThemeContext = createContext({
    darkMode:false,
    setDarkMode:() => {}
});

export const Theme = () => {
    const {darkMode, setDarkMode} = useContext(ThemeContext);

    const handleClick = () => {
        setDarkMode(!darkMode);
    };

    return (
        <>
        <button type="button" onClick={handleClick}>{darkMode? 'Dark' : 'Light'}</button>
        </>
    );
};

