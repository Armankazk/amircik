function changeTheme() {
    document.body.classList.toggle("dark");
}
function blockinvis() {
    const targetElement = document.getElementById('block-invis')
    targetElement.classList.toggle("block");
}
let num = 0;
function clickblock() {
    num = num + 1;
    document.getElementById("count").textContent = num;

}
function changeImage() {
    let img = document.getElementById("myImage");
    if (img.src.includes("https://rudiy-kit.com//wp-content/uploads/2021/05/mops.jpg")) {
        img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK3saF6ZVgAAiv9707GB99wWCcMLdr4yq4lZT4z6Z4KQ&s=10";
    } else {
        img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS48Y-nWYS-e8wX-Nz4w9YmSNYsA1xMbCsu9SytZTG6rA&s=10https://rudiy-kit.com//wp-content/uploads/2021/05/mops.jpg";
    }
}
function showPage(pageId){
    document.querySelectorAll('.page').forEach(page=>{
        page.classList.remove('active');
    });

    document.getElementById(pageId).classList.add('active');
}