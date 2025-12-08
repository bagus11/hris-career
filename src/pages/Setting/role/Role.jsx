import { useState, useEffect } from 'react';
import AddRole from "./AddRole.jsx";
import api from "../../../api/axios";
const Role = () => {
  const [roles, setRoles] = useState([]);
  useEffect(() => {
    const fetchRoles = async () => {
      try {
       const res = await api.get("/roles", { showLoading: true });
        setRoles(res.data.data || []);
      } catch (error) {
        console.error("Gagal mengambil data role!", error);
      }
    }
    fetchRoles();
  }, [])
  const handleAddRole = (newRole) => {
    setRoles([...roles, { id: roles.length + 1, name: newRole.name, users: 0 }]);
  };
  return (
    <div>
      <h4 className="mb-1">Roles List</h4>
      <p className="mb-6">
        A role provided access to predefined menus and features so that depending on assigned role an
        administrator can have access to what user needs.
      </p>

      <div className="row g-6">
        {roles.map((role) => (
          <div className="col-xl-4 col-lg-6 col-md-6" key={role.id}>
            <div className="card">
              <div className="card-body">

                <div className="d-flex justify-content-center align-items-center mb-4">
                  <p className="mb-0">Total {role.users} users</p>

                  <ul className="list-unstyled d-flex align-items-center avatar-group mb-0">
                    <li className="avatar pull-up">
                      <img className="rounded-circle" src="../../assets/img/avatars/5.png" alt="Avatar" />
                    </li>
                    <li className="avatar pull-up">
                      <img className="rounded-circle" src="../../assets/img/avatars/12.png" alt="Avatar" />
                    </li>
                    <li className="avatar pull-up">
                      <img className="rounded-circle" src="../../assets/img/avatars/6.png" alt="Avatar" />
                    </li>
                    <li className="avatar">
                      <span className="avatar-initial rounded-circle pull-up bg-lightest text-body">+3</span>
                    </li>
                  </ul>
                </div>

                <div className="d-flex justify-content-between align-items-center">
                  <div className="role-heading">
                    <h5 className="mb-1">{role.name}</h5>

                    <a
                      href="#"
                      className="role-edit-modal"
                      data-bs-toggle="modal"
                      data-bs-target="#editRoleModal"
                    >
                      <p className="mb-0">Edit Role</p>
                    </a>
                  </div>

                  <a href="#" className="text-secondary">
                    <i className="icon-base ri ri-file-copy-line icon-22px"></i>
                  </a>
                </div>

              </div>
            </div>
          </div>
        ))}

        {/* ADD NEW ROLE CARD */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="card h-100">
            <div className="row h-100">
              <div className="col-5">
                <div className="d-flex align-items-end h-100 justify-content-center">
                  <img
                    src="../../assets/img/illustrations/add-new-role-illustration.png"
                    className="img-fluid"
                    alt="Image"
                    width="68"
                  />
                </div>
              </div>

              <div className="col-7">
                <div className="card-body text-sm-end text-center ps-sm-0">
                  <button
                    data-bs-toggle="modal"
                    data-bs-target="#addRoleModal"
                    className="btn btn-sm btn-primary mb-4 text-nowrap add-new-role"
                  >
                    Add Role
                  </button>
                  <p className="mb-0">
                    Add new role,<br />
                    if it doesn't exist
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
      <AddRole onAddRole={handleAddRole} />
    </div>
    
  );
};

export default Role;
