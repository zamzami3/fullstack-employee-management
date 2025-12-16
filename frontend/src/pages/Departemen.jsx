import { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Departemen = () => {
  const [departemen, setDepartemen] = useState([]);
  const [form, setForm] = useState({ nama_departemen: "" });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    // const res = await API.get("/departemen");
    // setDepartemen(res.data.data);
    try {
        const res = await API.get("/departemen");
        setDepartemen(res.data.data);
      } catch (err) {
        toast.error("Gagal memuat data departemen.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // await API.post("/departemen", form);
    // fetchData();
    // setForm({ nama_departemen: "" });
    if (!form.nama_departemen) {
        toast.error("Nama Departemen harus diisi!");
        return;
      }
  
      try {
        if (editing) {
          await API.put(`/departemen/${editing}`, form);
          toast.success("Departemen berhasil diperbarui!");
        } else {
          await API.post("/departemen", form);
          toast.success("Departemen berhasil ditambahkan!");
        }
        setForm({ nama_departemen: "" });
        setEditing(null);
        fetchData();
      } catch (err) {
        toast.error("Gagal menyimpan data.");
      }
  };

  const handleEdit = (item) => {
    setForm({ nama_departemen: item.nama_departemen });
    setEditing(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    // await API.delete(`/departemen/${id}`);
    // fetchData();
    try {
        await API.delete(`/departemen/${id}`);
        toast.success("Departemen berhasil dihapus!");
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
        <h1 className="page-title">Halaman Departemen</h1>
        <div>
          {showForm ? (
            <button
              onClick={() => {
                setEditing(null);
                setForm({ nama_departemen: "" });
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
              placeholder="Nama Departemen"
              className="border p-2 mr-2 w-1/2"
              value={form.nama_departemen}
              onChange={(e) => setForm({ nama_departemen: e.target.value })}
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
            <th className="border p-2">Nama Departemen</th>
            <th className="border p-2"></th>
          </tr>
        </thead>
        <tbody>
          {departemen.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.id}</td>
              <td className="border p-2">{item.nama_departemen}</td>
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

export default Departemen;
