import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { deleteKategori, getKategoris } from "../../services/authService";
import { Link } from "react-router-dom";

export default function KategoriList() {
  const [kategoris, setKategoris] = useState([]);
  useEffect(() => {
    getKategoris().then((res) => setKategoris(res.data));
  });

  const handleDelete = (id) => {
    if (confirm("Apakah anda ingin menghapus data kategori ?")) {
      deleteKategori(id).then((res) => {
        if (res.data.errors) {
          alert(res.data.errors);
        } else {
          setKategoris(kategoris.filter((kategori) => kategori.id !== id));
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
                  <h3 className="text-center">List Data Kategori</h3>
                  <Link to="/kategori/create" className="btn btn-primary">
                    <i className="fas fa-plus"></i> Tambah
                  </Link>
                </div>
                {/* /.card-header */}
                <div className="card-body p-0">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nama Kategori</th>
                        <th>Deskripsi</th>
                        <th style={{ width: "220px" }}>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {kategoris.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.nama_kategori}</td>
                          <td>{item.deskripsi}</td>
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
