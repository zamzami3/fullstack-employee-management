import { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Jabatan = () => {
  const [jabatan, setJabatan] = useState([]);
  const [form, setForm] = useState({ nama_jabatan: "" });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    // const res = await API.get("/jabatan");
    // setJabatan(res.data.data);
    try {
        const res = await API.get("/jabatan");
        setJabatan(res.data.data);
      } catch (err) {
        toast.error("Gagal memuat data jabatan.");
      }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // await API.post("/jabatan", form);
    // fetchData();
    // setForm({ nama_jabatan: "" });
    if (!form.nama_jabatan) {
        toast.error("Nama Jabatan harus diisi!");
        return;
      }
  
      try {
        if (editing) {
          await API.put(`/jabatan/${editing}`, form);
          toast.success("Data jabatan berhasil diperbarui!");
        } else {
          await API.post("/jabatan", form);
          toast.success("Data jabatan berhasil ditambahkan!");
        }
        setForm({ nama_jabatan: "" });
        setEditing(null);
        fetchData();
      } catch (err) {
        toast.error("Gagal menyimpan data.");
      }
  };

  const handleEdit = (item) => {
    setForm({ nama_jabatan: item.nama_jabatan });
    setEditing(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    // await API.delete(`/jabatan/${id}`);
    // fetchData();
    try {
        await API.delete(`/jabatan/${id}`);
        toast.success("Data jabatan berhasil dihapus!");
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
        <h1 className="page-title">Halaman Jabatan</h1>
        <div>
          {showForm ? (
            <button
              onClick={() => {
                setEditing(null);
                setForm({ nama_jabatan: "" });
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
          <form onSubmit={handleSubmit} className="mb-4">
            <input
              type="text"
              placeholder="Nama Jabatan"
              className="border p-2 mr-2 w-1/2"
              value={form.nama_jabatan}
              onChange={(e) => setForm({ nama_jabatan: e.target.value })}
            />
            <button type="submit" className="btn-primary">
              {editing ? "Update" : "Tambah"}
            </button>
          </form>
        </div>
      )}
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Nama Jabatan</th>
            <th className="border p-2"> </th>
          </tr>
        </thead>
        <tbody>
          {jabatan.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.id}</td>
              <td className="border p-2">{item.nama_jabatan}</td>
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

export default Jabatan;
