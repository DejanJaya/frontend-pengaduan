import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { Link } from "react-router-dom";
import { deleteProduk, getProduks } from "../../services/authService";

export default function ProdukList() {
  const URL_IMAGE = "http://127.0.0.1:8000/storage/";
  const [produks, setProduks] = useState([]);
  useEffect(() => {
    getProduks().then((res) => setProduks(res.data));
  });

  const handleDelete = (id) => {
    if (confirm("Apakah anda ingin menghapus data produk ?")) {
      deleteProduk(id).then((res) => {
        if (res.data.errors) {
          alert(res.data.errors);
        } else {
          setProduks(produks.filter((produk) => produk.id !== id));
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
                  <h3 className="text-center">List Data Produk</h3>
                  <Link to="/produk/create" className="btn btn-primary">
                    <i className="fas fa-plus"></i> Tambah
                  </Link>
                </div>
                {/* /.card-header */}
                <div className="card-body p-0">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nama Produk</th>
                        <th>Deskripsi</th>
                        <th>Gambar</th>
                        <th>Kategori</th>
                        <th>Stok</th>
                        <th style={{ width: "220px" }}>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {produks.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.nama_produk}</td>
                          <td>{item.deskripsi}</td>
                          <td>
                            <img
                              src={URL_IMAGE + item.gambar}
                              alt={item.nama_produk}
                              width="80"
                            />
                          </td>
                          <td>{item.kategori.nama_kategori}</td>
                          <td>{item.stok}</td>
                          <td>
                            <Link
                              to={`/produk/edit/${item.id}`}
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
