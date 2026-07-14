import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    function register() {

        axios.post(`${import.meta.env.VITE_API_URL}/register`, {

            name,
            email,
            password

        }).then(() => {

            alert("Registration Successful!");

            navigate("/login");

        }).catch((err) => {

            alert(err.response.data.message);

        });

    }

    return (

        <div className="container">

            <h2>Register</h2>

            <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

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

            <button onClick={register}>
                Register
            </button>

            <p>
                Already have an account?
                <button onClick={() => navigate("/login")}>
                    Login
                </button>
            </p>

        </div>

    );

}

export default Register;