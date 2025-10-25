import { Link, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { useEffect, useState } from "react";
import { createAduan, getRt } from "../../services/authService";
import { showError } from "../../utils/swal";
import { toast } from "react-toastify";

export default function AduanForm() {
  const [judul, setJudul] = useState("");
  const [pesan, setPesan] = useState("");
  const [rtId, setRtId] = useState("");
  const [Rt, setRt] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    getRt().then((res) => setRt(res.data));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    createAduan({
      judul,
      pesan,
      rt_id: rtId,
    }).then((res) => {
      console.log(res);
      if (res.data.errors) {
        showError(res.data.errors);
      } else {
        toast.success(res.data.message);
        navigate("/aduan");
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
                      <h3 className="text-center">Input Aduan Warga</h3>
                      <Link to="/aduan" className="btn btn-primary">
                        <i className="fas fa-arrow-left"></i> Back
                      </Link>
                      {/* {errors.length > 0 && (
                        <div className="alert alert-danger mt-2" role="alert">
                          <strong className="font-bold">Error!</strong>
                          <ul>
                            {errors.map((error, index) => (
                              <li key={index}>{error}</li>
                            ))}
                          </ul>
                        </div>
                      )} */}
                    </div>
                    <form onSubmit={submit} encType="multipart/form-data">
                      <div className="card-body">
                        <div className="form-group">
                          <label htmlFor="">Judul</label>
                          <input
                            type="text"
                            className="form-control"
                            name="judul"
                            value={judul}
                            onChange={(e) => setJudul(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Pesan</label>
                          <textarea
                            value={pesan}
                            onChange={(e) => setPesan(e.target.value)}
                            placeholder="Isi Aduan"
                            className="form-control"
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Pilih RT</label>
                          <select
                            className="form-control"
                            value={rtId}
                            onChange={(e) => setRtId(e.target.value)}
                          >
                            <option value="">Pilih RT Tujuan</option>
                            {Rt.map((r) => (
                              <option key={r.id} value={r.id}>
                                {r.nama_rt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      {/* /.card-body */}
                      <div className="card-footer">
                        <button type="submit" className="btn btn-primary">
                          Kirim Aduan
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
