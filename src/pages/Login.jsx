  import { useDispatch, useSelector } from "react-redux";
  import { loginUser } from "../features/auth/authSlice";
  import { useState, useEffect } from "react";
  import { useNavigate } from "react-router-dom";
  import "../styles/auth.css";

  export default function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, user } = useSelector(state => state.auth);

    const [form, setForm] = useState({
      username: "kminchelle",
      password: "0lelplR"
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      dispatch(loginUser(form));
    };

    useEffect(() => {
      if (user) {
        navigate("/products");
      }
    }, [user, navigate]);

    return (
      <div className="auth-container">
        <div className="auth-card">
          <h2>Login</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <input
              value={form.username}
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
              placeholder="Username"
            />

            <input
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="Password"
            />

            <button type="submit">
              {loading ? "Logging in..." : "Login"}
            </button>

            {error && <p className="error">{error}</p>}
          </form>
        </div>
      </div>
    );
  }
