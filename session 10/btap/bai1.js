
    const player = {
        name: "Messi",
        position: "Forward",
        age: 36,
        goals: 25,
        assists: 15,
    };
console.log(`Tên: ${player.name}`)
console.log(`Vị trí: ${player.position}`)
console.log(`Tuổi: ${player.age}`)
console.log(`Bàn : ${player.goals}`)
console.log(`Kiến tạo mùa này: ${player.assists}`)

let players1 = player.goals + player.assists;
console.log("Tổng đóng góp:",players1);