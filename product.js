
let test=document.querySelector("#test");



//real---------------------------------
let tocartbut = document.querySelector("#tocart")

let productname=window.location.hash.substring(1);;
productname=productname.replace(/%20/g, ' ');
let product;
let info = JSON.parse(localStorage.getItem("cards"))


for (let i = 0; i<info.length; i++)
{
    if (info[i].name==productname)
    {
        product=info[i];
        product.instock=(product.amount>0);
        break;
    }
}

 let cartstorage = {
            cardsincart:[],
             add(card){
                this.cardsincart.push(product)
                
                
                this.save()
            },
            remove(card){
                for(let i=0;i<this.cardsincart.length;i++){
                    if(card.about == this.cardsincart[i].about && card.amount == this.cardsincart[i].amount && card.category == this.cardsincart[i].category && card.discount == this.cardsincart[i].discount && card.height == this.cardsincart[i].height && card.image == this.cardsincart[i].image && card.length == this.cardsincart[i].length && card.name == this.cardsincart[i].name && card.price == this.cardsincart[i].price && card.stars == this.cardsincart[i].stars && card.weight == this.cardsincart[i].weight && card.width == this.cardsincart[i].width){
                        this.cardsincart.splice(i, 1)
                        this.save()
                    }
                }
                
            },
            checkincart(product){
                for(let i=0;i<this.cardsincart.length;i++){
                    console.log(product.name)
                    console.log(this.cardsincart[i].name)
                    if(product.name == this.cardsincart[i].name){
                        return true
                    }
                }
                return false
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
    




if (!product)
{
    document.querySelector("#notfound").style.display = "block";
    document.querySelector("#product").style.display = "none";
}
else
{
    let newprice=product.price-product.discount/100*product.price;
    document.querySelector("#image img").src=product.image;
    document.querySelector("#name").textContent=product.name;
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
        document.querySelector("#baseprice").textContent=product.price+"$";
        document.querySelector("#price").classList.add("discountprice");
        document.querySelector("#discount").textContent="-"+product.discount+"%";
    } else document.querySelector("#discount").style.display="none";

    document.querySelector("#sizeinfo").innerHTML=`
    Weight: ${product.weight}kg<br>
    Size: ${product.length}x${product.width}x${product.height} cm<br>
    `
}

window.addEventListener("load", function(){
            if(localStorage.getItem("cardsincart") != null){
                let cardsinc = JSON.parse(localStorage.getItem("cardsincart"))
                carttext.textContent = cardsinc.length
                for(let i=0;i<cardsinc.length;i++){
                    cartstorage.cardsincart.push(cardsinc[i])
                }
                console.log(cartstorage.cardsincart)
            }})