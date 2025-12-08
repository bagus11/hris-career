const AddPermission = () => {
    return (
   <div
        className="modal fade"
        id="addPermissionModal"
        tabIndex="-1"
        aria-hidden="true"
        >
        <div className="modal-dialog modal-lg modal-simple modal-dialog-centered modal-add-new-role">
            <div className="modal-content">
            <div className="modal-body p-0">
                <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                ></button>

                <div className="text-center mb-6">
                <h4 className="role-title mb-2 pb-0">Add New Permission</h4>
                <p className="text-muted">Enter the new permission details below.</p>
                </div>

                <form id="addRoleForm" className="row g-3">
                <div className="col-12 form-control-validation mb-3">
                    <div className="form-floating form-floating-outline">
                    <input
                        type="text"
                        id="modalRoleName"
                        name="modalRoleName"
                        className="form-control"
                        placeholder="Enter a permission name"
                    />
                    <label htmlFor="modalRoleName">Permission Name</label>
                    </div>
                </div>

                <div className="col-12 text-center">
                    <button type="submit" className="btn btn-primary me-3">
                    Submit
                    </button>
                    <button
                    type="reset"
                    className="btn btn-outline-secondary"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    >
                    Cancel
                    </button>
                </div>
                </form>
            </div>
            </div>
        </div>
        </div>

    );
}
export default AddPermission;