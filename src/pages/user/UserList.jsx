import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { deleteUser, getUsers } from "../../services/authService";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { showError } from "../../utils/swal";

export default function AdminList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then((res) => setUsers(res.data));
  });

  const handleDelete = (id) => {
    if (confirm("Apakah anda ingin menghapus data user ?")) {
      deleteUser(id).then((res) => {
        if (res.data.errors) {
          showError(res.data.errors);
        } else {
          toast.success(res.data.message);
          setUsers(users.filter((user) => user.id !== id));
        }
      });
    }
  };

  return (
    <>
      <div className="wrapper">
        <Header />
        {/* Content Wrapper */}
        <div className="content-wrapper">
          {/* Content Header */}
          <div className="content-header">
            <div className="container-fluid"></div>
          </div>
          {/* Main content */}
          <section className="content">
            <div className="container-fluid">
              <div className="card">
                <div className="card-header ">
                  <h3 className="text-center">List Data User</h3>
                  <Link to="/user/create" className="btn btn-primary">
                    <i className="fas fa-plus"></i> Tambah
                  </Link>
                </div>
                {/* /.card-header */}
                <div className="card-body p-0">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th style={{ width: "220px" }}>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.name}</td>
                          <td>{item.email}</td>
                          <td>{item.role}</td>
                          <td>
                            <Link
                              to={`/user/edit/${item.id}`}
                              className="btn btn-sm btn-warning mr-1"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="btn btn-sm btn-danger"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* /.card-body */}
              </div>
              {/* /.card */}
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
