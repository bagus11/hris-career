import { useState } from 'react';

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  const handleLinkClick = (e) => {
    e.preventDefault();
    // Add your navigation logic here
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
  };

  return (
    <nav
      className="layout-navbar container-xxl navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme"
      id="layout-navbar"
    >
      <div className="layout-menu-toggle navbar-nav align-items-xl-center me-4 me-xl-0 d-xl-none">
        <a 
          className="nav-item nav-link px-0 me-xl-6" 
          href="#"
          onClick={handleLinkClick}
        >
          <i className="ri-menu-fill ri-22px"></i>
        </a>
      </div>

      <div className="navbar-nav-right d-flex align-items-center" id="navbar-collapse">
        <div className="navbar-nav align-items-center">
          <div className="nav-item navbar-search-wrapper mb-0">
            <a 
              className="nav-item nav-link search-toggler fw-normal px-0" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                toggleSearch();
              }}
            >
              <i className="ri-search-line ri-22px scaleX-n1-rtl me-3"></i>
              <span className="d-none d-md-inline-block text-muted">Search (Ctrl+/)</span>
            </a>
          </div>
        </div>

        <ul className="navbar-nav flex-row align-items-center ms-auto">
          {/* Language Dropdown */}
          <li className="nav-item dropdown-language dropdown">
            <a
              className="nav-link btn btn-text-secondary rounded-pill btn-icon dropdown-toggle hide-arrow"
              href="#"
              data-bs-toggle="dropdown"
              onClick={handleLinkClick}
            >
              <i className="ri-translate-2 ri-22px"></i>
            </a>
            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <a 
                  className="dropdown-item" 
                  href="#" 
                  onClick={handleLinkClick}
                  data-language="en" 
                  data-text-direction="ltr"
                >
                  <span className="align-middle">English</span>
                </a>
              </li>
              <li>
                <a 
                  className="dropdown-item" 
                  href="#" 
                  onClick={handleLinkClick}
                  data-language="fr" 
                  data-text-direction="ltr"
                >
                  <span className="align-middle">French</span>
                </a>
              </li>
              <li>
                <a 
                  className="dropdown-item" 
                  href="#" 
                  onClick={handleLinkClick}
                  data-language="ar" 
                  data-text-direction="rtl"
                >
                  <span className="align-middle">Arabic</span>
                </a>
              </li>
              <li>
                <a 
                  className="dropdown-item" 
                  href="#" 
                  onClick={handleLinkClick}
                  data-language="de" 
                  data-text-direction="ltr"
                >
                  <span className="align-middle">German</span>
                </a>
              </li>
            </ul>
          </li>

          {/* Theme Switcher */}
          <li className="nav-item dropdown-style-switcher dropdown me-1 me-xl-0">
            <a
              className="nav-link btn btn-text-secondary rounded-pill btn-icon dropdown-toggle hide-arrow"
              href="#"
              data-bs-toggle="dropdown"
              onClick={handleLinkClick}
            >
              <i className="ri-22px"></i>
            </a>
            <ul className="dropdown-menu dropdown-menu-end dropdown-styles">
              <li>
                <a 
                  className="dropdown-item" 
                  href="#" 
                  onClick={handleLinkClick}
                  data-theme="light"
                >
                  <span className="align-middle">
                    <i className="ri-sun-line ri-22px me-3"></i>Light
                  </span>
                </a>
              </li>
              <li>
                <a 
                  className="dropdown-item" 
                  href="#" 
                  onClick={handleLinkClick}
                  data-theme="dark"
                >
                  <span className="align-middle">
                    <i className="ri-moon-clear-line ri-22px me-3"></i>Dark
                  </span>
                </a>
              </li>
              <li>
                <a 
                  className="dropdown-item" 
                  href="#" 
                  onClick={handleLinkClick}
                  data-theme="system"
                >
                  <span className="align-middle">
                    <i className="ri-computer-line ri-22px me-3"></i>System
                  </span>
                </a>
              </li>
            </ul>
          </li>

          {/* Shortcuts Dropdown */}
          <li className="nav-item dropdown-shortcuts navbar-dropdown dropdown me-1 me-xl-0">
            <a
              className="nav-link btn btn-text-secondary rounded-pill btn-icon dropdown-toggle hide-arrow"
              href="#"
              data-bs-toggle="dropdown"
              data-bs-auto-close="outside"
              aria-expanded="false"
              onClick={handleLinkClick}
            >
              <i className="ri-star-smile-line ri-22px"></i>
            </a>
            <div className="dropdown-menu dropdown-menu-end py-0">
              <div className="dropdown-menu-header border-bottom py-50">
                <div className="dropdown-header d-flex align-items-center py-2">
                  <h6 className="mb-0 me-auto">Shortcuts</h6>
                  <a
                    href="#"
                    className="btn btn-text-secondary rounded-pill btn-icon dropdown-shortcuts-add text-heading"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title="Add shortcuts"
                    onClick={handleLinkClick}
                  >
                    <i className="ri-add-line ri-24px"></i>
                  </a>
                </div>
              </div>
              <div className="dropdown-shortcuts-list scrollable-container">
                <div className="row row-bordered overflow-visible g-0">
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-calendar-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">Calendar</a>
                    <small className="mb-0">Appointments</small>
                  </div>
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-file-text-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">Invoice App</a>
                    <small className="mb-0">Manage Accounts</small>
                  </div>
                </div>
                <div className="row row-bordered overflow-visible g-0">
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-user-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">User App</a>
                    <small className="mb-0">Manage Users</small>
                  </div>
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-computer-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">Role Management</a>
                    <small className="mb-0">Permission</small>
                  </div>
                </div>
                <div className="row row-bordered overflow-visible g-0">
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-pie-chart-2-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">Dashboard</a>
                    <small className="mb-0">Analytics</small>
                  </div>
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-settings-4-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">Setting</a>
                    <small className="mb-0">Account Settings</small>
                  </div>
                </div>
                <div className="row row-bordered overflow-visible g-0">
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-question-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">FAQs</a>
                    <small className="mb-0">FAQs & Articles</small>
                  </div>
                  <div className="dropdown-shortcuts-item col">
                    <span className="dropdown-shortcuts-icon rounded-circle mb-3">
                      <i className="ri-tv-2-line ri-26px text-heading"></i>
                    </span>
                    <a href="#" onClick={handleLinkClick} className="stretched-link">Modals</a>
                    <small className="mb-0">Useful Popups</small>
                  </div>
                </div>
              </div>
            </div>
          </li>

          {/* Notifications Dropdown */}
          <li className="nav-item dropdown-notifications navbar-dropdown dropdown me-4 me-xl-1">
            <a
              className="nav-link btn btn-text-secondary rounded-pill btn-icon dropdown-toggle hide-arrow"
              href="#"
              data-bs-toggle="dropdown"
              data-bs-auto-close="outside"
              aria-expanded="false"
              onClick={handleLinkClick}
            >
              <i className="ri-notification-2-line ri-22px"></i>
              <span className="position-absolute top-0 start-50 translate-middle-y badge badge-dot bg-danger mt-2 border"></span>
            </a>
            <ul className="dropdown-menu dropdown-menu-end py-0">
              <li className="dropdown-menu-header border-bottom py-50">
                <div className="dropdown-header d-flex align-items-center py-2">
                  <h6 className="mb-0 me-auto">Notification</h6>
                  <div className="d-flex align-items-center">
                    <span className="badge rounded-pill bg-label-primary fs-xsmall me-2">8 New</span>
                    <a
                      href="#"
                      className="btn btn-text-secondary rounded-pill btn-icon dropdown-notifications-all"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Mark all as read"
                      onClick={handleLinkClick}
                    >
                      <i className="ri-mail-open-line text-heading ri-20px"></i>
                    </a>
                  </div>
                </div>
              </li>
              <li className="dropdown-notifications-list scrollable-container">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item list-group-item-action dropdown-notifications-item">
                    <div className="d-flex">
                      <div className="flex-shrink-0 me-3">
                        <div className="avatar">
                          <img src="/assets/img/avatars/1.png" alt="Avatar" className="rounded-circle" />
                        </div>
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="small mb-1">Congratulation Lettie 🎉</h6>
                        <small className="mb-1 d-block text-body">Won the monthly best seller gold badge</small>
                        <small className="text-muted">1h ago</small>
                      </div>
                      <div className="flex-shrink-0 dropdown-notifications-actions">
                        <a href="#" onClick={handleLinkClick} className="dropdown-notifications-read">
                          <span className="badge badge-dot"></span>
                        </a>
                        <a href="#" onClick={handleLinkClick} className="dropdown-notifications-archive">
                          <span className="ri-close-line ri-20px"></span>
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="list-group-item list-group-item-action dropdown-notifications-item">
                    <div className="d-flex">
                      <div className="flex-shrink-0 me-3">
                        <div className="avatar">
                          <span className="avatar-initial rounded-circle bg-label-danger">CF</span>
                        </div>
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="mb-1 small">Charles Franklin</h6>
                        <small className="mb-1 d-block text-body">Accepted your connection</small>
                        <small className="text-muted">12hr ago</small>
                      </div>
                      <div className="flex-shrink-0 dropdown-notifications-actions">
                        <a href="#" onClick={handleLinkClick} className="dropdown-notifications-read">
                          <span className="badge badge-dot"></span>
                        </a>
                        <a href="#" onClick={handleLinkClick} className="dropdown-notifications-archive">
                          <span className="ri-close-line ri-20px"></span>
                        </a>
                      </div>
                    </div>
                  </li>
                </ul>
              </li>
            </ul>
          </li>

          {/* User Profile Dropdown */}
          <li className="nav-item navbar-dropdown dropdown-user dropdown">
            <a 
              className="nav-link dropdown-toggle hide-arrow" 
              href="#" 
              data-bs-toggle="dropdown"
              onClick={handleLinkClick}
            >
              <div className="avatar avatar-online">
                <img src="/assets/img/avatars/1.png" alt="Avatar" className="rounded-circle" />
              </div>
            </a>
            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <a className="dropdown-item" href="#" onClick={handleLinkClick}>
                  <div className="d-flex">
                    <div className="flex-shrink-0 me-2">
                      <div className="avatar avatar-online">
                        <img src="/assets/img/avatars/1.png" alt="Avatar" className="rounded-circle" />
                      </div>
                    </div>
                    <div className="flex-grow-1">
                      <span className="fw-medium d-block small">John Doe</span>
                      <small className="text-muted">Admin</small>
                    </div>
                  </div>
                </a>
              </li>
              <li>
                <div className="dropdown-divider"></div>
              </li>
              <li>
                <a className="dropdown-item" href="#" onClick={handleLinkClick}>
                  <i className="ri-user-3-line ri-22px me-3"></i>
                  <span className="align-middle">My Profile</span>
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#" onClick={handleLinkClick}>
                  <i className="ri-settings-4-line ri-22px me-3"></i>
                  <span className="align-middle">Settings</span>
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#" onClick={handleLinkClick}>
                  <span className="d-flex align-items-center align-middle">
                    <i className="flex-shrink-0 ri-file-text-line ri-22px me-3"></i>
                    <span className="flex-grow-1 align-middle">Billing</span>
                    <span className="flex-shrink-0 badge badge-center rounded-pill bg-danger">4</span>
                  </span>
                </a>
              </li>
              <li>
                <div className="dropdown-divider"></div>
              </li>
              <li>
                <a className="dropdown-item" href="#" onClick={handleLinkClick}>
                  <i className="ri-money-dollar-circle-line ri-22px me-3"></i>
                  <span className="align-middle">Pricing</span>
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#" onClick={handleLinkClick}>
                  <i className="ri-question-line ri-22px me-3"></i>
                  <span className="align-middle">FAQ</span>
                </a>
              </li>
              <li>
                <div className="d-grid px-4 pt-2 pb-1">
                  <a 
                    className="btn btn-sm btn-danger d-flex" 
                    href="#" 
                    onClick={handleLinkClick}
                  >
                    <small className="align-middle">Logout</small>
                    <i className="ri-logout-box-r-line ms-2 ri-16px"></i>
                  </a>
                </div>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      {/* Search Wrapper */}
      <div className={`navbar-search-wrapper search-input-wrapper ${searchOpen ? '' : 'd-none'}`}>
        <input
          type="text"
          className="form-control search-input container-xxl border-0"
          placeholder="Search..."
          aria-label="Search..."
        />
        <i 
          className="ri-close-fill search-toggler cursor-pointer"
          onClick={toggleSearch}
        ></i>
      </div>
    </nav>
  );
};

export default Header;