import { useNavigate } from "react-router-dom";
const Login = () => {
    const navigate = useNavigate()
    const handleLogin = () => {
        navigate("/dashboard", { replace: true });
    }
    return (
        <div>
            <form>
                <input type="email" placeholder="Enter your email id" />
                <input type="password" placeholder="Enter your password" />
                <button onClick={handleLogin}>Login</button>
            </form>
        </div>
    )
}

export default Login;
