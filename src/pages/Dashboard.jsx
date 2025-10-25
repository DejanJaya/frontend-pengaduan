import { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import SideNav from "../components/SideNav";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [role, setRole] = useState(user.role);

  const navigate = useNavigate();

  return (
    <>
      <div className="wrapper">
        <Header />
        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Content Header */}
          <div className="content-header">
            <div className="container-fluid">
              <h3 className="font-weight-bold">
                Hi, Welcome Back 👋 {user.name}
              </h3>
            </div>
          </div>
          {/* Main content */}
          <section className="content">
            <div className="container-fluid">
              <div className="card card-solid">
                <div className="card-body pb-0">
                  <div className="row">
                    <div className="col-12 col-sm-6 col-md-4 d-flex align-items-stretch flex-column">
                      <div className="card bg-light d-flex flex-fill">
                        <div className="card-header text-muted border-bottom-0"></div>
                        <div className="card-body pt-0">
                          <div className="row">
                            <div className="col-7">
                              <h2 className="lead">
                                <b>Nama: {name}</b>
                              </h2>

                              <ul className="ml-4 mb-0 fa-ul text-muted">
                                <li className="small">Email: {email}</li>
                                <li className="small">Role: {role}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="card-footer">
                          <div className="text-right">
                            <Link
                              to={`/user/edit/${user.id}`}
                              className="btn btn-sm btn-primary"
                            >
                              <i className="fas fa-user" /> Ubah Profile
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        {/* /.content-wrapper */}
        <SideNav />
        <Footer />
      </div>
    </>
  );
}
