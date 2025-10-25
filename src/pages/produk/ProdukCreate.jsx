import { Link, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { useEffect, useState } from "react";
import { createProduk, getKategoris } from "../../services/authService";

export default function ProdukCreate() {
  const [namaProduk, setNamaProduk] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [kategori_id, setKategoriId] = useState("");
  const [gambar, setGambar] = useState(null);
  const [stok, setStok] = useState(0);
  const [kategoriList, setKategoriList] = useState([]);

  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    getKategoris().then((res) => setKategoriList(res.data));
  });

  const submit = (e) => {
    e.preventDefault();
    setErrors([]);

    const data = new FormData();
    data.append("nama_produk", namaProduk);
    data.append("deskripsi", deskripsi);
    data.append("kategori_id", kategori_id);
    data.append("stok", stok);

    if (gambar) {
      data.append("gambar", gambar);
    }

    createProduk(data).then((res) => {
      if (res.data.errors) {
        setErrors(res.data.errors);
      } else {
        navigate("/produk");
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
                      <h3 className="text-center">Input Produk</h3>
                      <Link to="/produk" className="btn btn-primary">
                        <i className="fas fa-arrow-left"></i> Back
                      </Link>
                      {errors.length > 0 && (
                        <div className="alert alert-danger mt-2" role="alert">
                          <strong className="font-bold">Error!</strong>
                          <ul>
                            {errors.map((error, index) => (
                              <li key={index}>{error}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <form onSubmit={submit} encType="multipart/form-data">
                      <div className="card-body">
                        <div className="form-group">
                          <label htmlFor="">Nama Produk</label>
                          <input
                            type="text"
                            className="form-control"
                            name="nama_produk"
                            value={namaProduk}
                            onChange={(e) => setNamaProduk(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Deskripsi</label>
                          <textarea
                            className="form-control"
                            id="deskripsi"
                            name="deskripsi"
                            value={deskripsi}
                            onChange={(e) => setDeskripsi(e.target.value)}
                          ></textarea>
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Stok</label>
                          <input
                            type="number"
                            className="form-control"
                            name="stok"
                            value={stok}
                            onChange={(e) => setStok(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Kategori</label>
                          <select
                            className="form-control"
                            name="kategori_id"
                            value={kategori_id}
                            onChange={(e) => setKategoriId(e.target.value)}
                          >
                            <option value="">-- Pilih Kategori --</option>
                            {kategoriList.map((kategori) => (
                              <option key={kategori.id} value={kategori.id}>
                                {kategori.nama_kategori}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Gambar Produk</label>
                          <input
                            type="file"
                            name="gambar"
                            className="form-control"
                            onChange={(e) => setGambar(e.target.files[0])}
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
