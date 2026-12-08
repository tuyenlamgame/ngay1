import StudentCard from './components/StudentCard';
import './App.css';

function App() {
  return (
    <main className="student-list-main">
      <h1>Danh sách Sinh viên</h1>

      <div className="card-list">
        <StudentCard
          name="Nguyễn Ngọc Linh"
          major="Kỹ thuật Phần mềm"
          email="linh.nn@sv.edu.vn"
          phone="0901 234 501"
        />

        <StudentCard
          name="Trần Hoàng Minh"
          major="Khoa học Máy tính"
          email="minh.th@sv.edu.vn"
          phone="0901 234 502"
        />
      </div>
    </main>
  );
}

export default App;
