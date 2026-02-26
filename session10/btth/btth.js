let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];
let choice;
/**
 * Hàm hiển thị danh sách cầu thủ
 * @param {*} squad Mảng cầu thủ
 */
const renderPlayer = (squad)=>{
    console.log("===Danh sách cầu thủ ===");
    
    squad.forEach(player =>{
        console.log(`Mã ${player.id} - ${player.name} - ${player.goals} - ${player.position}`);
        
    })
}
/**
 * 
 * @param {*} squad Mảng chứa cầu thủ
 * @param {*} player Thông tin cầu thủ cần thêm
 */
const createPlayer = (squad,player) =>{
    squad.push(player);
}
/**
 * Hàm tìm kiếm cầu thủ theo id
 * @param {*} squad Danh sách cầu thủ cần tìm kiếm
 * @param {*} id Id cần tìm kiếm
 * @returns  Nếu tìm thấy trả về đối tượng cầu thủ, nếu ko trả về undefind
 */
const searchPlayer = (squad,id) =>{
    const findPlayer = squad.find((player) =>{
        player.id === id;
    });
    return findPlayer;
}
squad[1].goals = 10;
const updateGoals = (squad,id) =>{
    // Tìm kiếm vị trí của cầu thủ theo id
    // Kiểm tra điều kiện xem cầu thủ có tồn tại ko
    const indexPlayer = squad.findIndex((player) => {
        player.id === id;
    });
    if(indexPlayer !== -1){
        const newGoals = +prompt("Nhập số bàn thắng của cầu thủ")
        // Cập nhật bàn thắng của cầu thủ nằm ở vị trí indexPlayer
        squad[indexPlayer].goals = newGoals;
        alert("Cập nhật bàn thắng của cầu thủ thành công");
    } else {
        console.log("Ko tìm thấy cầu thủ");
    }
}
do {
    choice = +prompt(`
        --- FOOTBALL MANAGER PRO ---
        1. Xem đội hình
        2. Thêm cầu thủ
        3. Tìm kiếm (theo ID)
        4. Cập nhật bàn thắng
        5. Xóa cầu thủ (Chuyển nhượng)
        0. Thoát
        `);
    switch (choice) {
        case 1:
            renderPlayer(squad);
            break;
        case 2:
            // Lấy thông tin từ người dùng
            const name = prompt("Nhập tên cầu thủ");
            const position = prompt("Nhập vị trí");
            const goals = +prompt("Nhập số bàn thắng");
            const id = squad.length + 1;
            // Validate dữ liệu
            const newPlayer = {
                id,
                name,
                goals,
                position,
            }
            // Gọi hàm thêm mới
            createPlayer(squad,newPlayer);

            // Hiển thị thông báo thêm thành công
            alert("Thêm cầu thủ thành công");
            break;
        case 3:
            const playerIdSeach = +prompt("Nhập id cần tìm kiếm");
            
            const resultSearch = searchPlayer(squad,playerIdSeach);
            if (resultSearch) {
                console.log(`Mã ${resultSearch.id} - ${resultSearch.name} - ${resultSearch.goals} - ${resultSearch.position}`);
            } else {
                console.log("Ko tìm thấy thông tin cầu thủ");
            }
            break;
        case 4:
            const PlayerIdUpdateGoal = +prompt("Nhập id cầu thủ cần cập nhật bàn thắng");
            updateGoals(squad,PlayerIdUpdateGoal);
            break;
        case 5:
            
            break;
        case 0:
            alert("Thoát chương trình")
            break;
    
        default:
            alert("Lựa chọn ko hợp lệ vui lòng chọn lại");
            break;
    }
} while (choice !== 0);