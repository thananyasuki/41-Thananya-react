import { useNavigate } from 'react-router-dom';


export default function Home() {
  // 1. เรียกใช้ Hook useNavigate
  const navigate = useNavigate();

  // 2. ฟังก์ชันสำหรับไปยัง User View
  const handleNavigateToUser = () => {
    navigate('/user'); // นำทางไปที่ path '/user'
  };

  // 3. ฟังก์ชันสำหรับไปยัง Admin View
  const handleNavigateToAdmin = () => {
    navigate('/admin'); // นำทางไปที่ path '/admin'
  };

  return (
    <div>
        <br />
      <h1 className="text-5xl font-bold text-center mt-10 mb-18 text-gray-800">Generation Thailand <br />React - Assessment </h1>

<div className= "flex justify-center gap-18 ">
      <button
        onClick={handleNavigateToUser}
        className="text-white bg-blue-500 px-8 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300 font-semibold transform hover:scale-105 w-60"
      >
        User Home View
      </button>

      {/* ============== ปุ่มสำหรับ Admin View ============== */}
      <button
        onClick={handleNavigateToAdmin}
        className="text-white bg-red-500 px-8 py-3 rounded-lg shadow-md hover:bg-red-700 transition duration-300 font-semibold transform hover:scale-105 w-60"
      >
        Admin Home View
      </button>
      </div>
</div>
  );

}
