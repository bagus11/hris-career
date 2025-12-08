import { useEffect } from 'react';
import { useLocation, Link } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path) => currentPath === path ? "active" : "";
  const isOpen = (paths) => paths.includes(currentPath) ? "open active" : "";

  useEffect(() => {
    if (window.Menu && document.getElementById('layout-menu') && !window.Helpers.mainMenu) {
      const isHorizontalLayout = document.getElementById('layout-menu').classList.contains('menu-horizontal');
      const menu = new window.Menu(document.getElementById('layout-menu'), {
        orientation: isHorizontalLayout ? 'horizontal' : 'vertical',
        closeChildren: isHorizontalLayout ? true : false,
        showDropdownOnHover: localStorage.getItem('templateCustomizer-' + (window.templateName || 'theme-default') + '--ShowDropdownOnHover') === 'true' || true
      });
      window.Helpers.mainMenu = menu;
    }

    const layoutMenu = document.getElementById('layout-menu');

    if (layoutMenu) {
      const handleMouseEnter = () => {
        if (document.body.classList.contains('layout-menu-collapsed')) {
          document.body.classList.add('layout-menu-hover');
        }
      };

      const handleMouseLeave = () => {
        if (document.body.classList.contains('layout-menu-collapsed')) {
          document.body.classList.remove('layout-menu-hover');
        }
      };

      layoutMenu.addEventListener('mouseenter', handleMouseEnter);
      layoutMenu.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        layoutMenu.removeEventListener('mouseenter', handleMouseEnter);
        layoutMenu.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

  }, []);

  return (
    <aside id="layout-menu" className="layout-menu menu-vertical menu bg-menu-theme">
      <div className="app-brand demo">
        <a href="#" className="app-brand-link">
          <span className="app-brand-text demo menu-text fw-semibold ms-2">Materialize</span>
        </a>

        <a
          href="#"
          className="layout-menu-toggle menu-link text-large ms-auto"
          onClick={(e) => {
            e.preventDefault();
            if (window.Helpers && window.Helpers.toggleCollapsed) {
              window.Helpers.toggleCollapsed();
            }
          }}
        >
          <i className="ri ri-menu-fold-line"></i>
        </a>
      </div>

      <div className="menu-inner-shadow"></div>

      <ul className="menu-inner py-1">

        {/* Dashboard */}
        <li className={`menu-item ${isActive("/dashboard")}`}>
          <Link to="/dashboard" className="menu-link">
            <i className="menu-icon icon-base ri ri-home-smile-line"></i>
            <div>Dashboard</div>
          </Link>
        </li>

        {/* SETTINGS HEADER */}
        <li className="menu-header small text-uppercase">
          <span className="menu-header-text">Settings</span>
        </li>

        {/* SETTINGS DROPDOWN */}
        <li className={`menu-item ${isOpen(["/role", "/permission"])}`}>
          <a href="#" className="menu-link menu-toggle">
            <i className="menu-icon tf-icons ri-settings-4-line"></i>
            <div>Settings</div>
          </a>

          <ul className="menu-sub">

            {/* ROLE */}
            <li className={`menu-item ${isActive("/role")}`}>
              <Link to="/role" className="menu-link">
                <div>Role</div>
              </Link>
            </li>

            {/* PERMISSION */}
            <li className={`menu-item ${isActive("/permission")}`}>
              <Link to="/permission" className="menu-link">
                <div>Permission</div>
              </Link>
            </li>

          </ul>
        </li>

      </ul>
    </aside>
  );
};

export default Sidebar;
