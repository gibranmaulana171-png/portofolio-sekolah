let porto = document.getElementById("porto")
//poryek

let proyek = [
    {
        title: "Bahasa Inggris",
        description: "Ini adalah beberapa kumpulan tugas saya selama satu semester ",
        Image: "./image/inggris.png",
        link:"https://drive.google.com/drive/folders/1Twrb6V0hMQ1--6LymzM4Q7IgN75Yr0Wg?usp=drive_link",
    },
    {
        title: "I'rob",
        description: "Dan ini hasil tugas saya selama mempelajari i'rob selama 1 semester",
        Image: "./image/bahsa arab.png",
        link:"https://drive.google.com/drive/folders/1kTjZxqws9AjmreRElbdAbxZmB8ynue1J?usp=drive_link",
    },
    {
        title: "It",
        description: "Saya telah mempelajari beberapa  materi yang membahas permograman.",
        Image: "./image/It.png",
        link: "https://github.com/gibranmaulana171-png?tab=repositories",
    },
    
    
]

for (let i = 0; i < proyek.length; i++) {
    let proyekBaru = proyek[i];

    let card =document.createElement("div");
    card.className = "kartu";
    card.style.backgroundColor = "grey";
    card.style.display = "flex";
    card.style.justifyContent = "space-evenly";
    card.style.alignItems = "center";
    card.style.flexDirection = "column";
    card.style.width = "350px";
    card.style.marginTop = "15px";
    card.style.borderRadius = "14px";
    

    let title = document.createElement("h3");
    title.textContent = proyekBaru.title;


    let description = document.createElement("p");
    description.textContent = proyekBaru.description;
    description.style.color = "whiteSmooke";
    description.style.textAlign = "left";


    let Image = document.createElement("img");
    Image.src = proyekBaru.Image
    Image.alt = proyekBaru.title
    Image.style.width = "157px";


    let link = document.createElement("a");
    link.href = proyekBaru.link
    link.textContent = "proyekBaru";
    link.style.textDecoration = "none";
    link.style.margin = "bottom";
    link.style.color = "white";


    card.appendChild(title),
    card.appendChild(Image),
    card.appendChild(description),
    card.appendChild(link)


    porto.appendChild(card)

}

//persenan
// animasi sederhana
const baris = document.querySelectorAll('.isi');

baris.forEach(item => {
    const nilai = item.getAttribute('data-nilai');
    setTimeout(() => {
        item.style.width = nilai + "%";
    }, 200);
});
