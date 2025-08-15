"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let users = [];
let courses = [];
let discounts = [];
function addUser() {
    const id = Number(prompt("Nhập ID user:"));
    const name = prompt("Nhập tên user:") || "";
    users.push({ id, name });
    console.log("Đã thêm user.");
}
function addCourse() {
    const id = Number(prompt("Nhập ID course:"));
    const name = prompt("Nhập tên course:") || "";
    const price = Number(prompt("Nhập giá course:"));
    courses.push({ id, name, price });
    console.log("Đã thêm course.");
}
function addDiscount() {
    const code = prompt("Nhập mã giảm giá:") || "";
    const percent = Number(prompt("Nhập % giảm:"));
    discounts.push({ code, percent });
    console.log("Đã thêm mã giảm giá.");
}
function buyCourse() {
    const userId = Number(prompt("Nhập ID user:"));
    const courseId = Number(prompt("Nhập ID course:"));
    const code = prompt("Nhập mã giảm giá (nếu có):") || "";
    const user = users.find(u => u.id === userId);
    const course = courses.find(c => c.id === courseId);
    if (!user || !course) {
        console.log("User hoặc course không tồn tại.");
        return;
    }
    let price = course.price;
    const discount = discounts.find(d => d.code === code);
    if (discount)
        price -= price * discount.percent / 100;
    console.log(`${user.name} đã mua ${course.name} với giá ${price}`);
}
function listCourses() {
    console.log("Danh sách khóa học:");
    courses.forEach(c => console.log(`${c.id} - ${c.name} - ${c.price}`));
}
function viewUser() {
    const id = Number(prompt("Nhập ID user:"));
    const user = users.find(u => u.id === id);
    if (!user) {
        console.log("Không tìm thấy user.");
        return;
    }
    console.log(`ID: ${user.id}, Tên: ${user.name}`);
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
                console.log("Thoát chương trình.");
                return;
            default: console.log("Lựa chọn không hợp lệ.");
        }
    }
}
menu();
//# sourceMappingURL=HN_KS24_CNTT5_LeThanhTung_009.js.map