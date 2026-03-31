// dynamic footer year
document.getElementById("year").textContent =
new Date().getFullYear();

// show director role when clicked
function showDirector(role){

document.getElementById("directorRole").textContent =
"Selected Director Role: " + role;

}

