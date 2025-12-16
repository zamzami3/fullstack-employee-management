import { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Gaji = () => {
  const [gaji, setGaji] = useState([]);
  const [form, setForm] = useState({
    karyawan_id: "",
    bulan: "",
    gaji_pokok: "",
    tunjangan: "",
    potongan: "",
  });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    // const res = await API.get("/gaji");
    // setGaji(res.data.data);
    try {
        const res = await API.get("/gaji");
        setGaji(res.data.data);
      } catch (err) {
        toast.error("Gagal memuat data gaji.");
      }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // const total_gaji =
    //   parseFloat(form.gaji_pokok) +
    //   parseFloat(form.tunjangan) -
    //   parseFloat(form.potongan);
    // await API.post("/gaji", { ...form, total_gaji });
    // fetchData();
    // setForm({
    //   karyawan_id: "",
    //   bulan: "",
    //   gaji_pokok: "",
    //   tunjangan: "",
    //   potongan: "",
    // });
    const { karyawan_id, bulan, gaji_pokok, tunjangan, potongan } = form;

    if (!karyawan_id || !bulan || !gaji_pokok) {
      toast.error("ID Karyawan, Bulan, dan Gaji Pokok harus diisi!");
      return;
    }

    try {
      const payload = {
        karyawan_id,
        bulan,
        gaji_pokok: parseFloat(gaji_pokok),
        tunjangan: parseFloat(tunjangan || 0),
        potongan: parseFloat(potongan || 0),
      };

      if (editing) {
        await API.put(`/gaji/${editing}`, payload);
        toast.success("Data gaji berhasil diperbarui!");
      } else {
        await API.post("/gaji", payload);
        toast.success("Data gaji berhasil ditambahkan!");
      }

      setForm({ karyawan_id: "", bulan: "", gaji_pokok: "", tunjangan: "", potongan: "" });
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
      bulan: item.bulan,
      gaji_pokok: item.gaji_pokok,
      tunjangan: item.tunjangan,
      potongan: item.potongan,
    });
    setEditing(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    // await API.delete(`/gaji/${id}`);
    // fetchData();
    try {
        await API.delete(`/gaji/${id}`);
        toast.success("Data gaji berhasil dihapus!");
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
        <h1 className="page-title">Halaman Gaji</h1>
        <div>
          {showForm ? (
            <button
              onClick={() => {
                setEditing(null);
                setForm({ karyawan_id: "", bulan: "", gaji_pokok: "", tunjangan: "", potongan: "" });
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
              type="text"
              placeholder="Bulan"
              className="border p-2"
              value={form.bulan}
              onChange={(e) => setForm({ ...form, bulan: e.target.value })}
            />
            <input
              type="number"
              placeholder="Gaji Pokok"
              className="border p-2"
              value={form.gaji_pokok}
              onChange={(e) => setForm({ ...form, gaji_pokok: e.target.value })}
            />
            <input
              type="number"
              placeholder="Tunjangan"
              className="border p-2"
              value={form.tunjangan}
              onChange={(e) => setForm({ ...form, tunjangan: e.target.value })}
            />
            <input
              type="number"
              placeholder="Potongan"
              className="border p-2"
              value={form.potongan}
              onChange={(e) => setForm({ ...form, potongan: e.target.value })}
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
            <th className="border p-2">Bulan</th>
            <th className="border p-2">Gaji Pokok</th>
            <th className="border p-2">Tunjangan</th>
            <th className="border p-2">Potongan</th>
            <th className="border p-2">Total Gaji</th>
            <th className="border p-2"> </th>
          </tr>
        </thead>
        <tbody>
          {gaji.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.id}</td>
              <td className="border p-2">{item.karyawan_id}</td>
              <td className="border p-2">{item.bulan}</td>
              <td className="border p-2">{item.gaji_pokok}</td>
              <td className="border p-2">{item.tunjangan}</td>
              <td className="border p-2">{item.potongan}</td>
              <td className="border p-2">{item.total_gaji}</td>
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

export default Gaji;
