import { useEffect, useState } from "react";
import $ from "jquery";
import "datatables.net";
import "datatables.net-responsive";
import "datatables.net-responsive-bs5";
import api from "../../../api/axios";
import AddPermission from "./AddPermission.jsx";

const Permission = () => {
    const [permissions, setPermissions] = useState([]);
    useEffect(() => {
        const fetchPermissions = async () => {
            try {
                const res = await api.get("/permissions");
                setPermissions(res.data.data || []);
            } catch (error) {
                console.error("Gagal mengambil data permission!", error);
            }
        };

        fetchPermissions();
    }, []);

    // Datatable initialize
    useEffect(() => {
        if (permissions.length === 0) return;

        const formatDate = (dateString) => {
            const date = new Date(dateString);
            return date.toLocaleDateString();
        };

        const table = $(".datatables-permissions").DataTable({
            data: permissions,
            columns: [
               
                { data: "name" },
                {
                    data: "created_at",
                    render: (data) => formatDate(data)
                },
                {
                    data: null,
                    orderable: false,
                    searchable: false,
                    render: () => `
                        <button class="btn btn-icon btn-outline-primary me-2" title="Edit Permission">
                            <i class="icon-base ri ri-edit-2-line"></i>
                        </button>
                        <button class="btn btn-icon btn-outline-danger" title="Delete">
                            <i class="icon-base ri ri-delete-bin-5-line"></i>
                        </button>
                    `
                }
            ],
            dom:
                '<"row"<"col-sm-12 col-md-6"l>' +
                '<"col-sm-12 col-md-6 d-flex justify-content-end"f>>t' +
                '<"row"<"col-sm-12 col-md-6"i>' +
                '<"col-sm-12 col-md-6"p>>',
            displayLength: 10,
            lengthMenu: [10, 25, 50, 100],
            language: {
                paginate: {
                    next: '<i class="ri-arrow-right-s-line"></i>',
                    previous: '<i class="ri-arrow-left-s-line"></i>'
                }
            },
            responsive: true,
            destroy: true
        });

        return () => table.destroy();
    }, [permissions]);

    return (
        <div>
            <div className="card p-0">
                <div className="row p-2">
                    <div className="col-12">
                        <button className="btn btn-sm btn-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#addPermissionModal" 
                         style={{ float: "right" }}>
                            <i className="icon-base ri ri-add-line icon-sm me-0 me-sm-1"></i> Add Permission
                        </button>
                    </div>
                </div>

                <div className="card-datatable table-responsive">
                    <table className="datatables-permissions table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Created Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                    </table>
                </div>
            </div>
                <AddPermission />
        </div>
    );
};

export default Permission;
