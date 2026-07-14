import { Link } from "react-router-dom";
import "../App.css";

function Home() {

    return (

        <div className="container">

            <h1>Student Task Manager</h1>

            <div className="card">

                <h2>Welcome!</h2>

                <p>Please login or create an account.</p>

                <Link to="/login">
                    <button>Login</button>
                </Link>

                <Link to="/register">
                    <button style={{ marginLeft: "10px" }}>
                        Register
                    </button>
                </Link>

            </div>

        </div>

    );

}

export default Home;