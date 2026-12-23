

let tocartbut = document.querySelector("#tocart")

let productname=window.location.hash.substring(1);
productname=productname.replace(/%20/g, ' ');
let product;
let info = JSON.parse(localStorage.getItem("cards"))


for (let i = 0; i<info.length; i++)
{
    if (info[i].name==productname)
    {
        console.log(info[i].height)
        product=info[i];
        product.instock=(product.amount>0);
        break;
    }
}


if (product){
    let cartstorage = {
        cardsincart:[],
            add(card){
            this.cardsincart.push(product)
            
            
            this.save()
        },
        remove(card){
            for (let i = 0; i < this.cardsincart.length; i++) {
        if (card.name == this.cardsincart[i].name) {
            this.cardsincart.splice(i, 1);
            this.save();
            break;
        }
    }
            
        },
        checkincart(product) {
    this.cardsincart = [];
    if (localStorage.getItem("cardsincart") != null) {
        let cardsinc = JSON.parse(localStorage.getItem("cardsincart"));
        carttext.textContent = cardsinc.length;
        for (let i = 0; i < cardsinc.length; i++) {
            this.cardsincart.push(cardsinc[i]);
        }
    }
    for (let i = 0; i < this.cardsincart.length; i++) {
        if (product.name == this.cardsincart[i].name) {
            return true;
        }
    }
    return false;
},
        save(){
            carttext.textContent = this.cardsincart.length
            localStorage.setItem("cardsincart", JSON.stringify(this.cardsincart))
        },
    }
    if(cartstorage.checkincart(product)){

                tocartbut.classList.add("incart")
                tocartbut.textContent = "In cart"
                console.log("1")
            }
    else{
        console.log(product.name)
        for(let i=0;i<cartstorage.cardsincart.length;i++)
        {
            console.log(cartstorage.cardsincart[i].name)
        }
        tocartbut.classList.add("tocart")
        tocartbut.textContent = "Add to cart"
        console.log("0")
    }  
    tocartbut.addEventListener("click", function(){
        if(tocartbut.classList.contains("tocart")){
            tocartbut.classList.remove("tocart")
            tocartbut.classList.add("incart")
            tocartbut.textContent = "In cart"
            cartstorage.add(product)
            
        }
        else{
        tocartbut.classList.add("tocart")
            tocartbut.classList.remove("incart")
            tocartbut.textContent = "Add to cart"
            cartstorage.remove(product)
        }
        
    })
}



if (!product)
{
    document.querySelector("#notfound").style.display = "block";
    document.querySelector("#product").style.display = "none";
    document.querySelector("#back").style.display = "none";
    document.querySelector(".cart").style.display = "none";
    document.title="Not found";
}
else
{
    document.title=product.name;
    let newprice=product.price-product.discount/100*product.price;
    newprice=Number.parseFloat(newprice).toFixed(2);
    let baseprice=Number.parseFloat(product.price).toFixed(2);
    document.querySelector("#image img").src=product.image;
    document.querySelector("#name").textContent=product.name;
    document.querySelector("#category").textContent=product.category;
    if (!product.instock)
    {
        document.querySelector("#instock").textContent="Out of stock";
        document.querySelector("#instock").style.color="red";
    }
    document.querySelector("#rating").textContent="⭐ "+product.stars;
    document.querySelector("#about").textContent=product.about;

    document.querySelector("#price").textContent=newprice+"$";
    if (product.discount>0)
    {
        document.querySelector("#baseprice").textContent=baseprice+"$";
        document.querySelector("#price").classList.add("discountprice");
        document.querySelector("#discount").textContent="-"+product.discount+"%";
    } else document.querySelector("#discount").style.display="none";

    document.querySelector("#sizeinfo").innerHTML=`
    Weight: ${product.weight}kg<br>
    Size: ${product.length}x${product.width}x${product.height} cm<br>
    `
}
let themeToggle = document.querySelector("#themeToggle");
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    let dark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = dark ? "☀️" : "🌙";

    localStorage.setItem("theme", dark ? "dark" : "light");
});
window.addEventListener("pageshow", function () {
              let savedTheme = localStorage.getItem("theme");
    let themeToggle = document.querySelector(".theme-toggle");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.textContent = "☀️";
    } else {
        document.body.classList.remove("dark-theme");
        themeToggle.textContent = "🌙";
    }})