import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import { showError } from "../utils/swal";

export default function Login() {
  useEffect(() => {
    // Hapus class lama
    document.body.className = "";
    // Tambahkan class khusus register
    document.body.classList.add("hold-transition", "login-page");

    // Cleanup biar tidak bentrok kalau pindah halaman lain
    return () => {
      document.body.className = "";
    };
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    login({
      email: email,
      password: password,
    }).then((res) => {
      if (res.data.errors) {
        showError(res.data.errors);
      } else {
        localStorage.setItem("user", JSON.stringify(res.data));
        localStorage.setItem("isAuthenticated", true);
        const user = JSON.parse(localStorage.getItem("user"));
        if (user.role == "rt") {
          navigate("/aduanRt");
        } else {
          navigate("/dashboard");
        }
      }
    });
  };

  return (
    <>
      <div className="login-box">
        <div className="login-logo">
          <a href="">
            <b>Admin</b>LTE
          </a>
        </div>
        {/* /.login-logo */}
        <div className="card">
          {/* display errors */}

          <div className="card-body login-card-body">
            <p className="login-box-msg">Sign in to start your session</p>
            <form onSubmit={submit}>
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-envelope" />
                  </div>
                </div>
              </div>
              <div className="input-group mb-3">
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-lock" />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-8">
                  <a href="/register" className="text-center">
                    Belum Punya Akun
                  </a>
                </div>
                {/* /.col */}
                <div className="col-4">
                  <button type="submit" className="btn btn-primary btn-block">
                    Sign In
                  </button>
                </div>
                {/* /.col */}
              </div>
            </form>
          </div>
          {/* /.login-card-body */}
        </div>
      </div>
    </>
  );
}
