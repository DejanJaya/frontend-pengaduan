import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function SideNav() {
  useEffect(() => {
    // Re-init AdminLTE treeview
    window.$('[data-widget="treeview"]').Treeview("init");
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    window.location.href = "/login";

    navigate("/login");
  };
  return (
    <>
      {/* Main Sidebar Container */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        {/* Brand Logo */}
        <a href="#" className="brand-link">
          <img
            src="/dist/img/AdminLTELogo.png"
            alt="AdminLTE Logo"
            className="brand-image img-circle elevation-3"
            style={{ opacity: ".8" }}
          />
          <span className="brand-text font-weight-light">
            Aplikasi Pengaduan
          </span>
        </a>
        {/* Sidebar */}
        <div className="sidebar">
          {/* Sidebar user panel (optional) */}
          <div className="user-panel mt-3 pb-3 mb-3 d-flex">
            <div className="image">
              <img
                src="/dist/img/user2-160x160.jpg"
                className="img-circle elevation-2"
                alt="User Image"
              />
            </div>
            <div className="info">
              <a href="#" className="d-block">
                {user.name}
              </a>
            </div>
          </div>
          {/* Sidebar Menu */}
          <nav className="mt-2">
            <ul
              className="nav nav-pills nav-sidebar flex-column"
              data-widget="treeview"
              role="menu"
              data-accordion="false"
            >
              {/* Add icons to the links using the .nav-icon class
         with font-awesome or any other icon font library */}

              {/* <li className="nav-item has-treeview">
                <Link className="nav-link">
                  <i className="nav-icon fas fa-edit" />
                  <p>
                    Tabungan
                    <i className="fas fa-angle-left right" />
                  </p>
                </Link>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <Link to="/tabungan" className="nav-link">
                      <i className="far fa-circle nav-icon" />
                      <p>List Tabungan</p>
                    </Link>
                  </li>
                </ul>
              </li> */}
              <li className="nav-item">
                <Link to="/user" className="nav-link">
                  <i className="nav-icon fas fa-users-cog" />
                  <p>List User</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/aduan" className="nav-link">
                  <i className="nav-icon fas fa-users-cog" />
                  <p>Aduan List</p>
                </Link>
              </li>

              {/* <li className="nav-item has-treeview">
                <Link className="nav-link">
                  <i className="nav-icon fas fa-exchange-alt" />
                  <p>
                    Transaksi Produk
                    <i className="fas fa-angle-left right" />
                  </p>
                </Link>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <Link to="/transaksi" className="nav-link">
                      <i className="far fa-circle nav-icon" />
                      <p>List Riwayat Transaksi</p>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/transaksi/create" className="nav-link">
                      <i className="far fa-circle nav-icon" />
                      <p>Form Transaksi</p>
                    </Link>
                  </li>
                </ul>
              </li> */}

              <li className="nav-item">
                <a onClick={logout} className="nav-link">
                  <i className="nav-icon fas fa-sign-out-alt" />
                  <p>Logout</p>
                </a>
              </li>
            </ul>
          </nav>
          {/* /.sidebar-menu */}
        </div>
        {/* /.sidebar */}
      </aside>
    </>
  );
}

export default SideNav;
