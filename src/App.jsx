import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Import Components
import Layout from './components/Layout';
import Home from './views/Home';
import User from './views/user';
import Admin from './views/admin';
import Owner from './views/owner';
import { EmployeeProvider } from './data/EmployeeContext';

// กำหนด Routes ทั้งหมด
const router = createBrowserRouter([
  {
    path: '/',
    // Layout Component ถูกใช้เป็น Parent Route
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'user',
        element: <User />,
      },
      {
        path: 'admin',
        element: <Admin />,
      },
      {
        path: 'owner',
        element: <Owner />,
      },
    ],
  },
]);

function App() {
  // หุ้ม RouterProvider ด้วย EmployeeProvider **
  // ทำให้ทุก Component ภายใน (Layout, Home, User, Admin, Owner) 
  // สามารถใช้ useEmployeeContext() เพื่อเข้าถึง State พนักงานได้
  return (
    <EmployeeProvider>
      <RouterProvider router={router} />
    </EmployeeProvider>
  );
}

export default App;