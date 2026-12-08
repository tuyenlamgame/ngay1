import { useMemo, useState } from 'react'
import './App.css'

const STUDENTS = [
  {
    id: 1,
    mssv: '501250546',
    name: 'Ngô Thanh Tuyền',
    className: '34',
    major: 'Công nghệ thông tin',
    email: 'tuyen.501250546@sv.edu.vn',
    gpa: 3.65,
    status: 'Đang học',
  },
  {
    id: 2,
    mssv: '501250547',
    name: 'Nguyễn Minh Anh',
    className: '34',
    major: 'Công nghệ thông tin',
    email: 'anh.501250547@sv.edu.vn',
    gpa: 3.72,
    status: 'Đang học',
  },
  {
    id: 3,
    mssv: '501250548',
    name: 'Trần Hoàng Bảo',
    className: '34',
    major: 'Kỹ thuật phần mềm',
    email: 'bao.501250548@sv.edu.vn',
    gpa: 3.45,
    status: 'Đang học',
  },
  {
    id: 4,
    mssv: '501250549',
    name: 'Lê Thị Thu Hà',
    className: '34',
    major: 'Hệ thống thông tin',
    email: 'ha.501250549@sv.edu.vn',
    gpa: 3.88,
    status: 'Đang học',
  },
  {
    id: 5,
    mssv: '501250550',
    name: 'Phạm Quốc Huy',
    className: '34',
    major: 'Công nghệ thông tin',
    email: 'huy.501250550@sv.edu.vn',
    gpa: 3.21,
    status: 'Đang học',
  },
  {
    id: 6,
    mssv: '501250551',
    name: 'Võ Ngọc Khánh',
    className: '35',
    major: 'Khoa học máy tính',
    email: 'khanh.501250551@sv.edu.vn',
    gpa: 3.54,
    status: 'Đang học',
  },
  {
    id: 7,
    mssv: '501250552',
    name: 'Đặng Gia Kiệt',
    className: '35',
    major: 'An toàn thông tin',
    email: 'kiet.501250552@sv.edu.vn',
    gpa: 3.12,
    status: 'Bảo lưu',
  },
  {
    id: 8,
    mssv: '501250553',
    name: 'Bùi Thảo My',
    className: '35',
    major: 'Kỹ thuật phần mềm',
    email: 'my.501250553@sv.edu.vn',
    gpa: 3.79,
    status: 'Đang học',
  },
  {
    id: 9,
    mssv: '501250554',
    name: 'Hoàng Đức Phúc',
    className: '34',
    major: 'Công nghệ thông tin',
    email: 'phuc.501250554@sv.edu.vn',
    gpa: 3.4,
    status: 'Đang học',
  },
  {
    id: 10,
    mssv: '501250555',
    name: 'Đỗ Thanh Trúc',
    className: '35',
    major: 'Hệ thống thông tin',
    email: 'truc.501250555@sv.edu.vn',
    gpa: 3.6,
    status: 'Đang học',
  },
]

function App() {
  const [search, setSearch] = useState('')
  const [selectedClass, setSelectedClass] = useState('Tất cả')

  const classes = useMemo(
    () => ['Tất cả', ...new Set(STUDENTS.map((s) => s.className))],
    []
  )

  const filteredStudents = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    return STUDENTS.filter((student) => {
      const matchesClass =
        selectedClass === 'Tất cả' || student.className === selectedClass
      const matchesSearch =
        !keyword ||
        student.name.toLowerCase().includes(keyword) ||
        student.mssv.toLowerCase().includes(keyword) ||
        student.major.toLowerCase().includes(keyword)
      return matchesClass && matchesSearch
    })
  }, [search, selectedClass])

  const averageGpa = useMemo(() => {
    if (filteredStudents.length === 0) return '0.00'
    const total = filteredStudents.reduce((sum, s) => sum + s.gpa, 0)
    return (total / filteredStudents.length).toFixed(2)
  }, [filteredStudents])

  return (
    <main className="student-page">
      <header className="page-header">
        <div>
          <span className="badge">Chuyên ngành Công nghệ thông tin</span>
          <h1>Danh sách 10 sinh viên</h1>
          <p className="subtitle">
            Sinh viên thực hiện: <strong>Ngô Thanh Tuyền</strong> · MSSV:{' '}
            <code>501250546</code> · Lớp: <code>34</code>
          </p>
        </div>
        <div className="stats">
          <div className="stat-card">
            <span className="stat-label">Hiển thị</span>
            <strong className="stat-value">
              {filteredStudents.length} / {STUDENTS.length}
            </strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">GPA trung bình</span>
            <strong className="stat-value">{averageGpa}</strong>
          </div>
        </div>
      </header>

      <section className="toolbar" aria-label="Bộ lọc sinh viên">
        <input
          type="search"
          className="search-input"
          placeholder="Tìm theo họ tên, MSSV hoặc chuyên ngành..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-group">
          {classes.map((cls) => (
            <button
              key={cls}
              type="button"
              className={`filter-btn ${selectedClass === cls ? 'active' : ''}`}
              onClick={() => setSelectedClass(cls)}
            >
              {cls === 'Tất cả' ? 'Tất cả lớp' : `Lớp ${cls}`}
            </button>
          ))}
        </div>
      </section>

      <section className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>MSSV</th>
              <th>Họ và tên</th>
              <th>Lớp</th>
              <th>Chuyên ngành</th>
              <th>Email</th>
              <th>GPA</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>
                    <code>{student.mssv}</code>
                  </td>
                  <td className="student-name">{student.name}</td>
                  <td>Lớp {student.className}</td>
                  <td>{student.major}</td>
                  <td className="student-email">{student.email}</td>
                  <td>
                    <strong>{student.gpa.toFixed(2)}</strong>
                  </td>
                  <td>
                    <span
                      className={`status-pill ${
                        student.status === 'Đang học'
                          ? 'status-active'
                          : 'status-hold'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="empty-state">
                  Không tìm thấy sinh viên nào phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
