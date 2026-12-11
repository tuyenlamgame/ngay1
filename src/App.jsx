import { useState } from 'react';
import './App.css';

const DANH_MUC = ['Tất cả', 'Cà phê', 'Trà sữa', 'Bánh'];

const MON_AN = [
  {
    id: 1,
    name: 'Cà phê sữa đá',
    price: '29.000đ',
    note: 'Bán chạy nhất',
    category: 'Cà phê',
  },
  {
    id: 2,
    name: 'Trà đào cam sả',
    price: '35.000đ',
    note: 'Size M / L',
    category: 'Trà sữa',
  },
  {
    id: 3,
    name: 'Matcha đá xay',
    price: '42.000đ',
    note: 'Kem cheese',
    category: 'Trà sữa',
  },
  {
    id: 4,
    name: 'Bánh tiramisu',
    price: '32.000đ',
    note: 'Tươi mỗi ngày',
    category: 'Bánh',
  },
  {
    id: 5,
    name: 'Trà sữa trân châu đường đen',
    price: '38.000đ',
    note: 'Full topping',
    category: 'Trà sữa',
  },
  {
    id: 6,
    name: 'Bạc xỉu đá',
    price: '30.000đ',
    note: 'Béo ngậy · Ít đắng',
    category: 'Cà phê',
  },
];

function App() {
  const [chonDM, setChonDM] = useState('Tất cả');

  const danhSachLoc =
    chonDM === 'Tất cả'
      ? MON_AN
      : MON_AN.filter((mon) => mon.category === chonDM);

  return (
    <main className="coffee-app">
      <header className="coffee-header">
        <span className="coffee-logo" aria-hidden="true">
          ☕
        </span>
        <h1>ITC Coffee Menu</h1>
      </header>

      <nav className="chip-bar" aria-label="Danh mục đồ uống">
        {DANH_MUC.map((dm) => {
          const isActive = chonDM === dm;
          return (
            <button
              key={dm}
              type="button"
              className={`chip ${isActive ? 'active' : ''}`}
              style={{
                backgroundColor: isActive ? '#0d7e7a' : '#ffffff',
                color: isActive ? '#ffffff' : '#0f172a',
              }}
              onClick={() => setChonDM(dm)}
            >
              {dm}
            </button>
          );
        })}
      </nav>

      <section className="menu-list" aria-label="Danh sách món">
        {danhSachLoc.map((mon) => (
          <article key={mon.id} className="menu-card">
            <h2>{mon.name}</h2>
            <p>
              {mon.price} · {mon.note}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
