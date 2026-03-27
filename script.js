// let employees = [
//     { id: 1, name: "Nguyễn Văn An", date: "12/05/1990", email: "an.nguyen@company.vn", address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội" },
//     { id: 2, name: "Trần Thị Bích", date: "23/08/1995", email: "bich.tran@company.vn", address: "45 Nguyễn Huệ, Quận 1, TP. HCM" },
//     { id: 3, name: "Lê Minh Cường", date: "03/11/1988", email: "cuong.le@company.vn", address: "78 Trần Phú, Hải Châu, Đà Nẵng" },

// ]
// localStorage.setItem("employees", JSON.stringify(employees));


let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editId = null;

function renderEmployees() {
    let listEmployees = document.getElementById("tableBody");
    listEmployees.innerHTML = "";

    if (employees.length === 0) {
        document.getElementById("emptyState").style.display = "block";
    } else {
        document.getElementById("emptyState").style.display = "none";
    }

    employees.forEach((employee, index) => {
        listEmployees.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td class="td-name">${employee.name}</td>
            <td>${employee.date}</td>
            <td class="td-email">${employee.email}</td>
            <td>${employee.address}</td>
            <td>
              <div class="td-actions">
                <button class="btn btn-sm btn-edit" onclick="updateEmployees(${employee.id})">✏ Sửa</button>
                <button class="btn btn-sm btn-delete" onclick="deleteEmployees(${employee.id})">✕ Xóa</button>
              </div>
            </td>
        </tr>`;
    });

    let badge = document.getElementById("totalBadge");
    if (badge) badge.innerText = `${employees.length} nhân viên`;
}

function updateEmployees(employeeId) {
    let employee = employees.find(e => e.id === employeeId);
    if (!employee) return;

    editId = employeeId;

    document.getElementById("inputName").value = employee.name;
    document.getElementById("inputDob").value = employee.date;
    document.getElementById("inputEmail").value = employee.email;
    document.getElementById("inputAddress").value = employee.address;

    document.getElementById("formTitle").innerText = "Cập nhật nhân viên";
    document.getElementById("btnSubmit").innerText = "Lưu thay đổi";

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleFormSubmit() {
    let name = document.getElementById("inputName").value;
    let date = document.getElementById("inputDob").value;
    let email = document.getElementById("inputEmail").value;
    let address = document.getElementById("inputAddress").value;

    if (!name.trim()) return alert("Họ tên không được để trống");
    if (!date) return alert("Ngày sinh không được để trống");
    if (!email.trim()) return alert("Email không được để trống");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Email sai định dạng");

    let isEmailExist = employees.some(e => e.email === email && e.id !== editId);
    if (isEmailExist) return alert("Email đã tồn tại!");

    if (editId === null) {
        let newEmployee = {
            id: employees.length !== 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1,
            name: name,
            date: date,
            email: email,
            address: address
        };
        employees.push(newEmployee);
        alert("Thêm thành công!");
    } else {
        let index = employees.findIndex(e => e.id === editId);
        employees[index] = {
            ...employees[index],
            name: name,
            date: date,
            email: email,
            address: address
        };
        alert("Cập nhật thành công!");
    }

    localStorage.setItem("employees", JSON.stringify(employees));
    renderEmployees();
    resetForm();
}

function deleteEmployees(employeeId) {
    if (confirm("Bạn có chắc chắn muốn xóa?")) {
        employees = employees.filter(e => e.id !== employeeId);
        localStorage.setItem("employees", JSON.stringify(employees));
        renderEmployees();
    }
}
function handleSearchAndSort() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase().trim();
    let sortValue = document.getElementById("sortSelect").value;

    let filteredEmployees = employees.filter(emp => {
        return emp.name.toLowerCase().includes(searchValue) ||
            emp.email.toLowerCase().includes(searchValue);
    });

    if (sortValue === "name_asc") {
        filteredEmployees.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === "name_desc") {
        filteredEmployees.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortValue === "dob_asc") {
        filteredEmployees.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortValue === "dob_desc") {
        filteredEmployees.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    renderEmployees(filteredEmployees);
}

function resetForm() {
    editId = null;
    document.getElementById("inputName").value = "";
    document.getElementById("inputDob").value = "";
    document.getElementById("inputEmail").value = "";
    document.getElementById("inputAddress").value = "";
    document.getElementById("formTitle").innerText = "Thêm nhân viên mới";
    document.getElementById("btnSubmit").innerText = "Thêm nhân viên";
}

renderEmployees();