import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import ThemeText from "./ThemeText";

function ThemeButton() {

    const { theme, setTheme } = useContext(ThemeContext);

    function handleToggle() {
        setTheme(
            theme === "light"
                ? "dark"
                : "light"
        );
    }

    return (
        <>
            <ThemeText/>

            <button onClick={handleToggle}>
                Toggle Theme
            </button>
        </>
    );
}

export default ThemeButton;