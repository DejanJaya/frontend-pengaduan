import React, { useEffect, useState } from "react";
import { register } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { showError } from "../utils/swal";

export default function Register() {
  useEffect(() => {
    // Hapus class lama
    document.body.className = "";
    // Tambahkan class khusus register
    document.body.classList.add("hold-transition", "register-page");

    // Cleanup biar tidak bentrok kalau pindah halaman lain
    return () => {
      document.body.className = "";
    };
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmed_password, setConfirmedPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    register({
      name: name,
      role: role,
      email: email,
      password: password,
      confirmed_password: confirmed_password,
    }).then((res) => {
      if (res.data.errors) {
        showError(res.data.errors);
      } else {
        localStorage.setItem("user", JSON.stringify(res.data));
        localStorage.setItem("isAuthenticated", true);

        navigate("/dashboard");
      }
    });
  };

  return (
    <>
      <div className="register-box">
        <div className="register-logo">
          <a href="">
            <b>Admin</b>LTE
          </a>
        </div>
        <div className="card">
          {/* display errors */}

          <div className="card-body register-card-body">
            <p className="login-box-msg">Register account</p>
            <form onSubmit={submit}>
              <div className="input-group mb-3">
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control"
                  placeholder="Full name"
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-user" />
                  </div>
                </div>
              </div>
              <div className="input-group mb-3">
                <select
                  className="form-control"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option>-- pilih role --</option>
                  <option value="rt">RT</option>
                  <option value="warga">Warga</option>
                </select>
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-envelope" />
                  </div>
                </div>
              </div>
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
              <div className="input-group mb-3">
                <input
                  type="password"
                  name="confirmed_password"
                  value={confirmed_password}
                  onChange={(e) => setConfirmedPassword(e.target.value)}
                  className="form-control"
                  placeholder="Confirmed password"
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-lock" />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-8"></div>
                {/* /.col */}
                <div className="col-4">
                  <button type="submit" className="btn btn-primary btn-block">
                    Register
                  </button>
                </div>
                {/* /.col */}
              </div>
            </form>
            <a href="/login" className="text-center">
              Saya sudah punya akun
            </a>
          </div>
          {/* /.form-box */}
        </div>
        {/* /.card */}
      </div>
    </>
  );
}
