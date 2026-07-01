export const formatDate = (d,isTime=false) =>{
    const date = new Date(d);
    let yy = date.getFullYear();
    let mm = date.getMonth()+1;
    let dd = date.getDate();
    let time = date.toLocaleTimeString();
    dd = dd < 10 ? "0"+dd : dd;
    mm = mm < 10 ? "0"+mm : mm;
    return `${dd}-${mm}-${yy} ${isTime ? time : ''}`
}


export const cnfDelete = () =>{
    return new Promise((resolve,reject)=>{
        swal({
            title: "Are you sure?",
            text: "Once deleted, you will not be able to recover this imaginary file!",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        })
        .then((willDelete) => {
        if (willDelete) {
            resolve(true);
            swal("Poof! Your imaginary file has been deleted!", {
            icon: "success",
            });
        } else {
            reject(false);
            swal("Your imaginary file is safe!");
        }
        });
    })
}

export const getDataFunc = (key) =>{
    if(localStorage.getItem(key) != null){
        let data = JSON.parse(localStorage.getItem(key));
        return data;
    }else{
        return []
    }
}