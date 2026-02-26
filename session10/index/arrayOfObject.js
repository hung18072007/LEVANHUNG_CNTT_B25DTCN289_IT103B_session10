// Tạo mảng chứa danh sách các sản phẩm (từng sản phẩm là 1 đối tượng)
const product = [
    {
        id : 1,
        productName : "Cam",
        price : 12000
    },
    {
        id : 2,
        productName : "Xoài",
        price : 15000,
    },
    {
        id : 3,
        productName : "Quýt",
        price : 20000,
    },
];
/**
 * Hàm định dạng tiền tệ Việt Nam
 * @param {*} price Gía tiền cần định dang
 * @returns Gía tiền đã định dạng theo formay. Ví dụ: 10.000VND
 */
const formatCurrency = (price)=>{
    return price.toLocaleString('vi', {style : 'currency', currency : 'VND'});
}

// 1. Thao tác duyệt danh sách sản phẩm
product.forEach((product) =>{
    console.log("product:",product);
    console.log(`Id : ${product.id}- ProductName : ${product.productName} - Price : ${formatCurrency(product.price)}`);
    
});

// 2. Thao tác thêm phần tử vào mảng đối tượng product
const newProduct = {
    id : 4,
    productName : "Mít",
    price : "50000",
};
product.unshift(newProduct);
console.log("Mảng sau khi thêm",product);

// Thao tác cập nhật thông tin sản phẩm
product[0].productName = "Dưa hấu";
product[0].price = "60000";
console.log("Danh sách sản phẩm sau khi cập nhật",product);


// 4. Thao tác xóa sản phẩm khỏi mảng
product.splice(2,1);
console.log("Danh sách sản phẩm sau khi xóa",product);

// Thao tác sắp xếp các sản phẩm theo giá
const resultSort = product.sort((a, b) => a.price - b.price);
console.log("Danh sách sản phẩm sau khi đã sắp xếp",resultSort);
const keyword = "a"
// 6. Thao tác tìm kiếm theo tên
const productFilter = resultSort.filter((product)=>{
    return product.productName.toLowerCase().includes(keyword.toLocaleLowerCase()) ;
});

console.log("productFilter",productFilter);
