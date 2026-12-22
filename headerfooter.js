let link = document.createElement("link");
link.rel = "stylesheet";
link.href = "/headerfooter.css";
document.head.appendChild(link);

let header=document.createElement("header");
header.innerHTML=`
    <div class="headerbutton"><a href="/index.html">Home</a></div>
    <input class="headerbutton" id="headersearch"></input>
    <button class="headerbutton" id="headersearchbutton">Search</button>
    <div class="headerbutton" id="registerbutton">Register</div>
    <div class="headerbutton" id="adminbutton">Admin</div>
`

document.body.insertAdjacentElement("afterbegin",header)

headersearch=document.querySelector("#headersearch");
headersearchbutton=document.querySelector("#headersearchbutton");

if (window.location.pathname=="/index.html")
{
    headersearch.value=window.location.hash.substring(1);
    headersearch.value=headersearch.value.replace(/%20/g, ' ');
}

function searchheader(){
    if (window.location.pathname=="/index.html")
    {
        window.location.href="/index.html#"+headersearch.value;
        window.location.reload();
    }
    else window.location.href="/index.html#"+headersearch.value;
}


headersearchbutton.addEventListener("click", function(e) {
    searchheader();
});

document.addEventListener("keydown", function (e) {
    if (e.code == "Enter" && document.activeElement === headersearch)
    {
        searchheader();
    }
});

