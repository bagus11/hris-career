const AddRole = ({ onAddRole }) => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const roleName = formData.get('modalRoleName');
    const description = formData.get('modalRoleDescription');

    if (roleName) {
      try {
        // POST ke API
        const response = await axios.post('/api/roles', {
          name: roleName,
          description: description || '',
        });

        if (response.status === 201 || response.status === 200) {
          onAddRole(response.data);
          e.target.reset();
          const modal = document.getElementById('addRoleModal');
          const bsModal = bootstrap.Modal.getInstance(modal);
          bsModal.hide();
          console.log('Role berhasil ditambahkan:', response.data);
        }
      } catch (error) {
        console.error('Gagal menambahkan role:', error.response?.data || error.message);
        alert('Gagal menambahkan role!');
      }
    } else {
      alert('Nama role harus diisi!');
    }
  };
  return (
    <div className="modal fade" id="addRoleModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-lg modal-simple modal-dialog-centered modal-add-new-role">
        <div className="modal-content">
          <div className="modal-body p-0">
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            <div className="text-center mb-6">
              <h4 className="role-title mb-2 pb-0">Add New Role</h4>
              <p>Set role permissions</p>
            </div>
          
            <form id="addRoleForm" className="row g-3" onSubmit={handleSubmit}>
              <div className="col-12 form-control-validation mb-3">
                <div className="form-floating form-floating-outline">
                  <input type="text" id="modalRoleName" name="modalRoleName" className="form-control" placeholder="Enter a role name" tabIndex="-1" />
                  <label htmlFor="modalRoleName">Role Name</label>
                </div>
              </div>

             <div className="col-12 form-control-validation mb-3">
                <div className="form-floating form-floating-outline mb-6">
                  <textarea className="form-control h-px-100" name="modalRoleDescription" id="modalRoleDescription" placeholder="Enter a role description"></textarea>
                  <label for="modalRoleDescription">Role Description</label>
                </div>
             </div>
              {/* <div className="col-12">
                <h5 className="mb-6">Role Permissions</h5>

                <div className="table-responsive">
                  <table className="table table-flush-spacing">
                    <tbody>
                      <tr>
                        <td className="text-nowrap fw-medium">
                          Administrator Access
                          <i className="icon-base ri ri-information-line icon-sm" data-bs-toggle="tooltip" data-bs-placement="top" title="Allows a full access to the system"></i>
                        </td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="selectAll" />
                              <label className="form-check-label" htmlFor="selectAll"> Select All </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">User Management</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="userManagementRead" />
                              <label className="form-check-label" htmlFor="userManagementRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="userManagementWrite" />
                              <label className="form-check-label" htmlFor="userManagementWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="userManagementCreate" />
                              <label className="form-check-label" htmlFor="userManagementCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">Content Management</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="contentManagementRead" />
                              <label className="form-check-label" htmlFor="contentManagementRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="contentManagementWrite" />
                              <label className="form-check-label" htmlFor="contentManagementWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="contentManagementCreate" />
                              <label className="form-check-label" htmlFor="contentManagementCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">Disputes Management</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="dispManagementRead" />
                              <label className="form-check-label" htmlFor="dispManagementRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="dispManagementWrite" />
                              <label className="form-check-label" htmlFor="dispManagementWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="dispManagementCreate" />
                              <label className="form-check-label" htmlFor="dispManagementCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">Database Management</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="dbManagementRead" />
                              <label className="form-check-label" htmlFor="dbManagementRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="dbManagementWrite" />
                              <label className="form-check-label" htmlFor="dbManagementWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="dbManagementCreate" />
                              <label className="form-check-label" htmlFor="dbManagementCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">Financial Management</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="finManagementRead" />
                              <label className="form-check-label" htmlFor="finManagementRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="finManagementWrite" />
                              <label className="form-check-label" htmlFor="finManagementWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="finManagementCreate" />
                              <label className="form-check-label" htmlFor="finManagementCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">Reporting</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="reportingRead" />
                              <label className="form-check-label" htmlFor="reportingRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="reportingWrite" />
                              <label className="form-check-label" htmlFor="reportingWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="reportingCreate" />
                              <label className="form-check-label" htmlFor="reportingCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">API Control</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="apiRead" />
                              <label className="form-check-label" htmlFor="apiRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="apiWrite" />
                              <label className="form-check-label" htmlFor="apiWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="apiCreate" />
                              <label className="form-check-label" htmlFor="apiCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">Repository Management</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="repoRead" />
                              <label className="form-check-label" htmlFor="repoRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="repoWrite" />
                              <label className="form-check-label" htmlFor="repoWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="repoCreate" />
                              <label className="form-check-label" htmlFor="repoCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-nowrap fw-medium">Payroll</td>
                        <td>
                          <div className="d-flex justify-content-end">
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="payrollRead" />
                              <label className="form-check-label" htmlFor="payrollRead"> Read </label>
                            </div>
                            <div className="form-check mb-0 mt-1 me-4 me-lg-12">
                              <input className="form-check-input" type="checkbox" id="payrollWrite" />
                              <label className="form-check-label" htmlFor="payrollWrite"> Write </label>
                            </div>
                            <div className="form-check mb-0 mt-1">
                              <input className="form-check-input" type="checkbox" id="payrollCreate" />
                              <label className="form-check-label" htmlFor="payrollCreate"> Create </label>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div> */}
              <div className="col-12 text-center">
                <button type="submit" className="btn btn-primary me-3">Submit</button>
                <button type="reset" className="btn btn-outline-secondary" data-bs-dismiss="modal" aria-label="Close">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddRole;
