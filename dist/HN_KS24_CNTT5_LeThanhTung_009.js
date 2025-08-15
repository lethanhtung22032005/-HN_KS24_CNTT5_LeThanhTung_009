"use strict";
let users = [];
let courses = [];
let discounts = [];
function addUser() {
    const id = Number(prompt("Nhập ID user:"));
    const name = prompt("Nhập tên user:") || "";
    users.push({ id, name });
    alert("Đã thêm user.");
}
function addCourse() {
    const id = Number(prompt("Nhập ID course:"));
    const name = prompt("Nhập tên course:") || "";
    const price = Number(prompt("Nhập giá course:"));
    courses.push({ id, name, price });
    alert("Đã thêm course.");
}
function addDiscount() {
    const code = prompt("Nhập mã giảm giá:") || "";
    const percent = Number(prompt("Nhập % giảm:"));
    discounts.push({ code, percent });
    alert("Đã thêm mã giảm giá.");
}
function buyCourse() {
    const userId = Number(prompt("Nhập ID user:"));
    const courseId = Number(prompt("Nhập ID course:"));
    const code = prompt("Nhập mã giảm giá (nếu có):") || "";
    const user = users.find(u => u.id === userId);
    const course = courses.find(c => c.id === courseId);
    if (!user || !course) {
        alert("User hoặc course không tồn tại.");
        return;
    }
    let price = course.price;
    const discount = discounts.find(d => d.code === code);
    if (discount)
        price -= price * discount.percent / 100;
    alert(`${user.name} đã mua ${course.name} với giá ${price}`);
}
function listCourses() {
    if (courses.length === 0) {
        alert("Chưa có khóa học nào.");
        return;
    }
    let result = "Danh sách khóa học:\n";
    courses.forEach(c => result += `${c.id} - ${c.name} - ${c.price}\n`);
    alert(result);
}
function viewUser() {
    const id = Number(prompt("Nhập ID user:"));
    const user = users.find(u => u.id === id);
    if (!user) {
        alert("Không tìm thấy user.");
        return;
    }
    alert(`ID: ${user.id}, Tên: ${user.name}`);
}
function menu() {
    while (true) {
        const choice = Number(prompt("1. Thêm user\n2. Thêm course\n3. Thêm giảm giá\n4. Mua course\n5. Liệt kê course\n6. Xem user\n7. Thoát"));
        switch (choice) {
            case 1:
                addUser();
                break;
            case 2:
                addCourse();
                break;
            case 3:
                addDiscount();
                break;
            case 4:
                buyCourse();
                break;
            case 5:
                listCourses();
                break;
            case 6:
                viewUser();
                break;
            case 7:
                alert("Thoát chương trình.");
                return;
            default: alert("Lựa chọn không hợp lệ.");
        }
    }
}
menu();
//# sourceMappingURL=HN_KS24_CNTT5_LeThanhTung_009.js.map