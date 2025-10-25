import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import SideNav from "../../components/SideNav";
import { getAduans } from "../../services/authService";
import Swal from "sweetalert2";
import echo from "../../services/echo";

export default function AduanRtList() {
  const [aduans, setAduans] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔹 Ambil aduan awal
  useEffect(() => {
    getAduans().then((res) => {
      // Tambahkan flag isNew false di semua data awal
      const initial = res.data.map((a) => ({ ...a, isNew: false }));
      setAduans(initial);
    });
  }, []);

  // 🔹 Listen event Reverb realtime
  useEffect(() => {
    if (!user) return;

    const channel = echo.private(`rt.${user.rt_id}`);

    channel.listen("AduanCreated", (e) => {
      console.log("📡 Event baru:", e);

      Swal.fire({
        icon: "info",
        title: e.judul,
        html: `
          <p>${e.pesan}</p>
          <small>Oleh ${e.user.name}</small><br>
          <small><i>Dibuat: ${new Date(e.created_at).toLocaleString("id-ID", {
            dateStyle: "short",
            timeStyle: "medium",
          })}</i></small>
        `,
        timer: 3000,
        confirmButtonText: "OK",
      });

      // Tambahkan aduan baru ke daftar, tandai sebagai isNew
      const newAduan = {
        id: e.id,
        judul: e.judul,
        pesan: e.pesan,
        user: {
          id: e.user?.id,
          name: e.user?.name || "Anonim",
        },
        created_at: e.created_at,
        isNew: true,
      };

      setAduans((prev) => {
        // Cegah duplikasi jika id sudah ada
        const exists = prev.some((item) => item.id === e.id);
        if (exists) return prev;

        // Taruh di paling atas
        return [newAduan, ...prev];
      });
    });

    // 🔹 Bersihkan listener saat komponen unmount
    return () => {
      channel.stopListening("AduanCreated");
      echo.leave(`private-rt.${user.rt_id}`);
    };
  }, [user]);

  // 🔹 Fungsi untuk menandai semua sudah dibaca
  const markAllAsRead = () => {
    const updated = aduans.map((a) => ({ ...a, isNew: false }));
    setAduans(updated);
  };

  console.log("Aduans di render:", aduans);

  return (
    <div className="wrapper">
      <Header />

      <div className="content-wrapper">
        <div className="content-header">
          <div className="container-fluid d-flex justify-content-end">
            <button onClick={markAllAsRead} className="btn btn-sm btn-primary">
              Tandai semua sudah dibaca
            </button>
          </div>
        </div>

        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header text-center">
                <h3 className="mb-0">Daftar Aduan</h3>
              </div>

              <div className="card-body p-0">
                {aduans.length > 0 ? (
                  <ul className="list-group list-group-flush">
                    {aduans.map((a) => (
                      <li
                        key={a.id}
                        className="list-group-item d-flex justify-content-between align-items-start"
                      >
                        <div className="flex-grow-1">
                          <h6 className="mb-1 text-primary">
                            <i className="fas fa-bullhorn mr-2"></i>
                            {a.judul || "Tanpa Judul"}
                          </h6>

                          <p
                            className="mb-1 text-muted"
                            style={{ whiteSpace: "pre-line" }}
                          >
                            {a.pesan || "-"}
                          </p>

                          <small className="text-muted">
                            <i className="fas fa-user mr-1"></i>
                            {a.user?.name || "Anonim"} |{" "}
                            <i className="far fa-clock mr-1"></i>
                            {new Date(a.created_at).toLocaleString("id-ID")}
                          </small>
                        </div>

                        {a.isNew && (
                          <span className="badge badge-success align-self-center ml-3">
                            Baru
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-center py-3">Belum ada aduan</p>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      <SideNav />
      <Footer />
    </div>
  );
}
