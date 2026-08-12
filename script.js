//Task-1 Product Cards

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products = document.querySelector(".products");

    data.forEach(c => {

        let card = document.createElement("div");

        card.innerHTML = `
            <h2>${c.title}</h2>

            <img src="${c.image}" width="150">

            <p>Price: $${c.price}</p>

            <p>Category: ${c.category}</p>

            <p>Rating: ${c.rating.rate}</p>
        `;

        products.append(card);
    });

});

//Task-2 Product Description

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products1 = document.querySelector(".products1");

    data.forEach(c => {

        let div = document.createElement("div");

        div.innerHTML = `
            <h2>Title: ${c.title}</h2>
            <p>Description: ${c.description.slice(0, 50)}</p>
            <p>Price: $${c.price}</p>
        `;

        products1.append(div);
    });

});

//Task-3 Product List

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let api = document.querySelector(".api");

    data.forEach(c => {

        let div = document.createElement("div");

        div.innerHTML = `
            <h2>Product: ${c.title}</h2>
            <p>Price: $${c.price}</p>
            <p>Category: ${c.category}</p>

            <img src="${c.image}" width="150">
        `;

        api.append(div);
    });

});

//Task-4 Product Image Gallery

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let gallery = document.querySelector(".gallery");

    data.forEach(c => {

        let img = document.createElement("img");

        img.src = c.image;
        img.width = 150;

        gallery.append(img);
    });

});

//Task-5 Category Display

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products2 = document.querySelector(".products2");

    data.forEach(c => {

        let div = document.createElement("div");

        div.innerHTML = `
            <h2>Title: ${c.title}</h2>
            <p>Category: ${c.category}</p>
            <p>Price: $${c.price}</p>
        `;

        products2.append(div);
    });

});

//Task-6 Product Details Card

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products3 = document.querySelector(".products3");

    data.forEach(c => {

        let card = document.createElement("div");

        card.innerHTML = `
            <hr>

            <h2>${c.title}</h2>

            <img src="${c.image}" width="150">

            <p>Description: ${c.description}</p>

            <p>Category: ${c.category}</p>

            <p>Price: $${c.price}</p>

            <p>Rating: ${c.rating.rate}</p>

            <hr>
        `;

        products3.append(card);
    });

});


//Task-7 Rating Details

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products4 = document.querySelector(".products4");

    data.forEach(c => {

        let div = document.createElement("div");

        div.innerHTML = `
            <h2>Product: ${c.title}</h2>

            <p>Rating: ${c.rating.rate}</p>

            <p>Reviews: ${c.rating.count}</p>
        `;

        products4.append(div);
    });

});

//Task-8 First 20 Characters

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products5 = document.querySelector(".products5");

    data.forEach(c => {

        let div = document.createElement("div");

        div.innerHTML = `
            <h2>Title: ${c.title}</h2>

            <p>
                Description: ${c.description.slice(0, 20)}
            </p>
        `;

        products5.append(div);
    });

});

//Task-9 Change Button Content

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products6 = document.querySelector(".products6");

    data.forEach(c => {

        let card = document.createElement("div");

        card.innerHTML = `
            <h2>${c.title}</h2>

            <img src="${c.image}" width="150">

            <p>Category: ${c.category}</p>

            <button>Buy for $${c.price}</button>
        `;

        products6.append(card);
    });

});

//Task-10 Complete Product Card

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products7 = document.querySelector(".products7");

    data.forEach(c => {

        let card = document.createElement("div");

        card.innerHTML = `
            
            <hr>

            <img src="${c.image}" width="180">

            <h2>
                Title: ${c.title}
            </h2>

            <p>
                Category: ${c.category}
            </p>

            <p>
                Description:
                ${c.description.slice(0, 50)}...
            </p>

            <p>
                Price: $${c.price}
            </p>

            <p>
                Rating: ${c.rating.rate}
            </p>

            <p>
                Reviews: ${c.rating.count}
            </p>

            <button>
                Buy Now
            </button>

            <hr>
        `;

        products7.append(card);

    });

});

//Bonus Task

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    let products8 = document.querySelector(".products8");

    data.forEach(c => {

        let card = document.createElement("div");

        card.innerHTML = `
            
            <hr>

            <img src="${c.image}" width="180">

            <h1>
                Title: ${c.title}
            </h1>

            <p>
                Category: ${c.category}
            </p>

            <p>
                Description:
                ${c.description.slice(0, 50)}...
            </p>

            <p>
                Price: $${c.price}
            </p>

            <p>
                Rating: ${c.rating.rate}
            </p>

            <p>
                Reviews: ${c.rating.count}
            </p>

            <button>
                Buy Now
            </button>

            <hr>
        `;

        products8.append(card);

    });

});