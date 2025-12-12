import { Outlet } from 'react-router-dom'; 
import Navbar from './Navbar';

function Layout() {

  // Style สำหรับพื้นที่เนื้อหาหลัก (Main Content Area)
  const mainContentStyle = {
    backgroundColor: '#fad7f1',
    minHeight: 'calc(100vh - 50px)', // <--- ตัวเลือก: ให้ยืดเต็มหน้าจอ (100vh - ความสูง Navbar โดยประมาณ)
  };


  return (
    <div>
      {/* Navbar แสดงลิงก์ไปยัง Home และ Owner */}
      <Navbar />

      <main className="content-area" style={mainContentStyle}>
        {/* 2. Outlet: พื้นที่สำหรับแสดงเนื้อหาของ Route ลูก (เช่น User, Admin, Home) */}
        <Outlet />
      </main>

    </div>
  );
}

//  3. ต้อง export Component
export default Layout;