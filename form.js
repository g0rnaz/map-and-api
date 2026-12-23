        let form = document.forms[0]
        form.email.addEventListener("invalid", function(){
            if(email.validity.patternMismatch)
        {
            email.setCustomValidity("не правильно")
        }
            
        })
        form.repeat.addEventListener("input", function(){
            if(form.password.value != form.repeat.value)
        {
            form.password.setCustomValidity("не соответствуют")
            form.repeat.setCustomValidity("не соответствуют")
        }
        else{
            form.password.setCustomValidity("")
            form.repeat.setCustomValidity("")
        }
        })
        form.password.addEventListener("input", function(){
            if(form.password.value != form.repeat.value && form.repeat.value!="")
        {
            form.password.setCustomValidity("не соответствуют")
            form.repeat.setCustomValidity("не соответствуют")
        }
        else{
            form.password.setCustomValidity("")
            form.repeat.setCustomValidity("")
        }
        })
        class login{
            #email
            #password
            constructor(email, password){
                this.#email = email
                this.#password = password
            }
            get email(){
                return this.#email
            }
            get password(){
                return this.#password
            }
            set email(value){
                this.#email = value
            }
            set password(value){
                this.#password = value
            }
            returnj(){
                let login = {email:this.#email, password:this.#password}
                return login
            }
        }
        let  storage = {
            logins: [],
            add(login){
                this.logins.push(login.returnj())
                this.save()
            },
            save(){
                localStorage.setItem("logins", JSON.stringify(this.logins))
            }
        }
        form.addEventListener("submit", function(){
            let log = new login(form.email.value, form.password.value)
            console.log(log.email)
            console.log(log.password)
            console.log(log)
            storage.add(log)
            if(form.email.value == "admin@gmail.com" && form.password.value == "Admin!1")
            {
                window.location.href = "admin.html"
            }
            else{
                window.location.href = "index.html"
            }
            
        })
        window.addEventListener("load", function(){
            if(localStorage.getItem("logins")!=null)
        {
            let login = JSON.parse(localStorage.getItem("logins"))
            if(login[0].email == "admin@gmail.com" && login[0].password == "Admin!1")
            {
                window.location.href = "admin.html"
            }
            else{
                window.location.href = "index.html"
            }
           
        }
        })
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