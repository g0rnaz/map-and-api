let link = document.createElement("link");
link.rel = "stylesheet";
link.href = "/headerfooter.css";
document.head.appendChild(link);

let header = document.createElement("header");
header.innerHTML = `
    <div class="headerbutton"><a href="/index.html">Home</a></div>
    <input class="headerbutton" id="headersearch"></input>
    <button class="headerbutton" id="headersearchbutton">Search</button>
    <div class="headerbutton" id="registerbutton">Register</div>
    <div class="headerbutton" id="adminbutton">Admin</div>
`;

document.body.insertAdjacentElement("afterbegin", header);
let registerbut = document.querySelector("#registerbutton");
let adminbut = document.querySelector("#adminbutton");

if (JSON.parse(localStorage.getItem("logins")) == null) {
    registerbut.style.display = "block";
} else {
    let info = JSON.parse(localStorage.getItem("logins"));
    header.innerHTML = `
        <div class="headerbutton"><a href="/index.html">Home</a></div>
        <input class="headerbutton" id="headersearch"></input>
        <button class="headerbutton" id="headersearchbutton">Search</button>
        <div class="headerbutton" id="accountinfo">
            <span>${info[0].email}</span>
        </div>
        <div class="headerbutton" id="adminbutton">Admin</div>
    `;
}

addevents();

function addevents() {
    registerbut = document.querySelector("#registerbutton");
    adminbut = document.querySelector("#adminbutton");

    if (registerbut) {
        registerbut.addEventListener("click", function () {
            if (JSON.parse(localStorage.getItem("logins")) == null) {
                window.location.href = "form.html";
            }
        });
    }

    adminbut.addEventListener("click", function () {
        if (JSON.parse(localStorage.getItem("logins")) != null) {
            let info = JSON.parse(localStorage.getItem("logins"));
            if (info[0].email == "admin@gmail.com" && info[0].password == "Admin!1") {
                window.location.href = "admin.html";
            }
        }
    });
}

let headersearch = document.querySelector("#headersearch");
let headersearchbutton = document.querySelector("#headersearchbutton");

if (window.location.pathname == "/index.html") {
    headersearch.value = window.location.hash.substring(1);
    headersearch.value = headersearch.value.replace(/%20/g, ' ');
}

function searchheader() {
    if (window.location.pathname == "/index.html") {
        window.location.href = "/index.html#" + headersearch.value;
        window.location.reload();
    } else {
        window.location.href = "/index.html#" + headersearch.value;
    }
}

headersearchbutton.addEventListener("click", function () {
    searchheader();
});

document.addEventListener("keydown", function (e) {
    if (e.code == "Enter" && document.activeElement === headersearch) {
        searchheader();
    }
});
