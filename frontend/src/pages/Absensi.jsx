import { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Absensi = () => {
    const [absensi, setAbsensi] = useState([]);
    const [form, setForm] = useState({ karyawan_id: "" });
    const [showForm, setShowForm] = useState(false);

    const fetchData = async () => {
        // const res = await API.get("/absensi");
        // setAbsensi(res.data.data);
        try {
            const res = await API.get("/absensi");
            setAbsensi(res.data.data);
        } catch (err) {
            toast.error("Gagal memuat data absensi.");
        }
    };

    const handleMasuk = async (e) => {
        e.preventDefault();
        if (!form.karyawan_id) {
            toast.error("ID Karyawan harus diisi!");
            return;
        }

        try {
            // await API.post("/absensi", form);
            // toast.success("Absensi masuk berhasil ditambahkan!");
            // setForm({ karyawan_id: "" });
            // fetchData();
            const karyawanRes = await API.get(`/karyawan/${form.karyawan_id}`);
            if (karyawanRes.data.status === "nonaktif") {
                toast.error("Karyawan nonaktif tidak dapat absen!");
                return;
            }

            // Periksa apakah karyawan sedang cuti
            const cutiRes = await API.get(`/cuti?karyawan_id=${form.karyawan_id}`);
            const sekarang = new Date().toISOString().split("T")[0]; // Tanggal hari ini
            const sedangCuti = cutiRes.data.data.some(
                (cuti) => sekarang >= cuti.tanggal_mulai && sekarang <= cuti.tanggal_selesai
            );
            if (sedangCuti) {
                toast.error("Karyawan sedang cuti dan tidak dapat absen!");
                return;
            }

            await API.post("/absensi", form);
            toast.success("Absensi berhasil ditambahkan!");
            setForm({ karyawan_id: "" });
            fetchData();
        } catch (err) {
            if (err.response?.status === 400) {
                toast.error("Karyawan nonaktif tidak dapat absen!");
            } else if (err.response?.status === 404) {
                toast.error("ID Karyawan tidak ditemukan!");
            } else {
                toast.error("Gagal menambah absensi.");
            }
        }
    };

    const handleKeluar = async (id) => {
        // await API.put(`/absensi/${id}`);
        // fetchData();
        try {
            await API.put(`/absensi/${id}`);
            toast.success("Absensi keluar berhasil diperbarui!");
            fetchData();
        } catch (err) {
            if (err.response?.status === 400) {
                toast.error("Karyawan nonaktif tidak dapat absen keluar!");
            } else if (err.response?.status === 404) {
                toast.error("Data absensi tidak ditemukan!");
            } else {
                toast.error("Gagal memperbarui absensi keluar.");
            }
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="page-inner">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="page-title">Halaman Absensi</h1>
                <div>
                    {showForm ? (
                        <button
                            onClick={() => { setForm({ karyawan_id: "" }); setShowForm(false); }}
                            className="btn-primary"
                        >
                            Batal
                        </button>
                    ) : (
                        <button onClick={() => setShowForm((s) => !s)} className="btn-primary">Absensi</button>
                    )}
                </div>
            </div>

            {showForm && (
                <div className="card-pane mb-6">
                    <form onSubmit={handleMasuk} className="mb-4">
                        <input
                            type="number"
                            placeholder="ID Karyawan"
                            className="border p-2 mr-2 w-1/3"
                            value={form.karyawan_id}
                            onChange={(e) => setForm({ ...form, karyawan_id: e.target.value })}
                        />
                        <button type="submit" className="btn-primary">Absen</button>
                    </form>
                </div>
            )}
            <table className="w-full border-collapse border">
                <thead>
                    <tr>
                        <th className="border p-2">ID</th>
                        <th className="border p-2">ID Karyawan</th>
                        <th className="border p-2">Tanggal</th>
                        <th className="border p-2">Waktu Masuk</th>
                        <th className="border p-2">Waktu Keluar</th>
                        <th className="border p-2">Status</th>
                        <th className="border p-2"></th>
                    </tr>
                </thead>
                <tbody>
                    {absensi.map((item) => (
                        <tr key={item.id}>
                            <td className="border p-2">{item.id}</td>
                            <td className="border p-2">{item.karyawan_id}</td>
                            <td className="border p-2">{item.tanggal}</td>
                            <td className="border p-2">{item.waktu_masuk}</td>
                            <td className="border p-2">{item.waktu_keluar || "-"}</td>
                            <td className="border p-2">{item.status_absensi}</td>
                            <td className="border p-2">
                                {/* <button
                  onClick={() => handleKeluar(item.karyawan_id)}
                  className="bg-green-500 text-white px-4 py-2"
                >
                  Absen Keluar
                </button> */}
                                                                {!item.waktu_keluar && (
                                    <button
                                        onClick={() => handleKeluar(item.id)}
                                        className="btn-primary"
                                    >
                                        Absen Keluar
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Absensi;
