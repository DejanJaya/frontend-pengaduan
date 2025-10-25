import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { getTransaksis } from "../../services/authService";
import { Link } from "react-router-dom";

export default function TransaksiList() {
  const [transaksis, setTransaksis] = useState([]);
  useEffect(() => {
    getTransaksis().then((res) => setTransaksis(res.data));
  }, []);

  const formatProducts = (details) => {
    return details
      .map((d) => `${d.produk.nama_produk} (Qty: ${d.quantity})`)
      .join(", ");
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
                  <h3 className="text-center">List Riwayat Transaksi Produk</h3>
                  <Link to="/transaksi/create" className="btn btn-primary">
                    <i className="fas fa-plus"></i> Tambah
                  </Link>
                </div>
                {/* /.card-header */}
                <div className="card-body p-0">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Admin</th>
                        <th>Tanggal</th>
                        <th>Jenis</th>
                        <th>Produk & Quantity</th>
                        {/* <th style={{ width: "220px" }}>ACTIONS</th> */}
                      </tr>
                    </thead>
                    <tbody>
                      {transaksis.map((t, index) => (
                        <tr key={t.id}>
                          <td>{index + 1}</td>
                          <td>
                            {t.admin.nama_depan + " " + t.admin.nama_belakang}
                          </td>
                          <td>{t.tgl_input}</td>
                          <td
                            style={{ color: t.type === "in" ? "green" : "red" }}
                          >
                            {t.type === "in" ? "Stock In" : "Stock Out"}
                          </td>
                          <td>{formatProducts(t.details)}</td>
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
