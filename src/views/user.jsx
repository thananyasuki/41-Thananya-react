import { useEmployeeContext } from '../data/EmployeeContext';
import { useNavigate } from 'react-router-dom';

export default function User() {

     // 1. เรียกใช้ Hook useNavigate
  const navigate = useNavigate();

  // 2. ฟังก์ชันสำหรับไปยัง User
  const handleNavigateToUser = () => {
    navigate('/user'); // นำทางไปที่ path '/user'
  };

  // 3. ฟังก์ชันสำหรับไปยัง Admin
  const handleNavigateToAdmin = () => {
    navigate('/admin'); // นำทางไปที่ path '/admin'
  };

  const { employees, isLoading } = useEmployeeContext();

  if (isLoading) return <h2>กำลังโหลดข้อมูลพนักงาน...</h2>;
  
  // ----------------------------------------------------------------
  // ฟังก์ชันช่วยในการแยกชื่อและนามสกุล
  // เนื่องจากข้อมูล API บางรายการอาจถูกสร้างโดย
  // ที่รวมชื่อ/นามสกุลไว้ในฟิลด์ name
  // ----------------------------------------------------------------
  const splitFullName = (emp) => {
      if (emp.name && emp.lastname) {
          return { firstName: emp.name, lastName: emp.lastname };
      }
      
      // Fallback: ถ้า API ส่งแค่ฟิลด์ name ที่รวมกันมา (จาก Mock data เริ่มต้น)
      const parts = emp.name ? emp.name.split(' ') : ['', ''];
      const firstName = parts[0] || ''; 
      const lastName = parts.slice(1).join(' ') || ''; 
      return { firstName, lastName };
  };

  return (
    <div>
      <br />
      <h1 className="text-5xl font-bold text-center mt-10 mb-18 text-gray-800">Generation Thailand <br />Home -User View </h1>

      {/* ============== ปุ่มสำหรับ User View ============== */}
      <div className= "flex justify-center gap-18 ">
      <button onClick={handleNavigateToUser}
        className="text-white bg-blue-500 px-8 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300 font-semibold transform hover:scale-105 w-60"
      >User Home View</button>

      {/* ============== ปุ่มสำหรับ Admin View ============== */}
      <button
        onClick={handleNavigateToAdmin}
        className="text-white bg-red-500 px-8 py-3 rounded-lg shadow-md hover:bg-red-700 transition duration-300 font-semibold transform hover:scale-105 w-60"
      >Admin Home View</button>
      </div>


      <div style={{ maxWidth: '800px', margin: '70px auto', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundImage: 'linear-gradient(to right, #cbfefd, #ecd8fe)', textAlign: 'center', color: '#000000' }}>
              <th style={{ padding: '15px', border: '2px solid #000000' }}>ชื่อ (Name)</th>
              <th style={{ padding: '15px', border: '2px solid #000000' }}>นามสกุล (Last Name)</th>
              <th style={{ padding: '15px', border: '2px solid #000000' }}>ตำแหน่ง (Position)</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(emp => {
              const { firstName, lastName } = splitFullName(emp);
              return (
                <tr key={emp.id} style={{ backgroundImage: 'linear-gradient(to right, #ffe8bf,#fecbf8)', color: '#000000' }}>
                  <td style={{ padding: '15px', border: '2px solid #606060' }}>{firstName}</td>
                  <td style={{ padding: '15px', border: '2px solid #606060' }}>{lastName}</td>
                  <td style={{ padding: '15px', border: '2px solid #606060' }}>{emp.position}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

      </div>
    </div>
  );
}