import StudentCard from './components/StudentCard';
import './App.css';

function App() {
  return (
    <main className="student-list-main">
      <h1>Danh sách 10 Sinh viên</h1>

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

        <StudentCard
          name="Ngô Thanh Tuyền"
          major="Công nghệ Thông tin"
          email="tuyen.nt@sv.edu.vn"
          phone="0901 234 503"
        />

        <StudentCard
          name="Lê Thị Thu Hà"
          major="Hệ thống Thông tin"
          email="ha.ltt@sv.edu.vn"
          phone="0901 234 504"
        />

        <StudentCard
          name="Phạm Quốc Huy"
          major="Công nghệ Thông tin"
          email="huy.pq@sv.edu.vn"
          phone="0901 234 505"
        />

        <StudentCard
          name="Võ Ngọc Khánh"
          major="Khoa học Máy tính"
          email="khanh.vn@sv.edu.vn"
          phone="0901 234 506"
        />

        <StudentCard
          name="Đặng Gia Kiệt"
          major="An toàn Thông tin"
          email="kiet.dg@sv.edu.vn"
          phone="0901 234 507"
        />

        <StudentCard
          name="Bùi Thảo My"
          major="Kỹ thuật Phần mềm"
          email="my.bt@sv.edu.vn"
          phone="0901 234 508"
        />

        <StudentCard
          name="Hoàng Đức Phúc"
          major="Công nghệ Thông tin"
          email="phuc.hd@sv.edu.vn"
          phone="0901 234 509"
        />

        <StudentCard
          name="Đỗ Thanh Trúc"
          major="Hệ thống Thông tin"
          email="truc.dt@sv.edu.vn"
          phone="0901 234 510"
        />
      </div>
    </main>
  );
}

export default App;
