import { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

const Karyawan = () => {
  const [karyawan, setKaryawan] = useState([]);
  const [departemen, setDepartemen] = useState([]);
  const [jabatan, setJabatan] = useState([]);
  const [form, setForm] = useState({
    nama_lengkap: "",
    email: "",
    nomor_telepon: "",
    tanggal_lahir: "",
    alamat: "",
    tanggal_masuk: "",
    departemen_id: "",
    jabatan_id: "",
    status: "aktif",
  });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    // const res = await API.get("/karyawan");
    // setKaryawan(res.data.data);
    try {
        const [resKaryawan, resDepartemen, resJabatan] = await Promise.all([
          API.get("/karyawan"),
          API.get("/departemen"),
          API.get("/jabatan"),
        ]);
        console.log("Karyawan:", resKaryawan.data.data);
        console.log("Departemen:", resDepartemen.data.data);
        console.log("Jabatan:", resJabatan.data.data); 
        setKaryawan(resKaryawan.data.data);
        setDepartemen(resDepartemen.data.data);
        setJabatan(resJabatan.data.data);
      } catch (err) {
        toast.error("Gagal memuat data.");
      }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // await API.post("/karyawan", form);
    // fetchData();
    // setForm({ 
    //     nama_lengkap: "", 
    //     email: "", 
    //     nomor_telepon: "",
    //     tanggal_lahir: "",
    //     alamat: "",
    //     tanggal_masuk: "",
    //     departemen_id: "", 
    //     jabatan_id: "",
    //     status: "aktif",
    // });
    const {
        nama_lengkap,
        email,
        departemen_id,
        jabatan_id,
        tanggal_masuk,
      } = form;
  
      // Validasi input
      if (!nama_lengkap || !email || !departemen_id || !jabatan_id || !tanggal_masuk) {
        toast.error("Kolom tidak boleh kosong!");
        return;
      }
  
      try {
        if (editing) {
          await API.put(`/karyawan/${editing}`, form);
          toast.success("Karyawan berhasil diperbarui!");
        } else {
          await API.post("/karyawan", form);
          toast.success("Karyawan berhasil ditambahkan!");
        }
        setForm({
          nama_lengkap: "",
          email: "",
          nomor_telepon: "",
          tanggal_lahir: "",
          alamat: "",
          tanggal_masuk: "",
          departemen_id: "",
          jabatan_id: "",
          status: "aktif",
        });
        setEditing(null);
        fetchData();
      } catch (err) {
        if (err.response?.status === 404) {
          toast.error("Departemen atau Jabatan tidak ditemukan!");
        } else {
          toast.error("Gagal menyimpan data.");
        }
      }
  };

  const handleEdit = (item) => {
    setForm({
      nama_lengkap: item.nama_lengkap,
      email: item.email,
      nomor_telepon: item.nomor_telepon,
      tanggal_lahir: item.tanggal_lahir,
      alamat: item.alamat,
      tanggal_masuk: item.tanggal_masuk,
      departemen_id: item.departemen_id,
      jabatan_id: item.jabatan_id,
      status: item.status,
    });
    setEditing(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    // await API.delete(`/karyawan/${id}`);
    // fetchData();
    try {
        await API.delete(`/karyawan/${id}`);
        toast.success("Karyawan berhasil dihapus!");
        fetchData();
      } catch (err) {
        toast.error("Gagal menghapus data.");
      }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setForm({
      nama_lengkap: "",
      email: "",
      nomor_telepon: "",
      tanggal_lahir: "",
      alamat: "",
      tanggal_masuk: "",
      departemen_id: "",
      jabatan_id: "",
      status: "aktif",
    });
  };

  return (
    <div className="page-inner">
      <div className="flex items-center justify-between mb-4">
        <h1 className="page-title">Halaman Karyawan</h1>
        <div>
          {showForm ? (
            <button
              onClick={() => {
                setEditing(null);
                resetForm();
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
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Nama Lengkap"
          className="border p-2"
          value={form.nama_lengkap}
          onChange={(e) =>
            setForm({ ...form, nama_lengkap: e.target.value })
          }
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Nomor Telepon"
          maxLength="15"
          className="border p-2"
          value={form.nomor_telepon}
          onChange={(e) => setForm({ ...form, nomor_telepon: e.target.value })}
        />
        <input
          type="date"
          placeholder="Tanggal Lahir"
          className="border p-2"
          value={form.tanggal_lahir}
          onChange={(e) => setForm({ ...form, tanggal_lahir: e.target.value })}
        />
        <input
          placeholder="Alamat"
          className="border p-2"
          rows="3"
          value={form.alamat}
          onChange={(e) => setForm({ ...form, alamat: e.target.value })}
        ></input>
        <input
          type="date"
          placeholder="Tanggal Masuk"
          className="border p-2"
          value={form.tanggal_masuk}
          onChange={(e) => setForm({ ...form, tanggal_masuk: e.target.value })}
        />
        {/* <input
          type="number"
          placeholder="ID Departemen"
          className="border p-2"
          value={form.departemen_id}
          onChange={(e) => setForm({ ...form, departemen_id: e.target.value })}
        /> */}
        <select
          className="border p-2"
          value={form.departemen_id}
          onChange={(e) =>
            setForm({ ...form, departemen_id: e.target.value })
          }
        >
          <option value="">Pilih Departemen</option>
          {departemen.map((d) => (
            <option key={d.id} value={d.id}>
              {d.nama_departemen}
            </option>
          ))}
        </select>
        {/* <input
          type="number"
          placeholder="ID Jabatan"
          className="border p-2 mr-2"
          value={form.jabatan_id}
          onChange={(e) => setForm({ ...form, jabatan_id: e.target.value })}
        /> */}
        <select
          className="border p-2"
          value={form.jabatan_id}
          onChange={(e) => setForm({ ...form, jabatan_id: e.target.value })}
        >
          <option value="">Pilih Jabatan</option>
          {jabatan.map((j) => (
            <option key={j.id} value={j.id}>
              {j.nama_jabatan}
            </option>
          ))}
        </select>
        <select
          className="border p-2"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="aktif">Aktif</option>
          <option value="nonaktif">Nonaktif</option>
        </select>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 col-span-2"
        >
          {editing ? "Update" : "Tambah"}
        </button>
          </form>
        </div>
      )}
      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Nama Lengkap</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">No Telp</th>
            <th className="border p-2">Tanggal Lahir</th>
            <th className="border p-2">Alamat</th>
            <th className="border p-2">Tanggal Masuk</th>
            <th className="border p-2">Departemen</th>
            <th className="border p-2">Jabatan</th>
            <th className="border p-2">Status</th>
            <th className="border p-2"> </th>
          </tr>
        </thead>
        <tbody>
          {karyawan.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.id}</td>
              <td className="border p-2">{item.nama_lengkap}</td>
              <td className="border p-2">{item.email}</td>
              <td className="border p-2">{item.nomor_telepon}</td>
              <td className="border p-2">{item.tanggal_lahir}</td>
              <td className="border p-2">{item.alamat}</td>
              <td className="border p-2">{item.tanggal_masuk}</td>
              <td className="border p-2">{item.departemen_id || "Tidak Ditemukan"}</td>
              <td className="border p-2">{item.jabatan_id || "Tidak Ditemukan"}</td>
              <td className="border p-2">{item.status}</td>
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

export default Karyawan;
