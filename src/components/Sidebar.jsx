import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileImage, 
  FileText, 
  Tags, 
  FileEdit, 
  MessageSquare, 
  Puzzle, 
  Users 
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Media', href: '/admin/media', icon: FileImage },
  { name: 'Posts', href: '/admin/posts', icon: FileText },
//   { name: 'Tags', href: '/tags', icon: Tags },
  { name: 'Pages', href: '/admin/pages', icon: FileEdit },
//   { name: 'Contacts', href: '/contacts', icon: MessageSquare },
  { name: 'Common Components', href: '/admin/commoncomp', icon: Puzzle },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Categories', href: '/admin/categories', icon: Tags },

];

const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">WordPress CRM</h1>
      </div>
      
      <nav className="mt-8 px-4 sidebar-scroll h-full overflow-y-auto">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;