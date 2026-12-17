let test=document.querySelector("#test");



//real---------------------------------

let productname=window.location.hash.substring(1);;
productname=productname.replace(/%20/g, ' ');

let info = JSON.parse(localStorage.getItem("cards"))

let product;
for (let i = 0; i<info.length; i++)
{
    if (info[i].name==productname)
    {
        product=info[i];
        product.instock=(product.amount>0);
        break;
    }
}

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