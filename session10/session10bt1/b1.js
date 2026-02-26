const player = {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15
};
function  showPlayerInfo(player){
    const totalDongGop = player.goals+player.assists;
    console.log("Tên cầu thủ:",player.name);
    console.log("Vị trí ",player.position);
    console.log("Tuổi",player.age);
    console.log("Số bàn thắng",player.goals);
    console.log("Kiến tạo",player.assists);
    console.log("Tổng số đóng góp",totalDongGop);
}
showPlayerInfo(player);