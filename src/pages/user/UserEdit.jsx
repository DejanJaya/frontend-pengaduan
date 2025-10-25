import { Link, useNavigate, useParams } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { useEffect, useState } from "react";
import { getUser, updateUser } from "../../services/authService";
import { toast } from "react-toastify";
import { showError } from "../../utils/swal";

export default function UserEdit() {
  const user = JSON.parse(localStorage.getItem("user"));
  const { id } = useParams();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmed_password, setConfirmedPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getUser(id).then((res) => {
        setName(res.data.name);
        setRole(res.data.role);
        setEmail(res.data.email);
      });
    }
  }, [id]);

  const submit = (e) => {
    e.preventDefault();

    updateUser(id, {
      name: name,
      role: role,
      email: email,
      password: password,
      confirmed_password: confirmed_password,
    }).then((res) => {
      console.log(res.data.id);
      if (res.data.errors) {
        showError(res.data.errors);
      } else if (res.data.data.id == user.id) {
        toast.success(res.data.message);
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...user,
            name: res.data.data.name,
            role: res.data.data.role,
            email: res.data.data.email,
          })
        );
        navigate("/user");
      } else {
        toast.success(res.data.message);
        navigate("/user");
      }
    });
  };

  return (
    <>
      <div className="wrapper">
        <Header />
        <div className="content-wrapper">
          <div className="content-header">
            <div className="container-fluid"></div>
          </div>
          <section className="content">
            <div className="container-fluid">
              <div className="row">
                <div className="col-md-6">
                  <div className="card">
                    <div className="card-header">
                      <h3 className="text-center">Edit User</h3>
                      <Link to="/user" className="btn btn-primary">
                        <i className="fas fa-arrow-left"></i> Back
                      </Link>
                    </div>
                    <form onSubmit={submit}>
                      <div className="card-body">
                        <div className="form-group">
                          <label htmlFor="">Name</label>
                          <input
                            type="text"
                            className="form-control"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Role</label>
                          <select
                            className="form-control"
                            name="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                          >
                            <option value="">-- Pilih Role --</option>
                            <option value="rt">RT</option>
                            <option value="warga">Warga</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Email</label>
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Password</label>
                          <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Konfirm Password</label>
                          <input
                            type="password"
                            name="confirmed_password"
                            value={confirmed_password}
                            onChange={(e) =>
                              setConfirmedPassword(e.target.value)
                            }
                            className="form-control"
                            placeholder="Confirmed password"
                          />
                        </div>
                      </div>
                      {/* /.card-body */}
                      <div className="card-footer">
                        <button type="submit" className="btn btn-primary">
                          Submit
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <SideNav />
        <Footer />
      </div>
    </>
  );
}
