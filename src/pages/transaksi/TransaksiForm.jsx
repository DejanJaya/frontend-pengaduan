import { Link, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { useEffect, useState } from "react";
import { createTransaksi, getProduks } from "../../services/authService";

export default function TransaksiForm() {
  const [type, setType] = useState("in");
  const [tglInput, setTglInput] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]); // {produk_id, quantity}
  const [selectedId, setSelectedId] = useState("");

  const [errors, setErrors] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    getProduks().then((res) => setAllProducts(res.data));
  }, []);

  // Tambah produk yang dipilih ke form
  const addProduct = () => {
    if (!selectedId) return;

    // Cek apakah produk sudah ditambahkan
    const exists = selectedProducts.find(
      (p) => p.produk_id === parseInt(selectedId)
    );
    if (exists) return;

    setSelectedProducts([
      ...selectedProducts,
      { produk_id: parseInt(selectedId), quantity: 1 }, // default quantity 1
    ]);
    console.log(selectedProducts);

    setSelectedId(""); // reset select
  };

  const handleQuantityChange = (produk_id, qty) => {
    setSelectedProducts((prev) =>
      prev.map((p) => (p.produk_id === produk_id ? { ...p, quantity: qty } : p))
    );
  };

  const removeProduct = (produk_id) => {
    setSelectedProducts((prev) =>
      prev.filter((p) => p.produk_id !== produk_id)
    );
  };

  const submit = (e) => {
    e.preventDefault();
    setErrors([]);

    createTransaksi({
      type,
      tgl_input: tglInput,
      products: selectedProducts,
    }).then((res) => {
      console.log(res);
      if (res.data.errors) {
        setErrors(res.data.errors);
      } else {
        alert(res.data.message);
        navigate("/transaksi");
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
                      <h3 className="text-center">Input Transaksi</h3>
                      <Link to="/transaksi" className="btn btn-primary">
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
                          <label htmlFor="">Jenis Transaksi</label>
                          <select
                            className="form-control"
                            name="type"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                          >
                            <option value="in">Stock In</option>
                            <option value="out">Stock Out</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="">Tanggal Transaksi</label>
                          <input
                            type="date"
                            className="form-control"
                            name="tgl_input"
                            value={tglInput}
                            onChange={(e) => setTglInput(e.target.value)}
                          />
                        </div>
                        {/* Select produk */}
                        <div className="form-group mt-2">
                          <label htmlFor="">Pilih Product</label>
                          <select
                            className="form-control"
                            value={selectedId}
                            onChange={(e) => setSelectedId(e.target.value)}
                          >
                            <option value="">-- Pilih Produk --</option>
                            {allProducts.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.nama_produk} (Stok: {p.stok})
                              </option>
                            ))}
                          </select>
                          <button
                            className="mt-2"
                            type="button"
                            onClick={addProduct}
                          >
                            Tambah
                          </button>
                        </div>

                        {/* Tabel produk yang dipilih */}
                        {selectedProducts.length > 0 && (
                          <table className="table table-striped mt-2">
                            <thead>
                              <tr>
                                <th>Nama Produk</th>
                                <th>Stok</th>
                                <th>Quantity</th>
                                <th>Aksi</th>
                              </tr>
                            </thead>
                            <tbody>
                              {selectedProducts.map((p) => {
                                const produk = allProducts.find(
                                  (ap) => ap.id === p.produk_id
                                );
                                return (
                                  <tr key={p.produk_id}>
                                    <td>{produk.nama_produk}</td>
                                    <td>{produk.stok}</td>
                                    <td>
                                      <input
                                        type="number"
                                        min="1"
                                        max={
                                          type === "out"
                                            ? produk.stok
                                            : undefined
                                        }
                                        value={p.quantity}
                                        onChange={(e) =>
                                          handleQuantityChange(
                                            p.produk_id,
                                            parseInt(e.target.value)
                                          )
                                        }
                                      />
                                    </td>
                                    <td>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          removeProduct(p.produk_id)
                                        }
                                      >
                                        Hapus
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        )}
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
