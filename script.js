const users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🌑🖤 | not for everyone",
  },
  {
    name: "tanay rawat",
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    bio: "living one day at a time 🌿"
},
{
    name: "mohit chhabra",
    pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
    bio: "aesthetic overload ✨ | falling in love with code"
},
  {
    name: "kiara mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨",
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens ☁️🖤 | late night thinker",
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "too glam to give a damn 💅 | filter free soul",
  },
];

function showUsers(arr) {
  // Select the INNER flex container
  const container = document.querySelectorAll(".flex.gap-10")[1];

  // Remove the hardcoded card
  container.innerHTML = "";

  arr.forEach(function (user) {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.className = "bg-img";
    img.src = user.pic;

    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const h3 = document.createElement("h3");
    h3.textContent = user.name;

    const p = document.createElement("p");
    p.textContent = user.bio;

    content.appendChild(h3);
    content.appendChild(p);

    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    container.appendChild(card);
  });
}

showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input", function(){
  let newUsers = users.filter((user) => {
    return user.name.startsWith(inp.value);
  });
  
  document.querySelector(".cards").innerHTML = "";
  showUsers(newUsers);
})