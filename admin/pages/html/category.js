export const Category = `
    <div class="grid md:grid-cols-2 gap-3">
        <div>
            <h2 class="text-2xl font-bold mb-3">
                Add new category
            </h2>
            <form class="cat-form flex flex-col gap-3">
                <div class="flex flex-col gap-2">
                    <label for="category">Category</label>
                    <input type="text" class="border p-2">
                </div>
                <button type="submit" class="bg-blue-500 p-2 w-full text-white font-bold">
                    Submit
                </button>
                <button type="button" class="bg-rose-500 d-none p-2 w-full text-white font-bold">
                    Update
                </button>
            </form>
        </div>
        <div class="table-responsive">
            <h2 class="font-bold text-2xl">
                Category List
            </h2>
            <table class="table table-striped mt-4">
                <thead>
                    <tr>
                        <th>Sr</th>
                        <th>Category</th>
                        <th>Created At </th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody class="cat-list">
                    <!-- <tr>
                        <td>1</td>
                        <td>Education</td>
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