import { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Cuti = () => {
  const [cuti, setCuti] = useState([]);
  const [form, setForm] = useState({
    karyawan_id: "",
    tanggal_mulai: "",
    tanggal_selesai: "",
    jenis_cuti: "",
  });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    try {
      const res = await API.get("/cuti");
      setCuti(res.data.data);
    } catch (err) {
      toast.error("Gagal memuat data.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.karyawan_id ||
      !form.tanggal_mulai ||
      !form.tanggal_selesai ||
      !form.jenis_cuti
    ) {
      toast.error("Semua kolom harus diisi!");
      return;
    }

    // await API.post("/cuti", form);
    // fetchData();
    // setForm({
    //   karyawan_id: "",
    //   tanggal_mulai: "",
    //   tanggal_selesai: "",
    //   jenis_cuti: "",
    // });
    try {
      if (editing) {
        await API.put(`/cuti/${editing}`, form);
        toast.success("Cuti berhasil diperbarui!");
      } else {
        await API.post("/cuti", form);
        toast.success("Cuti berhasil ditambahkan!");
      }
      setForm({
        karyawan_id: "",
        tanggal_mulai: "",
        tanggal_selesai: "",
        jenis_cuti: "",
      });
      setEditing(null);
      fetchData();
    } catch (err) {
      if (err.response?.status === 404) {
        toast.error("ID Karyawan tidak ditemukan!");
      } else {
        toast.error("Gagal menyimpan data.");
      }
    }
  };

  const handleEdit = (item) => {
    setForm({
      karyawan_id: item.karyawan_id,
      tanggal_mulai: item.tanggal_mulai,
      tanggal_selesai: item.tanggal_selesai,
      jenis_cuti: item.jenis_cuti,
    });
    setEditing(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    // await API.delete(`/cuti/${id}`);
    // fetchData();
    try {
      await API.delete(`/cuti/${id}`);
      toast.success("Cuti berhasil dihapus!");
      fetchData();
    } catch (err) {
      toast.error("Gagal menghapus data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="page-inner">
      <div className="flex items-center justify-between mb-4">
        <h1 className="page-title">Halaman Cuti</h1>
        <div>
          {showForm ? (
            <button
              onClick={() => {
                setEditing(null);
                setForm({ karyawan_id: "", tanggal_mulai: "", tanggal_selesai: "", jenis_cuti: "" });
                setShowForm(false);
              }}
              className="btn-primary"
            >
              Batal
            </button>
          ) : (
            <button
              onClick={() => setShowForm((s) => !s)}
              className="btn-primary"
            >
              Tambah
            </button>
          )}
        </div>
      </div>

      {showForm && (
        <div className="card-pane mb-6">
          <form onSubmit={handleSubmit} className="mb-4 grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="ID Karyawan"
              className="border p-2"
              value={form.karyawan_id}
              onChange={(e) => setForm({ ...form, karyawan_id: e.target.value })}
            />
            <input
              type="date"
              placeholder="Tanggal Mulai"
              className="border p-2"
              value={form.tanggal_mulai}
              onChange={(e) => setForm({ ...form, tanggal_mulai: e.target.value })}
            />
            <input
              type="date"
              placeholder="Tanggal Selesai"
              className="border p-2"
              value={form.tanggal_selesai}
              onChange={(e) => setForm({ ...form, tanggal_selesai: e.target.value })}
            />
            <input
              type="text"
              placeholder="Jenis Cuti"
              className="border p-2"
              value={form.jenis_cuti}
              onChange={(e) => setForm({ ...form, jenis_cuti: e.target.value })}
            />
            <div className="col-span-2">
              <button type="submit" className="btn-primary w-full">
                {editing ? "Update" : "Tambah"}
              </button>
            </div>
          </form>
        </div>
      )}
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">ID Karyawan</th>
            <th className="border p-2">Tanggal Mulai</th>
            <th className="border p-2">Tanggal Selesai</th>
            <th className="border p-2">Jenis Cuti</th>
            <th className="border p-2"></th>
          </tr>
        </thead>
        <tbody>
          {cuti.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.id}</td>
              <td className="border p-2">{item.karyawan_id}</td>
              <td className="border p-2">{item.tanggal_mulai}</td>
              <td className="border p-2">{item.tanggal_selesai}</td>
              <td className="border p-2">{item.jenis_cuti}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="bg-yellow-500 text-white px-4 py-2 mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-4 py-2"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Cuti;
