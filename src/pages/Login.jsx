import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function login() {

        axios.post(`${import.meta.env.VITE_API_URL}/login`, {

            email,
            password

        }).then((res) => {

            localStorage.setItem("token", res.data.token);

            navigate("/tasks");

        }).catch((err) => {

            alert(err.response.data.message);

        });

    }

    return (

        <div className="container">

            <h2>Login</h2>

            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={login}>
                Login
            </button>

            <p>
                Don't have an account?
                <button onClick={() => navigate("/register")}>
                    Register
                </button>
            </p>

        </div>

    );

}

export default Login;