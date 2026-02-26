//khai báo đối tượng
//const object_name ={
//    key:value (key đại diện cho tên thuộc tính, value đại diện cho giá trị của thuộc tính)
//}

const user = {
    id: 1,
    userName :"Nguyễn Văn A",
    gender :"Nam",
    email :"nva@gmail.com",
}

// 2.Thao tác đối tượng
// 2.1 Thao tác lấy dữ liệu từ đối tượng
// Cách 1
console.log("userName:",user.userName);
console.log("email",user.email);

// Cách 2
console.log("gender",user["gender"]);

// Lấy danh sách các key trong một đối tượng
for (const key in user) {
    console.log(key);
    // Lấy ra giá trị của từng key
    console.log("value",user[key])
}

// Lấy ra danh sách các key của user (kết quả là 1 mảng các key)
console.log("Danh sách các key",Object.keys(user));
console.log("Danh sách các key",Object.values(user));

// Lấy ra danh sách key - value của user
console.log("Danh sách các key, value",Object.entries(user));
// Thao tác thêm key- value vào đối tượng
user.address = "Thanh xuân, hà nội" // Thao tác thêm
user.dateOfBirth  = "11/11/2011";
console.log("user sau khi thêm",user);

// Thao tác cập nhật giá trị
user.userName = "Lê Văn B"; // Thao tác cập nhật
console.log("user sau khi  cập nhật:",user);

// Thao tác xóa thông tin
delete user.gender;
console.log("user sau khi xóa",user);

// Lưu ý nếu key và value trùng nhau, thì có thể tối giản
const productName = "Cam";
const productId = 10;
const product = {
    productName,
    productId,
}
console.log("product",product);

// ES6 sử dụng cú pháp destructuring để phân rã các key của objecct
const {id,email,gender,userName} = user;
console.log("id",id);
console.log("userName",userName);





