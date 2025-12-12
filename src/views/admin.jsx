import React, { useState } from 'react';
import { useEmployeeContext } from '../data/EmployeeContext'; 
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const navigate = useNavigate();
  const handleNavigateToUser = () => {
    navigate('/user');
  };

  const handleNavigateToAdmin = () => {
  };

  // 1. ดึง State และ Functions จาก Context
  const { employees, isLoading, deleteEmployee, createEmployee } = useEmployeeContext();
  
  // 2. State สำหรับ Controlled Form Inputs
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState(''); 
  const [position, setPosition] = useState('');


  // 3. Logic สำหรับการ Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !lastname || !position) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    // ส่ง Name, Lastname, Position เป็น 3 ฟิลด์แยกกัน
    const newEmployee = {
      name,         // ส่งเฉพาะชื่อ
      lastname,     // ส่งเฉพาะนามสกุล
      position,
    };

    createEmployee(newEmployee);

    // รีเซ็ต Form หลังการส่ง
    setName('');
    setLastname('');
    setPosition('');
  };

  // 4. Logic สำหรับการลบ (มาจาก Context)
  const handleDelete = (id) => {
    if (window.confirm('คุณแน่ใจหรือไม่ที่จะลบพนักงาน ID: ' + id)) {
      deleteEmployee(id);
    }
  };

  if (isLoading) return <h2>กำลังโหลดข้อมูลพนักงาน...</h2>;

  return (
    <div>
      <br />
      <h1 className="text-5xl font-bold text-center mt-10 mb-18 text-gray-800">Generation Thailand <br />Home - Admin View </h1>

      <div className= "flex justify-center gap-18 ">
      <button
        onClick={handleNavigateToUser}
        className="text-white bg-blue-500 px-8 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300 font-semibold transform hover:scale-105 w-60"
      >User Home View
      </button>

      {/* ============== ปุ่มสำหรับ Admin View ============== */}
      <button
        onClick={handleNavigateToAdmin}
        className="text-white bg-red-500 px-8 py-3 rounded-lg shadow-md hover:bg-red-700 transition duration-300 font-semibold transform hover:scale-105 w-60"
      >Admin Home View
      </button>
      </div>

      {/* ============== ส่วนที่ 1: CREATE FORM ============== */}
      <div style={{  maxWidth: '1300px', margin: '70px auto', marginBottom: '50px', padding: '20px', border: '1px solid #ff4800', borderRadius: '5px', }}>
        <h3 className="text-xl mb-3 font-bold">Create User Here</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '40px' }}>

<input
  type="text"
  placeholder="Name"
  value={name}
  onChange={(e) => setName(e.target.value)} 
  style={{
    maxWidth: '350px',
    border: '2px solid #ff0000',
    borderRadius: '4px',
    color: '#0056b3',
    backgroundColor: '#ffffff'
  }}
/>

<input 
  type="text" 
  placeholder="Last Name" 
  value={lastname} 
  onChange={(e) => setLastname(e.target.value)} 
  style={{
    maxWidth: '350px',
    border: '2px solid #ff0000',
    borderRadius: '4px',
    color: '#0056b3',
    backgroundColor: '#ffffff'
  }}
/>

<input
  type="text"
  placeholder="Position"
  value={position}
  onChange={(e) => setPosition(e.target.value)}
  style={{
    maxWidth: '350px',
    border: '2px solid #ff0000',
    borderRadius: '4px',
    color: '#0056b3',
    backgroundColor: '#ffffff'
  }}
/>

          <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
            save
          </button>
        </form>
      </div>

      {/* ============== ส่วนที่ 2: READ & DELETE TABLE ============== */}
      <div style={{ maxWidth: '1000px', margin: '70px auto',}}>
<h3 className="text-l mb-3 font-bold">รายการพนักงาน</h3>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ 
      backgroundImage: 'linear-gradient(to right, #ff7e5f, #feb47b)',
      color: '#000000', 
      textAlign: 'center' 
  }}>
            <th style={{ padding: '10px', border: '2px solid #ffffff' }}>ชื่อ</th>
            <th style={{ padding: '10px', border: '2px solid #ddd' }}>นามสกุล</th>
            <th style={{ padding: '10px', border: '2px solid #ffffff'}}>ตำแหน่ง</th>
            <th style={{ padding: '10px', border: '2px solid #ffffff' }}>Action</th>
          </tr>
        </thead>


        <tbody>
          {employees.map(emp => {
            // ใช้ emp.name และ emp.lastname ที่มาจาก API โดยตรง
            const firstName = emp.name;
            const lastName = emp.lastname;

            return (
              <tr key={emp.id} style={{ backgroundImage: 'linear-gradient(to right, #b3ddff, #c6fbee)', textAlign: 'center', color: '#0a3d1d' }}>
                {/* ✅ แสดง ชื่อ (First Name) */}
                <td style={{ padding: '10px', border: '2px solid #ffffff' }}>{firstName}</td>
                {/* ✅ แสดง นามสกุล (Last Name) */}
                <td style={{ padding: '10px', border: '2px solid #ffffff' }}>{lastName}</td>
                {/* ✅ แสดง ตำแหน่ง */}
                <td style={{ padding: '10px', border: '2px solid #ffffff' }}>{emp.position}</td>
                <td style={{ padding: '10px', border: '2px solid #ffffff' , textAlign: 'center', }}>

                  <button
                    onClick={() => handleDelete(emp.id)}
                    style={{
                      backgroundColor: 'transparent',
                      color: '#dc3545',
                      border: 'none',
                      padding: '0',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontWeight: 'bold',
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
        </div>
    </div>
  );
}