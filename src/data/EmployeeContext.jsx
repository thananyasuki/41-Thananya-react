import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios'; // 1. ต้อง import axios

// ----------------------------------------------------
// 1. สร้าง Context Object
// ----------------------------------------------------
export const EmployeeContext = createContext(null);

// ----------------------------------------------------
// 2. สร้าง Custom Hook สำหรับเรียกใช้ Context
// ----------------------------------------------------
export const useEmployeeContext = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployeeContext ต้องถูกใช้ภายใน EmployeeProvider');
  }
  return context;
};

// ----------------------------------------------------
// 3. สร้าง Provider Component (ตัวจัดการ State และ Logic)
// ----------------------------------------------------

// Mock API URL
const API_BASE_URL = 'https://67eca027aa794fb3222e43e2.mockapi.io/members'; 

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function: อ่าน (Read) ข้อมูลพนักงานทั้งหมด 
  const fetchEmployees = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // ดึงข้อมูลจาก API 
      const response = await axios.get(API_BASE_URL);
      setEmployees(response.data); 
    } catch (err) {
      console.error('Fetch Employees Error:', err);
      setError('ไม่สามารถโหลดข้อมูลพนักงานได้');

      setEmployees([]); // ตั้งค่าเป็น Array ว่าง เพื่อป้องกัน Error
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Effect: ดึงข้อมูลพนักงานครั้งแรกตอน Component ถูก Mount
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Function: สร้าง (Create) พนักงานใหม่ (POST)
  const createEmployee = useCallback(async (newEmployeeData) => {
    try {
      console.log('API: POST - กำลังสร้างพนักงานใหม่:', newEmployeeData);

      // ใช้ axios.post เพื่อส่งข้อมูลไปยัง API จริง
      const response = await axios.post(API_BASE_URL, newEmployeeData);
      const createdEmployee = response.data;

      // 3. อัปเดต State โดยการเพิ่มพนักงานใหม่เข้าไปใน Array
      setEmployees(prevEmployees => [...prevEmployees, createdEmployee]);


    } catch (err) {
      console.error('Create Employee Error:', err);
      setError('ไม่สามารถสร้างพนักงานได้');
    }
  }, []);

  // Function: ลบ (Delete) พนักงาน (DELETE)
  const deleteEmployee = useCallback(async (employeeId) => {
    try {
      console.log('API: DELETE - กำลังลบพนักงาน ID:', employeeId);

      // ใช้ axios.delete เพื่อลบข้อมูลจาก API จริง
      await axios.delete(`${API_BASE_URL}/${employeeId}`);

      // อัปเดต State โดยการกรองพนักงานที่ถูกลบออกไป
      setEmployees(prevEmployees => prevEmployees.filter(emp => emp.id !== employeeId));

    } catch (err) {
      console.error('Delete Employee Error:', err);
      setError('ไม่สามารถลบพนักงานได้');
    }
  }, []);

  const contextValue = useMemo(() => ({
    employees,
    isLoading,
    error,
    fetchEmployees,
    createEmployee,
    deleteEmployee,
  }), [employees, isLoading, error, fetchEmployees, createEmployee, deleteEmployee]);

  return (
    <EmployeeContext.Provider value={contextValue}>
      {children}
    </EmployeeContext.Provider>
  );
}