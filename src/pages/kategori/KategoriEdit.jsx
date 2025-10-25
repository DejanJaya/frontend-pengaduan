import { Link, useNavigate, useParams } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { useEffect, useState } from "react";
import { getKategori, updateKategori } from "../../services/authService";

export default function KategoriEdit() {
  const { id } = useParams();
  const [namaKategori, setNamaKategori] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getKategori(id).then((res) => {
        setNamaKategori(res.data.nama_kategori);
        setDeskripsi(res.data.deskripsi);
      });
    }
  }, [id]);

  const submit = (e) => {
    e.preventDefault();
    setErrors([]);
    updateKategori(id, {
      nama_kategori: namaKategori,
      deskripsi: deskripsi,
    }).then((res) => {
      if (res.data.errors) {
        setErrors(res.data.errors);
      } else {
        navigate("/kategori");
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
                      <h3 className="text-center">Edit Kategori</h3>
                      <Link to="/kategori" className="btn btn-primary">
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
                    <form onSubmit={submit}>
                      <div className="card-body">
                        <div className="form-group">
                          <label htmlFor="">Nama Kategori</label>
                          <input
                            type="text"
                            className="form-control"
                            name="nama_kategori"
                            value={namaKategori}
                            onChange={(e) => setNamaKategori(e.target.value)}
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
