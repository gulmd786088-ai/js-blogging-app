export const Blogs = `
    <div class="grid md:grid-cols-3 gap-3">
        <div>
            <h2 class="text-2xl font-bold mb-3">
                Add new blogs
            </h2>
            <form class="blogs-form flex flex-col gap-3">
                <div class="flex flex-col gap-2">
                    <label for="category">Slect category</label>
                    <select class="form-select">
                        <option value="choose category">
                            Choose category
                        </option>
                    </select>
                </div>
                <div class="flex flex-col gap-2">
                    <label for="category">Thumbnail</label>
                    <input type="file" class="form-control">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="category">Title</label>
                    <input type="text" class="form-control">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="category">Description</label>
                    <textarea class="form-control"></textarea>
                </div>
                <button type="submit" class="bg-blue-500 p-2 w-full text-white font-bold">
                    Submit
                </button>
                <button type="button" class="bg-rose-500 d-none p-2 w-full text-white font-bold">
                    Update
                </button>
            </form>
        </div>
        <div class="table-responsive grid md:col-span-2">
            <table class="table table-striped mt-6">
                <thead>
                    <tr>
                        <th>Sr</th>
                        <th>Thumbnail</th>
                        <th>Category</th>
                        <th>Title</th>
                        <th>Desc</th>
                        <th>Created At </th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody class="blogs-list">
                    <!-- <tr>
                        <td>1</td>
                        <td>
                            <img width="50" src="https://pbwebdev.co.uk/wp-content/uploads/2018/12/blogs.jpg" alt="">
                        </td>
                        <td>Education</td>
                        <td>Just for code</td>
                        <td>An internation brand of coding</td>
                        <td>12-08-2000</td>
                        <td>
                            <button class=" btn btn-primary rounded-full">
                                <i class="fa fa-edit"></i>
                            </button>
                            <button class=" btn btn-danger rounded-full">
                                <i class="fa fa-trash"></i>
                            </button>
                        </td>
                    </tr> -->
                </tbody>
            </table>
        </div>
    </div>
`;