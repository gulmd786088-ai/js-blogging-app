import { cnfDelete, formatDate, getDataFunc } from "../../../module/module.js";
export const blogsFunc = (userInfo) => {
    let catData = [];
    let blogsData = [];
    let url = null;
    let blogsForm = document.querySelector(".blogs-form");
    let allBtn = blogsForm.querySelectorAll("button");
    let allInput = blogsForm.querySelectorAll("INPUT");
    let textarea = blogsForm.querySelector("textarea");
    let select = blogsForm.querySelector("select");
    let blogsList = document.querySelector(".blogs-list");
    console.log(blogsList);
    let key = userInfo.email.split("@")[0];

    catData = getDataFunc(`category`);
    blogsData = getDataFunc(`blogs`);

    // show categroy in blogs form
    catData.forEach((obj, index) => {
        select.innerHTML += `
        <option value="${obj.category.toLowerCase()}">
            ${obj.category}
        </option>
        `
    });

    // handle file 
    allInput[0].onchange = (e) => {
        let file = e.target.files[0];
        let fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.onload = (r) => {
            url = r.target.result;
        }
    }

    // add new blogs
    blogsForm.onsubmit = (e) => {
        e.preventDefault();
        const obj = {
            category: select.value,
            thumbnail: url ? url : 'https://pbwebdev.co.uk/wp-content/uploads/2018/12/blogs.jpg',
            title: allInput[1].value,
            desc: textarea.value,
            createdAt: new Date()
        }
        blogsData.push(obj);
        localStorage.setItem(`blogs`, JSON.stringify(blogsData));
        swal("Success", "Blogs inserted successfully !", "success");
        blogsForm.reset('');
        url = null;
        showBlogs();
    }

    // show all blogs 
    const showBlogs = () => {
        blogsList.innerHTML = "";
        blogsData.forEach((obj, index) => {
            blogsList.innerHTML += `
            <tr>
                <td>${index+1}</td>
                <td>
                    <img width="50" src="${obj.thumbnail}" alt="">
                </td>
                <td class="text-nowrap">${obj.category}</td>
                <td class="text-nowrap">${obj.title}</td>
                <td class="text-nowrap">${obj.desc}</td>
                <td class="text-nowrap">${formatDate(obj.createdAt,true)}</td>
                <td class="text-nowrap">
                    <button thumb="${obj.thumbnail}" desc="${obj.desc}" title="${obj.title}" cat="${obj.category}" class="edit-btn btn btn-primary rounded-full">
                        <i class="fa fa-edit"></i>
                    </button>
                    <button class="del-btn btn btn-danger rounded-full">
                        <i class="fa fa-trash"></i>
                    </button>
                </td>
            </tr>
            `;
        });

        // delete blogs 
        const allDelBtn = blogsList.querySelectorAll(".del-btn");
        allDelBtn.forEach((btn,index)=>{
            btn.onclick = async () =>{
                try{
                    let isDelete = await cnfDelete();
                    if(isDelete){
                        blogsData.splice(index,1);
                        localStorage.setItem(`blogs`, JSON.stringify(blogsData));
                        showBlogs();
                    }
                }catch(err){
                    console.log(err)
                }
            }
        });

        // update blogs coding
        const allEditBtn = blogsList.querySelectorAll(".edit-btn");
        allEditBtn.forEach((btn,index)=>{
            btn.onclick = () =>{
                let category = btn.getAttribute("cat");
                let title = btn.getAttribute("title");
                let desc = btn.getAttribute("desc");
                let thumbnail = btn.getAttribute("thumb");
                select.value = category;
                allInput[1].value = title,
                textarea.value = desc;
                url = thumbnail;
                allBtn[0].classList.add("d-none");
                allBtn[1].classList.remove("d-none");

                // start update
                allBtn[1].onclick = () =>{
                    let obj = {
                        category : select.value,
                        thumbnail : url,
                        title : allInput[1].value,
                        desc : textarea.value,
                        createdAt : new Date()
                    }
                    blogsData[index] = obj;
                    localStorage.setItem(`blogs`, JSON.stringify(blogsData));
                    swal("Success", "Blogs updated successfully !", "success");
                    blogsForm.reset('');
                    allBtn[0].classList.remove("d-none");
                    allBtn[1].classList.add("d-none");
                    showBlogs();
                }
            }
        })

    }
    showBlogs();
}