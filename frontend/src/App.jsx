import { useEffect, useState } from 'react';
import './App.css';

// Alamat REST API NestJS
const API_URL = 'http://localhost:3000/students';

const emptyForm = {
  name: '',
  email: '',
  major: '',
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  // GET Mahasiswa
  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Gagal mengambil data');
      }

      const data = await response.json();

      setStudents(data);
      setError('');
    } catch (err) {
      setError(err.message);
      console.error(err);
    }
  };

  // Mengambil data ketika halaman dibuka
  useEffect(() => {
    fetchStudents();
  }, []);

  // Mengubah nilai input form
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  // POST dan PATCH Mahasiswa
  const handleSubmit = async (event) => {
    event.preventDefault();

    const url = editingId
      ? `${API_URL}/${editingId}`
      : API_URL;

    const method = editingId ? 'PATCH' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Gagal menyimpan data');
      }

      setForm(emptyForm);
      setEditingId(null);

      await fetchStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  // Memasukkan data mahasiswa ke form edit
  const handleEdit = (student) => {
    setEditingId(student.id);

    setForm({
      name: student.name,
      email: student.email,
      major: student.major,
    });
  };

  // Membatalkan edit
  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // DELETE Mahasiswa
  const handleDelete = async (id) => {
    if (!window.confirm('Hapus mahasiswa ini?')) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: 'DELETE',
        },
      );

      if (!response.ok) {
        throw new Error('Gagal menghapus data');
      }

      if (editingId === id) {
        handleCancel();
      }

      await fetchStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container">
      <header>
        <h1>Data Mahasiswa</h1>
        <p>Sistem Pengelolaan Data Mahasiswa</p>
      </header>

      {error && (
        <div className="error">{error}</div>
      )}

      <section className="panel">
        <h2>
          {editingId
            ? 'Edit Mahasiswa'
            : 'Tambah Mahasiswa'}
        </h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Nama</label>

          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nama mahasiswa"
            required
          />

          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email mahasiswa"
            required
          />

          <label htmlFor="major">Program Studi</label>

          <input
            id="major"
            name="major"
            value={form.major}
            onChange={handleChange}
            placeholder="Program studi"
            required
          />

          <div className="actions">
            <button type="submit">
              {editingId ? 'Simpan' : 'Tambah'}
            </button>

            {editingId && (
              <button
                type="button"
                className="secondary"
                onClick={handleCancel}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Daftar Mahasiswa</h2>

        <p>Total mahasiswa: {students.length}</p>

        <div className="student-list">
          {students.length === 0 && (
            <p>Belum ada data mahasiswa.</p>
          )}

          {students.map((student) => (
            <article
              className="student-card"
              key={student.id}
            >
              <div className="student-info">
                <h3>{student.name}</h3>
                <p>{student.email}</p>
                <p>{student.major}</p>
              </div>

              <div className="actions">
                <button
                  className="edit"
                  onClick={() => handleEdit(student)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() =>
                    handleDelete(student.id)
                  }
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;