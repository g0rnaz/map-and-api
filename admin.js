          let form = document.forms[0]

        let template = document.querySelector("template")
        class Card{
            #name
            #about 
            #stars 
            #price
            #discount
            #instock
            #amount
            #image
            #category
            #weight
            #length
            #width
            #height
            constructor(name, about, stars, price, discount, amount, image, category, weight, length, width, height){
                this.#name = name
                this.#about = about
                this.#stars = stars
                this.#price = price
                this.#discount = discount
                this.#amount = amount
                this.#instock = (amount>0)
                this.#image = image
                this.#category = category
                this.#weight = weight
                this.#length = length
                this.#width = width
                this.#height = height
            }
            get name(){
                return this.#name
            }
            get about(){
                return this.#about
            }
            get stars(){
                return this.#stars
            }
            get price(){
                return this.#price
            }
            get discount(){
                return this.#discount
            }
            get instock(){
                return this.#instock
            }
            get amount(){
                return this.#amount
            }
            get image(){
                return this.#image
            }
            get category(){
                return this.#category
            }
            get weight(){
                return this.#weight
            }
            get length(){
                return this.#length
            }
            get width(){
                return this.#width
            }
            get height(){
                return this.#height
            }
            set name(value){
                this.#name = value
            }
            set about(value){
                this.#about = value
            }
            set stars(value){
                this.#stars = value
            }
            set price(value){
                this.#price = value
            }
            set discount(value){
                this.#discount = value
            }
            set instock(value){
                this.#instock = value
            }
            set amount(value){
                this.#amount = value
                this.#instock = (amount>0)
            }
            set image(value){
                this.#image = value
            }
            set category(value){
                this.#category = value
            }
            returnj(){
                let ret = {name:this.#name, about:this.#about, stars:this.#stars, price:this.#price, discount:this.#discount, amount:this.#amount, image:this.#image, category:this.#category, weight:this.#weight, length:this.#length, width:this.#width, height:this.#height}
                return ret
            }
            create(){
                let clone = template.content.cloneNode(true)
                let div = clone.querySelector("div")
                let image = clone.querySelector("#image")
                image.src = this.#image
                let name = clone.querySelector("#name")
                name.innerHTML = this.#name
                let category = clone.querySelector("#category")
                category.innerHTML = this.#category
                let about = clone.querySelector("#about")
                about.innerHTML = this.#about
                let rating = clone.querySelector("#rating")
                rating.innerHTML = ""
                for(let i=0;i<Math.round(this.#stars);i++){
                    rating.innerHTML += "★"
                }
                if (rating.innerHTML=="") rating.innerHTML="★";
                rating.innerHTML += `<span class="rating"> ${this.#stars}<span>`;
                let price = clone.querySelector("#dprice")
                let nodprice = clone.querySelector("#rprice")
                let baseprice=Number.parseFloat(this.#price).toFixed(2);
                if(this.#discount>0)
                {
                    let newprice=this.#price-this.#discount/100*this.#price;
                    newprice=Number.parseFloat(newprice).toFixed(2);
                    Number.parseFloat(newprice).toFixed(2);
                    price.innerHTML = `${newprice}$`
                    
                    nodprice.innerHTML = `${baseprice}$`
                }
                else{
                    price.innerHTML = `${baseprice}$`
                    nodprice.innerHTML = "&nbsp"
                }
                
                let instock = clone.querySelector("#instock") 
                
                let change = clone.querySelector("#change")
                change.addEventListener("click", event=>{
                    let ask = prompt("are you sure? (y)")
                    if(ask == "y")
                {
                    
                    this.#name = form.namef.value
                    name.innerHTML = form.namef.value
                    this.#about = form.aboutf.value
                    about.innerHTML = form.aboutf.value
                    this.#stars = form.starsf.value
                    rating.innerHTML = form.starsf.value
                    this.#price = form.pricef.value
                    price.innerHTML = form.pricef.value
                    this.#discount = form.discountf.value
                    this.#instock = form.instockf.value === "true"
                    this.#image = imagesaver
                    image.src = imagesaver
                    
                    storage.save()
                }
                if(this.#instock)
                {
                    instock.classList.add("green")
                    instock.classList.remove("red")
                }
                else{
                    instock.classList.add("red")
                    instock.classList.remove("green")
                }
                })
                let del = clone.querySelector("#delete")
                del.addEventListener("click", event=>{
                    let ask = prompt("are you sure?")
                    if(ask == "y")
                {
                    let i = storage.cards.indexOf(this)
                    storage.del(i)
                    div.remove()
                    cartstorage.remove(this)

                }
                })
                document.querySelector("#cards").append(clone)
            }
        }
  

    
            let storage = {
            cards:[],
            add(card){
                this.cards.push(card.returnj())
                this.save()
            },
            save(){
                let data = []
                for(let i=0;i<this.cards.length;i++){
                    let e = this.cards[i].returnj()
                    data.push(e)
                }
                localStorage.setItem("cards", JSON.stringify(data))
            },
            del(i){
                this.cards.splice(i,1)
                this.save()
            }
        }
        
        let cartstorage = {
            cardsincart:[],
            add(card){
                this.cardsincart.push(card.returnj())
                
                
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
            checkincart(card){
                for(let i=0;i<this.cardsincart.length;i++){
                    console.log(card)
                    console.log(this.cardsincart[i])
                    if(card.about == this.cardsincart[i].about && card.amount == this.cardsincart[i].amount && card.category == this.cardsincart[i].category && card.discount == this.cardsincart[i].discount && card.height == this.cardsincart[i].height && card.image == this.cardsincart[i].image && card.length == this.cardsincart[i].length && card.name == this.cardsincart[i].name && card.price == this.cardsincart[i].price && card.stars == this.cardsincart[i].stars && card.weight == this.cardsincart[i].weight && card.width == this.cardsincart[i].width){
                        return true
                    }
                }
                return false
            },
            save(){
                localStorage.setItem("cardsincart", JSON.stringify(this.cardsincart))
            },
        }
        
        window.addEventListener("load", function(){
        if(localStorage.getItem("cardsincart") != null){
                let cardsinc = JSON.parse(localStorage.getItem("cardsincart"))
                for(let i=0;i<cardsinc.length;i++){
                    cartstorage.cardsincart.push(cardsinc[i])
                }
            }
        let info = JSON.parse(localStorage.getItem("cards"))
        if(info){
        storage.cards = []
        for(let i=0;i<info.length;i++)
        {
            let card = new Card(info[i].name, info[i].about, info[i].stars, info[i].price, info[i].discount, info[i].amount, info[i].image, info[i].category, info[i].weight, info[i].length, info[i].width, info[i].height)
            card.create()
            storage.cards.push(card)
        }
        }
        
        })
        form.addEventListener("submit", function(e){
            e.preventDefault()
            let card = new Card(form.namef.value, form.aboutf.value, form.starsf.value, form.pricef.value, form.discountf.value, form.instockf.value, imagesaver, form.categoryf.value, form.weightf.value, form.lengthf.value, form.widthf.value, form.heightf.value)
            card.create()
            storage.cards.push(card)
            storage.save()
       })
       window.addEventListener("load", function(){
            if(localStorage.getItem("logins")!=null)
        {
            let login = JSON.parse(localStorage.getItem("logins"))
            if(!(login[0].email == "admin@gmail.com" && login[0].password == "Admin!1"))
            {
                window.location.href = "index.html"
            }
           
        }
        })
        function printFiles(e) {  
}
window.addEventListener("storage", (e)=>{
            if(e.newValue != e.oldValue){
               let cards = document.querySelectorAll("#card")
               for(let i=0;i<cards.length;i++){
                cards[i].remove()
               }
               if(localStorage.getItem("cards") != null)
        {
        let info = JSON.parse(localStorage.getItem("cards"))

        for(let i=0;i<info.length;i++)
        {
            let card = new Card(info[i].name, info[i].about, info[i].stars, info[i].price, info[i].discount, info[i].amount, info[i].image, info[i].category, info[i].weight, info[i].length, info[i].width, info[i].height)
            card.create()
        }
        }
        
            }
            
        })
let imagesaver
form.imagef.addEventListener("change", (e)=>{
    e.preventDefault()
    const file = e.target.files[0];  
    console.log(file)
     if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();

      reader.onload = (event) => {
        imagesaver = event.target.result; 
      };
      reader.readAsDataURL(file)
    }
})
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
if (JSON.parse(localStorage.getItem("logins")) == null)
    window.location.href="/index.html";
