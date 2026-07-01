export const Register = `
    <div class="grid md:grid-cols-3">
        <div class="border-r-8 border-blue-500 rounded"></div>
        <div class="p-4 flex flex-col gap-3">
            <h1 class="text-2xl font-bold text-white bg-blue-500 p-2">
                Registration Form
            </h1>
            <form class="reg-form flex flex-col gap-3">
                <div>
                    <label for="name">Name</label>
                    <br>
                    <input type="text" class="border p-2 w-full">
                </div>
                <div>
                    <label for="email">Email</label>
                    <br>
                    <input type="email" class="border p-2 w-full">
                </div>
                <div>
                    <label for="password">Password</label>
                    <br>
                    <input type="password" class="border p-2 w-full">
                </div>
                <div>
                    <label for="mobile">Mobile</label>
                    <br>
                    <input type="mobile" class="border p-2 w-full">
                </div>
                <button class="mt-2 bg-blue-500 p-2 w-full text-white font-bold">
                    Submit
                </button>
            </form>
        </div>
        <div></div>
    </div>
`;