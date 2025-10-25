import React, { useEffect, useState } from "react";
import axios from "axios";
import echo from "../../services/echo";

export default function ChatRT({ rtId }) {
  const [aduans, setAduans] = useState([]);
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    axios.get("/api/aduan").then((res) => setAduans(res.data));

    echo.channel(`aduan.${rtId}`).listen(".aduan.created", (e) => {
      setAduans((prev) => [e.aduan, ...prev]);
    });
  }, [rtId]);

  const kirimAduan = async () => {
    await axios.post("/api/aduan", {
      rt_id: rtId,
      judul: "Aduan Baru",
      pesan,
    });
    setPesan("");
  };

  return (
    <div className="p-4">
      <h2 className="font-bold text-lg mb-2">Aduan Warga ke RT {rtId}</h2>
      <ul className="mb-4">
        {aduans.map((a) => (
          <li key={a.id}>
            <strong>{a.judul}</strong>: {a.pesan}
          </li>
        ))}
      </ul>

      <textarea
        value={pesan}
        onChange={(e) => setPesan(e.target.value)}
        placeholder="Tulis aduan..."
        className="border p-2 w-full mb-2"
      />
      <button
        onClick={kirimAduan}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Kirim
      </button>
    </div>
  );
}
