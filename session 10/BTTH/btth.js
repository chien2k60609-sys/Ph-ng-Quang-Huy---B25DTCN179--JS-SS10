let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
    { id: 3, name: "Le Van C", goals: 0, position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0, position: "GK" }
];
let chosse;
do {
    chosse = +prompt(`Nhập lựa chọn :
       --- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)
0. Thoát

 
        `);
    switch (chosse) {
        case 0:
            console.log("Thoát chương trình")
            break;
        case 1:
            squad.forEach(function (player) {
                console.log(`id ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
            });
            break;
        case 2:
            let players = [];

            let name = prompt("Mời bạn nhập tên cầu thủ ");
            let age = prompt("Mời bạn nhập tuổi cầu thủ");
            let pos = prompt("Mời bạn nhập vị trí đá cầu thủ");
            let goals = prompt("Mời bạn nhập bàn thắng ");

            let newPlayer = {
                id: Date.now(),
                fullName: name,
                age: age,
                pos: pos,
                goal: goals,
            };

            console.log(newPlayer);

            players.push(newPlayer);
            console.log(players);
            break;
        case 3:
            let inputId = Number(prompt("Nhập ID cầu thủ cần xem:"));

            let foundPlayer = squad.find(function (player) {
                return player.id === inputId;
            });

            if (foundPlayer) {
                console.log(` ${foundPlayer.id} - ${foundPlayer.name} (${foundPlayer.position}): ${foundPlayer.goals} bàn`);
            } else {
                console.log("Không tìm thấy");
            }
            break;
        case 4:
            let updateId = Number(prompt("Nhập ID cầu thủ vừa ghi bàn:"));

            let findPlayer = squad.find(function (player) {
                return player.id === updateId;
            });

            if (findPlayer) {
                findPlayer.goals = findPlayer.goals + 1;

                console.log(
                    `Đã cập nhật bàn thắng cho cầu thủ ${findPlayer.name} thành ${findPlayer.goals} bàn`
                );
            } else {
                console.log("Không tìm thấy cầu thủ");
            }
            break;
        case 5:
            let deleteId = Number(prompt("Nhập ID cầu thủ cần chuyển nhượng:"));

            let index = squad.findIndex(function (player) {
                return player.id === deleteId;
            });

            if (index !== -1) {
                let removedPlayer = squad.splice(index, 1);

                console.log(`Đã chuyển nhượng cầu thủ ${removedPlayer[0].name}`);
            } else {
                console.log("Không tìm thấy cầu thủ");
            }
            break;

    }

} while (chosse != 0)