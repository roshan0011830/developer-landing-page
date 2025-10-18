console.log("sidebar bana bhai");

let menuIcon = document.getElementById("icon");
console.log(menuIcon);

let sidebar = document.querySelector(".sidebar");
console.log(sidebar);

function showSidebar(){
    console.log("dikhao sidebbar");

    sidebar.classList.toggle("visible")
}

menuIcon.addEventListener("click", showSidebar)