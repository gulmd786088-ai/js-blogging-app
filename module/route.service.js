import { Homepage } from "../pages/html/homepage.js";
import { Register } from "../pages/html/register.js";
import { Login } from "../pages/html/login.js";
import {Dashboard} from "../admin/pages/html/dashboard.js";
import {Category} from "../admin/pages/html/category.js";
import { Blogs } from "../admin/pages/html/blogs.js";
import {Logout} from "../admin/pages/html/logout.js";

export default {
    "/" : Homepage,
    "/login" : Login,
    "/register" : Register,
    "/dashboard" : Dashboard,
    "/category" : Category,
    "/blogs" : Blogs,
    "/logout" : Logout,
}