let template = document.querySelector("template")
        class Card{
            #name
            #about 
            #stars 
            #price
            #discount
            #instock 
            #image 
            constructor(name, about, stars, price, discount, instock, image){
                this.#name = name
                this.#about = about
                this.#stars = stars
                this.#price = price
                this.#discount = discount
                this.#instock = instock
                this.#image = image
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
            get image(){
                return this.#image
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
            set image(value){
                this.#image = value
            }
            create(){
                let clone = template.content.cloneNode(true)
                let div = clone.querySelector("div")
                let image = clone.querySelector("#image")
                image.src = this.#image
                let name = clone.querySelector("#name")
                name.innerHTML = this.#name
                let about = clone.querySelector("#about")
                about.innerHTML = this.#about
                let rating = clone.querySelector("#rating")
                rating.innerHTML = ""
                for(let i=0;i<this.#stars;i++){
                    rating.innerHTML += "★"
                }
                let price = clone.querySelector("#dprice")
                let nodprice = clone.querySelector("#rprice")
                if(this.#discount>0)
                {
                    
                price.innerHTML = `${this.#price-this.#discount/100*this.#price}$`
                
                nodprice.innerHTML = `${this.#price}$`
                }
                else{
                price.innerHTML = `${this.#price}$`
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
                document.body.append(clone)
            }
            returnj(){
                let ret = {name:this.#name, about:this.#about, stars:this.#stars, price:this.#price, discount:this.#discount, instock:this.#instock, image:this.#image}
                return ret
            }
        }
        let arr =[]
        for(let i =0;i<4;i++){
            let one = new Card("123", "about", 5, 100, 10, true, "img/images.jpg")
            arr.push(one)
            one.create()
        }
        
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
        for(let i=0;i<arr.length;i++){
            storage.add(arr[i])
        }
        try{
        window.addEventListener("load", function(){
        let info = JSON.parse(localStorage.getItem("cards"))
        for(let i=0;i<info.length;i++)
        {
            let card = new Card(info[i].name, info[i].about, info[i].stars, info[i].price, info[i].discount, info[i].instock, info[i].image)
            card.create()
        }
        
        })}
        catch(error){
            console.log(error)
        }