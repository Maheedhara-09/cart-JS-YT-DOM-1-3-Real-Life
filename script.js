var product = [
    { name: "green chair", headline: "master director", price: "10000", image: "https://plus.unsplash.com/premium_photo-1709999650590-deeb1b76d2a4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZyZWUlMjBpbWFnZXNibHVlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D" },
    { name: "white chair", headline: "soft like cloud", price: "15000", image: "https://images.unsplash.com/photo-1590605464732-c291c01c9db9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZnJlZSUyMGltYWdlc3doaXRlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D" },
    { name: "trad chair", headline: "old is gold", price: "20000", image: "https://images.unsplash.com/photo-1658071372366-8a658d8a9835?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZyZWUlMjBpbWFnZXNibHVlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D" },
];
var popular = [
    { name: "green chair", headline: "master director", price: "10000", image: "https://plus.unsplash.com/premium_photo-1709999650590-deeb1b76d2a4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZyZWUlMjBpbWFnZXNibHVlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D" },
    { name: "white chair", headline: "soft like cloud", price: "15000", image: "https://images.unsplash.com/photo-1590605464732-c291c01c9db9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZnJlZSUyMGltYWdlc3doaXRlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D" },
    { name: "trad chair", headline: "old is gold", price: "20000", image: "https://images.unsplash.com/photo-1658071372366-8a658d8a9835?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZyZWUlMjBpbWFnZXNibHVlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D" },
];
var cart = [];
function addProduct() {
    var clutter = "";
    product.forEach(function (product, index) {
        clutter += `            <div class="product w-fit rounded-xl p-2 bg-white">
                <div class="image w-[14rem] h-[13rem] bg-zinc-200 rounded-xl">
                    <img class="w-full h-full object-cover" src="${product.image}"/>
                </div>
                <div class="data w-full px-2 py-5">
                    <h1 class="font-semibold text-xl leading-none tracking-tight">${product.name}</h1>
                    <div class="flex justify-between w-full items-center mt-2">
                        <div class="w-1/2">
                            <h3 class="font-semibold opacity-20">${product.headline}</h3>
                            <h4 class="font-semibold mt-2">₹${product.price}</h4>
                        </div>
                        <button data-index="${index}" class="w-10 h-10 rounded-full shader text-yellow-400">
                        <i data-index="${index}" class="ri-add-line"></i></button>
                    </div>
                </div>
            </div>`;
    });
    document.querySelector(".products").innerHTML = clutter;
};
function addPopularProducts() {
    var clutter = "";
    popular.forEach(function (product) {
        clutter += `                <div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[60%] flex-shrink-0">
                    <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
                        <img class="w-full h-full object-cover"
                            src="${product.image}"
                            alt="">
                    </div>
                    <div class="data py-2 w-full">
                        <h1 class="leading-none font-semibold">${product.name}</h1>
                        <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${product.headline}</h4>
                        <h4 class="mt-3 font-semibold text-zinc-500">₹${product.price}</h4>
                    </div>
                </div>`;
    });
    document.querySelector(".populars").innerHTML = clutter;
};
function addToCart() {
    document.querySelector(".products").addEventListener("click", function (e) {

        let index = e.target.dataset.index;

        if (index !== undefined) {
            cart.push(product[index]);
            console.log(cart);
        }

    });
}

function showCart() {
    document.querySelector(".carticon").addEventListener("click", function () {

        let cartBox = document.querySelector(".cartexpnd");
        cartBox.classList.remove("hidden");

        var clutter = "";
        cart.forEach(function (prod, index) {
            clutter += `
            <div class="flex items-center justify-between p-3 bg-white rounded-lg shadow">
                <div class="flex items-center gap-3">
                    <img src="${prod.image}" class="w-12 h-12 rounded-lg object-cover"/>
                    <div>
                        <h3 class="font-semibold text-sm">${prod.name}</h3>
                        <h4 class="opacity-40 text-xs">${prod.headline}</h4>
                    </div>
                </div>
                <h4 class="font-semibold text-zinc-600">₹${prod.price}</h4>
            </div>`;
        });

        cartBox.innerHTML = clutter;
    });
}
showCart();
addToCart();
addProduct();
addPopularProducts();