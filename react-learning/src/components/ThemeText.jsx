import { useContext } from "react"
import ThemeContext from "../context/ThemeContext"

export default function ThemeText() {
    const { theme } = useContext(ThemeContext);
    return <h2>Current Theme : {theme}</h2>
}