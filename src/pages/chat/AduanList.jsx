import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { getAduans } from "../../services/authService";
import { Link } from "react-router-dom";

export default function AduanList() {
  const [aduans, setAduans] = useState([]);
  useEffect(() => {
    getAduans().then((res) => setAduans(res.data));
  });

  const handleDelete = (id) => {
    if (confirm("Apakah anda ingin menghapus data aduan ?")) {
      deleteAduan(id).then((res) => {
        if (res.data.errors) {
          alert(res.data.errors);
        } else {
          setAduans(aduans.filter((aduan) => aduan.id !== id));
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
                  <h3 className="text-center">List Data Aduan</h3>
                  <Link to="/aduan/create" className="btn btn-primary">
                    <i className="fas fa-plus"></i> Tambah
                  </Link>
                </div>
                {/* /.card-header */}
                <div className="card-body p-0">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>Warga</th>
                        <th>RT Tujuan</th>
                        <th>Judul</th>
                        <th>Pesan</th>
                        <th>Status</th>
                        <th style={{ width: "220px" }}>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {aduans.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.user.name}</td>
                          <td>{item.rt.nama_rt}</td>
                          <td>{item.judul}</td>
                          <td>{item.pesan}</td>
                          <td>{item.status}</td>
                          <td>
                            <Link
                              to={`/kategori/edit/${item.id}`}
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
