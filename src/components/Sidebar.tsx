import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
   <>
      <div
        className={`fixed inset-y-0 left-0 w-64 bg-white text-purple-dark min-h-screen p-4 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 transition-transform duration-300 ease-in-out z-40 shadow-lg`}
      >
        {isOpen && (
          <button
            className="md:hidden absolute top-4 right-4 p-2 bg-purple-400 text-white rounded-full hover:bg-purple-dark transition-colors z-50"
            onClick={toggleSidebar}
          >
            <X size={24} />
          </button>
        )}
        <h1 className="text-2xl font-bold mb-8 text-purple-600">لوحة التحكم</h1>
       <nav>
  <ul className="space-y-2">
    <li>
      <NavLink
        to="/admin"
        className={({ isActive }) =>
          `block p-3 rounded-lg transition-colors duration-200 ${
            isActive ? 'bg-purple-400 text-white' : 'text-purple-dark hover:bg-purple-light'
          }`
        }
        onClick={() => setIsOpen(false)}
      >
        الرئيسية
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin/pending"
        className={({ isActive }) =>
          `block p-3 rounded-lg transition-colors duration-200 ${
            isActive ? 'bg-purple-400 text-white' : 'text-purple-dark hover:bg-purple-light'
          }`
        }
        onClick={() => setIsOpen(false)}
      >
        الحملات المعلقة
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin/ended"
        className={({ isActive }) =>
          `block p-3 rounded-lg transition-colors duration-200 ${
            isActive ? 'bg-purple-400 text-white' : 'text-purple-dark hover:bg-purple-light'
          }`
        }
        onClick={() => setIsOpen(false)}
      >
        الحملات المنتهية
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin/accepted"
        className={({ isActive }) =>
          `block p-3 rounded-lg transition-colors duration-200 ${
            isActive ? 'bg-purple-400 text-white' : 'text-purple-dark hover:bg-purple-light'
          }`
        }
        onClick={() => setIsOpen(false)}
      >
        الحملات المقبولة
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin/canceled"
        className={({ isActive }) =>
          `block p-3 rounded-lg transition-colors duration-200 ${
            isActive ? 'bg-purple-400 text-white' : 'text-purple-dark hover:bg-purple-light'
          }`
        }
        onClick={() => setIsOpen(false)}
      >
        الحملات الملغية
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin/users"
        className={({ isActive }) =>
          `block p-3 rounded-lg transition-colors duration-200 ${
            isActive ? 'bg-purple-400 text-white' : 'text-purple-dark hover:bg-purple-light'
          }`
        }
        onClick={() => setIsOpen(false)}
      >
        المستخدمون
      </NavLink>
    </li>
  </ul>
</nav>
      </div>
      {!isOpen && (
        <button
          className="md:hidden fixed top-4 left-4 p-2 bg-purple-400 text-white rounded-full hover:bg-purple-dark transition-colors z-50"
          onClick={toggleSidebar}
        >
          <Menu size={24} />
        </button>
      )}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
}

export default Sidebar;