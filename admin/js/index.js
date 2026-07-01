/* satrt admin security coding  */
let userInfo = "";
if(sessionStorage.getItem("userInfo") === null){
    window.location.href = "http://127.0.0.1:50288/blogging/index.html";
}

userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
/* end admin security coding  */

/* start global variable coding */
const togglerBtn = document.querySelector(".toggler-btn");
const sideNav = document.querySelector(".side-nav");
const pageContent = document.querySelector(".page-content");
const page = document.querySelector(".page");
const menuItems = sideNav.querySelectorAll(".menu-item");
const branddName = sideNav.querySelector(".brand-name");
const firstChar = pageContent.querySelector(".first-char");

firstChar.innerHTML = userInfo.name[0];
branddName.innerHTML = userInfo.name;
/* end global variable coding */

/* start handle toggle coding */
togglerBtn.onclick = () =>{
    sideNav.classList.toggle("active");
    pageContent.classList.toggle("active");
}
/* end handle toggle coding */

/* start routing coding */

import routes from "../../module/route.service.js";
import { Notfound } from "../../module/not-found.js";
import functionService from "../../module/function.service.js";

const handleRouteChange = () =>{
    const path = window.location.hash.replace("#","") || "/";
    page.innerHTML = routes[path] || Notfound;
    if(path === "/category"){
        functionService.categoryFunc(userInfo);
    }
    else if(path === "/blogs"){
        functionService.blogsFunc(userInfo);
    }
    else if(path === "/logout"){
        functionService.logoutFunc(userInfo);
    }
}

window.onhashchange = () =>{
    handleRouteChange();
}

// initial funtion call
handleRouteChange();

/* end routing coding */

/* start menu active coding */
menuItems.forEach((menu)=>{
    menu.onclick = () =>{
        menuItems.forEach(item=>{
            item.classList.remove("active");
        });
        menu.classList.add("active");
    }
});
/* end menu active coding */