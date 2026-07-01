/* start all global varibale coding */
const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");
const page = document.querySelector(".page");
/* end all global varibale coding */

/* start menu control coding */
menuBtn.addEventListener('click',()=>{
    const isHidden = mobileMenu.classList.contains("hidden");
    if(isHidden){
        mobileMenu.classList.remove("hidden");
    }else{
        mobileMenu.classList.add("hidden");
    }
});
/* end menu control coding */

/* start routing coding */

import routes from "../module/route.service.js";
import functionService from "../module/function.service.js";
import { Notfound } from "../pages/not-found.js";

const handleRouteChange = () =>{
    const path = window.location.hash.replace("#","") || "/";
    page.innerHTML = routes[path] || Notfound;
    if(path === "/register"){
        functionService.registerFunc();
    }
    else if(path === "/login"){
        functionService.loginFunc();
    }
    else if(path === "/"){
        functionService.homeFunc();
    }
}

window.onhashchange = () =>{
    handleRouteChange();
}

// initial funtion call
handleRouteChange();

/* end routing coding */