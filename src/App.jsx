import { useState } from 'react';
import './App.css';

const DANH_MUC = ['Tất cả', 'Cà phê', 'Trà sữa', 'Bánh'];

const makeDrinkThumb = (bg, emoji) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="18" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="44">${emoji}</text></svg>`
  )}`;

const MON_AN = [
  {
    id: 1,
    name: 'Cà phê sữa đá',
    price: '29.000đ',
    note: 'Bán chạy nhất',
    category: 'Cà phê',
    image: makeDrinkThumb('#f3e5d8', '☕'),
  },
  {
    id: 2,
    name: 'Trà đào cam sả',
    price: '35.000đ',
    note: 'Size M / L',
    category: 'Trà sữa',
    image: makeDrinkThumb('#fde8d7', '🍑'),
  },
  {
    id: 3,
    name: 'Matcha đá xay',
    price: '42.000đ',
    note: 'Kem cheese',
    category: 'Trà sữa',
    image: makeDrinkThumb('#dcfce7', '🍵'),
  },
  {
    id: 4,
    name: 'Bánh tiramisu',
    price: '32.000đ',
    note: 'Tươi mỗi ngày',
    category: 'Bánh',
    image: makeDrinkThumb('#fef3c7', '🍰'),
  },
  {
    id: 5,
    name: 'Trà sữa trân châu đường đen',
    price: '38.000đ',
    note: 'Full topping',
    category: 'Trà sữa',
    image: makeDrinkThumb('#f5e6d3', '🧋'),
  },
  {
    id: 6,
    name: 'Bạc xỉu đá',
    price: '30.000đ',
    note: 'Béo ngậy · Ít đắng',
    category: 'Cà phê',
    image: makeDrinkThumb('#ede9fe', '🥛'),
  },
];

function App() {
  const [chonDM, setChonDM] = useState('Tất cả');
  const [daChon, setDaChon] = useState({});

  const danhSachLoc =
    chonDM === 'Tất cả'
      ? MON_AN
      : MON_AN.filter((mon) => mon.category === chonDM);

  const handleChonMon = (id) => {
    setDaChon((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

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
        {danhSachLoc.map((mon) => {
          const soLuong = daChon[mon.id] || 0;
          return (
            <article key={mon.id} className="menu-card">
              <img
                src={mon.image}
                alt={mon.name}
                className="menu-thumb"
                width="64"
                height="64"
              />
              <div className="menu-info">
                <h2>{mon.name}</h2>
                <p>
                  {mon.price} · {mon.note}
                </p>
              </div>
              <button
                type="button"
                className="add-btn"
                onClick={() => handleChonMon(mon.id)}
              >
                {soLuong > 0 ? `+ Chọn (${soLuong})` : '+ Chọn'}
              </button>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default App;
