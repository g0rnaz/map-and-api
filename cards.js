let template = document.querySelector("template")
let template2 = document.querySelector("#template2")
let carttext = document.querySelector("#carttext");
filterselect=document.querySelector("#filter");
searchinput=document.querySelector("#search");

let favorites = {
    favlist:[],
    save(){
        localStorage.setItem("favorites", JSON.stringify(this.favlist));
    },
    load(){
        if (JSON.parse(localStorage.getItem("favorites"))!=null)
        this.favlist = JSON.parse(localStorage.getItem("favorites"));
    },
    addname(name){
        this.favlist.push(name);
    },
    delname(name){
        for (let i=0;i<this.favlist.length;i++)
        {
            if (this.favlist[i]==name)
                this.favlist.splice(i,1);
        }
    },
    checkname(name){
        for (let i=0;i<this.favlist.length;i++)
        {
            if (this.favlist[i]==name)
            {
                return true;
            }
        }
        return false;
    }
}
favorites.load();

let cartstorage = {
        
            cardsincart:[],
            
            add(card){
                this.cardsincart.push(card.returnj())
                this.cardsincart[this.cardsincart.length-1].amount =1
                this.save()
            },
            remove(card) {
    for (let i = 0; i < this.cardsincart.length; i++) {
        if (card.name == this.cardsincart[i].name) {
            this.cardsincart.splice(i, 1);
            this.save();
            break;
        }
    }
},
            removebyindex(index){
                       this.cardsincart.splice(index, 1)
                        this.save()
                
            },
            checkincart(card){
                for(let i=0;i<this.cardsincart.length;i++){
                    if(card.about == this.cardsincart[i].about && card.category == this.cardsincart[i].category && card.discount == this.cardsincart[i].discount && card.height == this.cardsincart[i].height && card.image == this.cardsincart[i].image && card.length == this.cardsincart[i].length && card.name == this.cardsincart[i].name && card.price == this.cardsincart[i].price && card.stars == this.cardsincart[i].stars && card.weight == this.cardsincart[i].weight && card.width == this.cardsincart[i].width){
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
        
        if(localStorage.getItem("cardsincart") != null){
                let cardsinc = JSON.parse(localStorage.getItem("cardsincart"))
                carttext.textContent = cardsinc.length
                for(let i=0;i<cardsinc.length;i++){
                    cartstorage.cardsincart.push(cardsinc[i])
                }
            }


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
            create(){
                let clone = template.content.cloneNode(true)
                let div = clone.querySelector("div")
                let image = clone.querySelector("#image")
                image.src = this.#image
                let name = clone.querySelector("#name")
                name.innerHTML = this.#name
                let category = clone.querySelector("#category")
                category.innerHTML = this.#category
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
                if(this.#instock)
                {
                    instock.classList.add("green")
                }
                else{
                    instock.classList.add("red")
                }
                
                name.href=image.parentElement.href="/product.html#"+name.innerHTML;

                let button = clone.querySelector("#cardbut")
                
                button.addEventListener("click", ()=>{
                    if(JSON.parse(localStorage.getItem("logins")) != null)
                    {
                    if(button.classList.contains("tocart")){
                        button.classList.remove("tocart")
                        button.classList.add("incart")
                        button.textContent = "In cart"
                        cartstorage.add(this)
                        
                    }
                    else{
                       button.classList.add("tocart")
                        button.classList.remove("incart")
                        button.textContent = "Add to cart"
                        cartstorage.remove(this)
                    }
                    }
                    else{
                        window.location.href = "form.html"
                    }
                    
                })
                if(cartstorage.checkincart(this)){
                    button.classList.remove("tocart")
                    button.classList.add("incart")
                    button.textContent = "In cart"
                    console.log("1")
                }
                else{
                    button.classList.remove("incart")
                    button.classList.add("tocart")
                    button.textContent = "Add to cart"
                    console.log("0")
                }
                
                let favbutton = clone.querySelector(".like");
                favbutton.addEventListener("click", ()=>{
                    if (favorites.checkname(this.#name))
                    {
                        favorites.delname(this.#name);
                        favbutton.classList.remove("liked");
                    }
                    else{
                        favorites.addname(this.#name);
                        favbutton.classList.add("liked");
                    }
                    favorites.save();
                })
                if (favorites.checkname(this.#name))
                {
                    favbutton.classList.add("liked");
                    console.log("yeah added")
                } else console.log("NOT added!!!!!!!!!!!!");
                
                
                document.querySelector("#cards").append(clone)
            }
            returnj(){
                let ret = {name:this.#name, about:this.#about, stars:this.#stars, price:this.#price, discount:this.#discount, amount:this.#amount, image:this.#image, category:this.#category, weight:this.#weight, length:this.#length, width:this.#width, height:this.#height}
                return ret
            }
        }
        let products =[
            {
                weight: 1.2,
                length: 30,
                width: 20,
                height: 10,
                amount: 25,
                category: "Electronics",
                image: "https://picsum.photos/seed/headphones/400/400",
                name: "Wireless Headphones",
                about: "High-quality wireless headphones with noise cancellation and long battery life.",
                rating: 4.8,
                discount: 15,
                price: 90
            },
            {
                weight: 1.0,
                length: 25,
                width: 18,
                height: 9,
                amount: 32,
                category: "Electronics",
                image: "https://picsum.photos/seed/speaker/400/400",
                name: "Bluetooth Speaker",
                about: "Portable Bluetooth speaker with rich sound, deep bass, and waterproof design.",
                rating: 4.7,
                discount: 15,
                price: 70
            },
            {
                weight: 2.5,
                length: 40,
                width: 25,
                height: 15,
                amount: 18,
                category: "Home",
                image: "https://picsum.photos/seed/blender/400/400",
                name: "Portable Blender",
                about: "Compact rechargeable blender perfect for smoothies, shakes, and everyday use.",
                rating: 4.5,
                discount: 20,
                price: 60
            },
            {
                weight: 3.0,
                length: 35,
                width: 25,
                height: 20,
                amount: 20,
                category: "Home",
                image: "https://picsum.photos/seed/coffeemaker/400/400",
                name: "Coffee Maker",
                about: "Easy-to-use coffee maker designed to brew delicious coffee at home.",
                rating: 4.8,
                discount: 20,
                price: 100
            },
            {
                weight: 0.7,
                length: 32,
                width: 24,
                height: 4,
                amount: 45,
                category: "Fashion",
                image: "https://picsum.photos/seed/sneakers/400/400",
                name: "Casual Sneakers",
                about: "Comfortable everyday sneakers featuring breathable fabric and a durable sole.",
                rating: 4.6,
                discount: 10,
                price: 75
            }
        ]
        let cart = document.querySelector("#cart")
        let popup = document.querySelector("#popup")
        let popupdiv = document.querySelector("#popupdiv")
        let close = document.querySelector("#close")
        
        
        function cartt() {
  if (cartstorage.cardsincart.length > 0) {
    popup.style.display = "flex";

    function updateTotal() {
      let totalprice = 0;
      for (let k = 0; k < cartstorage.cardsincart.length; k++) {
        let item = cartstorage.cardsincart[k];
        let itemPrice = item.price - (item.discount / 100) * item.price;
        totalprice += itemPrice * item.amount; 
      }
      totalprice=Number.parseFloat(totalprice).toFixed(2);
      document.querySelector("#totalamount").textContent = totalprice + "$";
    }

    for (let i = 0; i < cartstorage.cardsincart.length; i++) {
      let saver = cartstorage.cardsincart[i];
      let clone = template2.content.cloneNode(true);
      let div = clone.querySelector("div");
      let increase = clone.querySelector("#increase");
      let decrease = clone.querySelector("#decrease");
      let amount1 = clone.querySelector("#amount");
      amount1.value = saver.amount;
      let img = clone.querySelector("img");

      let instorage;
      for (let j = 0; j < storage.cards.length; j++) {
        if (storage.cards[j].name == saver.name) {
          instorage = storage.cards[j];
        }
      }

      let newprice = saver.price - (saver.discount / 100) * saver.price;

      amount1.addEventListener("change", () => {
        if (amount1.value > instorage.amount) {
          amount1.value = instorage.amount;
        } else if (amount1.value <= 0) {
          amount1.value = 1;
        }
        saver.amount = Number(amount1.value);
        cartstorage.save();
        itemprice.textContent = Number.parseFloat(newprice*saver.amount).toFixed(2) + "$";
        updateTotal();
      });

      increase.addEventListener("click", () => {
        amount1.value++;
        if (amount1.value > instorage.amount) {
          amount1.value = instorage.amount;
        }
        saver.amount = Number(amount1.value);
        cartstorage.save();
        itemprice.textContent = Number.parseFloat(newprice*saver.amount).toFixed(2) + "$";
        updateTotal(); 
      });

      decrease.addEventListener("click", () => {
        amount1.value--;
        if (amount1.value <= 0) {
          amount1.value = 1;
        }
        saver.amount = Number(amount1.value);
        cartstorage.save();
        itemprice.textContent = Number.parseFloat(newprice*saver.amount).toFixed(2) + "$";
        updateTotal(); 
      });

      img.src = saver.image;
      let text = clone.querySelector("#name");
      text.textContent = saver.name;
      let itemprice = clone.querySelector(".cartitemprice");
      itemprice.textContent = itemprice.textContent = Number.parseFloat(newprice*saver.amount).toFixed(2) + "$"; + "$";

      let trash = clone.querySelector("#trash");
      trash.addEventListener("click", () => {
        div.remove();
        cartstorage.remove(saver);
        updateTotal();

        let cards = document.querySelectorAll("#card");
        for (let i = 0; i < cards.length; i++) {
          cards[i].remove();
        }
        if (localStorage.getItem("cards") != null) {
          let info = JSON.parse(localStorage.getItem("cards"));
          for (let i = 0; i < info.length; i++) {
            let card = new Card(
              info[i].name,
              info[i].about,
              info[i].stars,
              info[i].price,
              info[i].discount,
              info[i].amount,
              info[i].image,
              info[i].category,
              info[i].weight,
              info[i].length,
              info[i].width,
              info[i].height
            );
            card.create();
          }
        }
      });

      popupdiv.append(clone);
    }

    updateTotal();
  }
}
        
        close.addEventListener("click", function(){
            popup.style.display = "none"
            let cards = document.querySelectorAll("#cartcard")
            cards.forEach(element => {
                element.remove()
            });
        })
        
        cart.addEventListener("click", function(){
            cartt()
        })
        
        let ret = document.querySelector("#ret")
        let order = document.querySelector("#order")
        let orderpopup = document.querySelector("#orderpopup")
        let orderform = document.querySelector("#orderform")
        
        ret.addEventListener("click", function(){
            popup.style.display = "flex"
            orderpopup.style.display = "none"
            cartt()

        })
        order.addEventListener("click", function(){
            popup.style.display = "none"
            let incartamount = document.querySelectorAll("#amount")
            orderpopup.style.display = "flex"
            setTimeout(() => {
  window.maap?.invalidateSize();
}, 0);
            let cards = document.querySelectorAll("#cartcard")
            cards.forEach(element => {
                element.remove()
            });

        })
         let close1 = document.querySelector("#close1")
        close1.addEventListener("click", function(){
            orderpopup.style.display = "none"
        })
        /*let arr =[]
        for(let i =0;i<products.length;i++){
            let item=products[i];
            let one = new Card(item.name, item.about, item.rating, item.price, item.discount, item.amount, item.image, item.category, item.weight, item.length, item.width, item.height)
            
            arr.push(one)
        }*/
        orderform.addEventListener("submit", function(e){
                e.preventDefault()
                popup.style.display = "none"
                orderpopup.style.display = "none"
                let name = document.querySelector("#name").value
                let surname = document.querySelector("#surname").value
                let phone = document.querySelector("#phone").value
                let cardnumber = document.querySelector("#cardnumber").value
                let cardexpiry = document.querySelector("#cardexpiry").value
                let cvv = document.querySelector("#cvv").value
                console.log("ordered to " + document.querySelector("#picked").innerHTML + "by: " + name + " " + surname + " phone: " + phone + " card information: " + cardnumber + " cvv: " + cvv + " cardexpiry: " + cardexpiry)

            })
        let storage = {
            cards:[],
            add(card){
                this.cards.push(card.returnj())
                this.save()
            },
            save(){
                localStorage.setItem("cards", JSON.stringify(this.cards))
            },
        }
        
       /*for(let i=0;i<arr.length;i++){
            storage.add(arr[i])
        }*/
        try{
        window.addEventListener("load", function(){
        if(localStorage.getItem("cards") != null)
        {
        let info = JSON.parse(localStorage.getItem("cards"))

        for(let i=0;i<info.length;i++)
        {
            let card = new Card(info[i].name, info[i].about, info[i].stars, info[i].price, info[i].discount, info[i].amount, info[i].image, info[i].category, info[i].weight, info[i].length, info[i].width, info[i].height)
            card.create()
            storage.cards.push(card)
            for (let j = 0; j<=i;j++)
            {
                if (i==j)
                {
                    document.querySelector("#filter").insertAdjacentHTML("beforeend", `<option value="${info[i].category}">${info[i].category}</option>`)
                    let button=document.createElement("div");
                    button.classList.add("filterbtn");
                    button.innerText=`${info[i].category}`;
                    button.addEventListener("click", ()=>{
                        document.querySelector("#filter").value=button.innerText;
                        regenerate();
                        button.classList.add("chosenfilterbtn");
                    })
                    document.querySelector("#filterbuttons").insertAdjacentElement("beforeend", button);
                    
                }
                if (info[i].category==info[j].category)
                    break;
            }
        }
            regenerate();
        }
        
        
        })}
        catch(error){
            console.log(error)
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
        //фильтр
        let favfilter=false;
        
        function regenerate(){
            let cardlist=document.querySelectorAll(".card");
            for(let i =0;i<cardlist.length;i++){
                cardlist[i].remove();
            }
            let categorylist=document.querySelectorAll(".filterbtn");
            for(let i =0;i<categorylist.length;i++){
                if (categorylist[i].innerText!=filterselect.value)
                categorylist[i].classList.remove("chosenfilterbtn");
            }
            let info = JSON.parse(localStorage.getItem("cards"))
            for(let i=0;i<info.length;i++)
            {
                let card = new Card(info[i].name, info[i].about, info[i].stars, info[i].price, info[i].discount, info[i].amount, info[i].image, info[i].category, info[i].weight, info[i].length, info[i].width, info[i].height)
                let query=searchinput.value.toLowerCase();
                let itemname=card.name.toLowerCase();
                let itemabout=card.about.toLowerCase();
                if (itemname.search(query)!=-1 || itemabout.search(query)!=-1 || query=="")
                    if (card.category==filterselect.value||filterselect.value=="All")
                        if (favorites.checkname(card.name) || favfilter==false)
                            card.create(card.category);
                console.log(card.name+card.name.search(searchinput.value))
            }
        }

        
        filterselect.addEventListener("input", function(e) {
            regenerate();
        });
        searchinput.addEventListener("input", function(e) {
            regenerate();
        });

        let allbtn=document.querySelector(".filterbtn");
        allbtn.addEventListener("click", ()=>{
            document.querySelector("#filter").value="All";
            regenerate();
            allbtn.classList.add("chosenfilterbtn");
        })

        
        let favfilterbtn=document.querySelector("#favfilter");
        favfilterbtn.addEventListener("click", ()=>{
            if (favfilter==true){
                favfilter=false;
                favfilterbtn.classList.remove("chosenfavfilter");
            }
            else{
                favfilter=true;
                favfilterbtn.classList.add("chosenfavfilter");
            }
            regenerate();
        })
        
        searchinput.value=window.location.hash.substring(1);
        searchinput.value=searchinput.value.replace(/%20/g, ' ');
        window.addEventListener("pageshow", function () {
              let savedTheme = localStorage.getItem("theme");
    let themeToggle = document.querySelector(".theme-toggle");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.textContent = "☀️";
    } else {
        document.body.classList.remove("dark-theme");
        themeToggle.textContent = "🌙";
    }
    let saved = JSON.parse(localStorage.getItem("cardsincart")) || [];
    cartstorage.cardsincart = saved;
    carttext.textContent = saved.length;
    let allCards = document.querySelectorAll(".card");
    for (let i = 0; i < allCards.length; i++) {
        let name = allCards[i].querySelector("#name").textContent;
        let btn = allCards[i].querySelector("#cardbut");
        
        let inCart = false;
        for (let j = 0; j < saved.length; j++) {
            if (saved[j].name === name) {
                inCart = true;
                break;
            }
        }

        if (inCart) {
            btn.classList.remove("tocart");
            btn.classList.add("incart");
            btn.textContent = "In cart";
        } else {
            btn.classList.remove("incart");
            btn.classList.add("tocart");
            btn.textContent = "Add to cart";
        }
    }
});
let themeToggle = document.querySelector("#themeToggle");
if(localStorage.getItem("logins") == null){
    localStorage.removeItem("cardsincart")
}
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