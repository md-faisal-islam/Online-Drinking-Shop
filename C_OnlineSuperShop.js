// alert();


const loadAllProduct = () =>{
    fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a')
    .then(response => response.json())
    .then(data =>{
        console.log(data);

        displayProduct(data.drinks);
    });
}

const displayProduct = (products) =>{
    const allCardContainer = document.getElementById("all-card-container");

    allCardContainer.innerHTML="";

    if(!products || products.length === 0){
        allCardContainer.innerHTML='<h3 class="product-not-found">Product Not Found !!!</h3>';

        return;
    }

    products.forEach(product =>{
        // console.log(product);

        const div = document.createElement("div");
        div.classList.add("card");

            div.innerHTML = `
                
                <img class="card-img" src=${product.strDrinkThumb} alt="" />

                <div class="card-information">
                    <h5 class="card-title">Name: ${product.strDrink.slice(0, 20)}</h5>
                    <p>Category: ${product.strCategory}</p>
                    <p>Instructions: ${product.strInstructions.slice(0, 20)}...</p>

                    <div class="card-btn-group">
                        <button onclick="AddProductToCart('${product.strDrink}', '${product.strDrinkThumb}', this)"  class="add-to-cart-btn">Add to Cart</button>
                        <button onclick="displayInDetailsCard('${product.idDrink}')"  class="details-btn">Details</button>
                    </div>

                </div>

            `;
        

        allCardContainer.appendChild(div);
    })
}

loadAllProduct();


const loadProductSearchByName = (name) =>{
    // name = name.toLowerCase();
    // console.log(name.toLowerCase());
    const searchText = name.trim();

    if(!searchText){
        loadAllProduct();
        return;
    }

    singleProductLoad(searchText);

    
}

const singleProductLoad  = (productName) =>{
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(productName)}`)
        .then(response => response.json())
        .then(data => {
            // console.log(data);

            

            displayProduct(data.drinks);
        })
        .catch(error => console.error("Search error:", error));
}

const AddProductToCart = (name, image, button) =>{
    const cartCount = document.getElementById("product-add-cnt-cart").innerText;
    let convertedCount = parseInt(cartCount);
    // console.log(convertedCount);

    // if(isAddBefore(name)){
    //     alert("This product already in Cart!!");
    //     return;
    // }
    

    convertedCount+=1;
    if(convertedCount>7){
        alert("You can't add more then 7 product.");
        return;
    }

    document.getElementById("product-add-cnt-cart").innerText = `0${convertedCount}`;

    const cartAddingProductContainer =document.getElementById("cart-adding-product-container");

    const div =document.createElement("div");
    div.classList.add("added-cart-product-info");
    let serialProduct = "00";

    if(convertedCount < 10){
        serialProduct=`0${convertedCount}`;
    }
    else{
        serialProduct = `${convertedCount}`;
    }

    
    div.innerHTML = `
    
        <p class="p-3 m-2">${serialProduct}</p>
        <img src="${image}"/>
        <p class="product-name p-3 m-2">${name}</p>
    `;

    cartAddingProductContainer.appendChild(div);

    button.innerText = "Already Selected";
    button.disabled = true;


    
}

const isAddBefore = (name) =>{
    const presentProductsCart = document.getElementById("cart-adding-product-container");

    const productNames = presentProductsCart.querySelectorAll(".product-name");

    for(const item of productNames){
        if(item.innerText.trim() === name.trim()){
            return true;
        }
    }
    return false;
}

const detailsCard = (product) =>{
    const container = document.getElementById("details-card-container");
    const modal = document.getElementById("details-modal");

    container.innerHTML = `
        <div class="details-title">
            <h3>${product.strDrink}</h3>

            <button class="close-details" onclick="document.getElementById('details-modal').close()" arial-label="Close details">&times;</button>
        
        </div>

        <img class="details-image" src="${product.strDrinkThumb}" alt="Drink photo" />

        <div class="details-body">
        <h4>Details</h4>
        <p><b>Category:</b> ${product.strCategory ?? "N/A"}</p>
        <p><b>Type:</b> ${product.strAlcoholic ?? "N/A"}</p>
        <p><b>Glass:</b> ${product.strGlass ?? "N/A"}</p>
        <p><b>Instruction:</b> ${product.strInstructions ?? "N/A"}</p> 
        
        </div>
    `;

    if(!modal.open){
            modal.showModal();
        }

}
const displayInDetailsCard = (id) =>{
    // productNameCard = productNameCard.trim();

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(response => {
            if(!response.ok){
                throw new Error("Failed to load drink!");
            }
            return response.json();
            
            })
        .then(data => {
            console.log(data);

            
            if(data.drinks && data.drinks.length > 0){
                detailsCard(data.drinks[0]);
            }
            
        })
        .catch(error => console.error("Details error:", error));
}

