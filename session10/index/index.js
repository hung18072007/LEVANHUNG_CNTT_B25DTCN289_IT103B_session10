const numbers = [1,2,3,4,5,6];
let total = 0;
for(let i =0 ;i<numbers.length;i++){
    total+=numbers[i];
}
console.log("total",total);

const result = numbers.reduce((prev,current)=>{
    return + current;
}, 0);

// Nếu reduce không truyền giá trị khởi tạo thì nó sẽ lấy phần tử đầu tiên làm giá trị khởi tạo

console.log("result",result);
