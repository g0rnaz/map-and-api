
    console.log(cartstorage.cardsincart)
    console.log(cartstorage.cardsincart.length)
    let maxweight=0;
    let totalweight=0
    let maxwidth=0
    let maxheight=0
    let maxlength=0
    let dimensions
    function calc(){
        for(let i=0;i<cartstorage.cardsincart.length;i++){
        totalweight += cartstorage.cardsincart[i].weight*cartstorage.cardsincart[i].amount
        if(maxweight<cartstorage.cardsincart[i].weight)
        {
            maxweight = cartstorage.cardsincart[i].weight
        }
        if(maxwidth<cartstorage.cardsincart[i].width)
        {
            maxwidth = cartstorage.cardsincart[i].width
        }
        if(maxheight<cartstorage.cardsincart[i].height)
        {
            maxheight = cartstorage.cardsincart[i].height
        }
        if(maxlength<cartstorage.cardsincart[i]["length"])
        {
            maxlength = cartstorage.cardsincart[i]["length"]
        }
        console.log(maxheight)
    }
    console.log(maxheight)
    dimensions = [maxheight, maxlength, maxwidth].sort((a,b)=>a-b)
    console.log(dimensions)
    }
    
    
         const map = L.map('map', {
	center: [46.4825, 30.7233],
	zoom: 13,
});
        const group = L.layerGroup().addTo(map);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        const parcel = {
            weight:30,
            height:10,
            length:10,
            width:10,
        }
        const postomat = L.icon({
            iconUrl: "img/Postomat.png",
            iconSize: [60, 60],
            iconAnchor: [30, 57],
            popupAnchor: [0, -40],
        })
        const pynkt = L.icon({
            iconUrl: "img/pyntk.png",
            iconSize: [60, 60],
            iconAnchor: [30, 57],
            popupAnchor: [0, -40],
        })
        const viddilenna = L.icon({
            iconUrl: "img/viddilenna.png",
            iconSize: [60, 60],
            iconAnchor: [30, 57],
            popupAnchor: [0, -40],
        })
        const store = L.icon({
            iconUrl: "img/store.png",
            iconSize: [60, 60],
            iconAnchor: [30, 57],
            popupAnchor: [0, -40],
        })
        const any = L.icon({
            iconUrl: "img/any.png",
            iconSize: [60, 60],
            iconAnchor: [30, 57],
            popupAnchor: [0, -40],
        })
        async function search() {
            try{

                const response = await fetch('https://api.novaposhta.ua/v2.0/json/', {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      apiKey: "",
      modelName: "Address",
   calledMethod: "getAreas",
  methodProperties: {
  }
    })
});
let data
const obj1 = await response.json();
const areas = obj1.data
console.log(areas) 
searcharea(areas)
        let picked = document.querySelector("#areas")
        let response2
        picked.addEventListener("change", async function(){
             response2 = await fetch('https://api.novaposhta.ua/v2.0/json/', {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      apiKey: "",
      modelName: "Address",
   calledMethod: "getCities",
  methodProperties: {
    AreaRef: picked.value,
  }
    })  
});
let obj2 = await response2.json();
let cities = obj2.data
console.log(cities)
searchcities(cities)

        
        


        })
      let picked1 = document.querySelector("#cities")
        let response1   
picked1.addEventListener("change", async function(){
            calc()
            response1 = await fetch('https://api.novaposhta.ua/v2.0/json/', {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      apiKey: "",
      modelName: "Address",
      calledMethod: "getWarehouses",
      methodProperties: {
        CityRef: picked1.value,
        WarehouseStatus: "Working",
      }
    })
});
group.clearLayers();
console.log("1")
let obj = await response1.json();
data = obj.data
console.log(data)


data.forEach(element => {
    let novadimensions = [element.ReceivingLimitationsOnDimensions.Height, element.ReceivingLimitationsOnDimensions.Length, element.ReceivingLimitationsOnDimensions.Width].sort((a,b)=>a-b)
  if((maxweight<=element.PlaceMaxWeightAllowed || element.PlaceMaxWeightAllowed == 0)&&(totalweight<=element.TotalMaxWeightAllowed || element.TotalMaxWeightAllowed == 0) && dimensions[0]<=novadimensions[0] && dimensions[1]<=novadimensions[1] && dimensions[2]<=novadimensions[2]){
    console.log("3")
    let htmltext = `
    <p>${element.Description}</p>
    <button type = "button" id = 'but' onclick = "forbut(this)">pick</button>
    `
    switch(element.CategoryOfWarehouse){
    case "Branch":{
    let marker = L.marker([element.Latitude, element.Longitude], {
            icon: viddilenna
        }).addTo(group);
        marker.bindPopup(()=>{
            return htmltext
        })
        
        break;}
    case "Postomat":{
        let marker = L.marker([element.Latitude, element.Longitude], {
            icon: postomat
        }).addTo(group);
        marker.bindPopup(()=>{
            return htmltext
        })
        break;}
    case "DropOff":{
        let marker = L.marker([element.Latitude, element.Longitude], {
            icon: pynkt
        }).addTo(group);
        marker.bindPopup(()=>{
            return htmltext
        })
        break;}
        case "Store":{
        let marker = L.marker([element.Latitude, element.Longitude], {
            icon: store
        }).addTo(group);
        marker.bindPopup(()=>{
            return htmltext
        })
        break;}
        default:{
            let marker = L.marker([element.Latitude, element.Longitude], {
            icon: any
        }).addTo(group);
        marker.bindPopup(()=>{
            return htmltext
        })
        break;
        }
  }
    }
    
    
    
            });
        })


             


  

}
catch(error){
    console.log(error)
}
}
function forbut(el){
console.log()
document.querySelector("#textpicked").value = "picked: " + el.parentElement.firstElementChild.textContent
document.querySelector("#picked").textContent = "picked: " + el.parentElement.firstElementChild.textContent
}
async function searcharea(areas){
areas.forEach(element => {
    
    let option = document.createElement("option")
    option.value = element.Ref
    option.textContent = element.Description
    let select = document.querySelector("#areas")
    select.addEventListener("change", function(){

    })
    select.append(option)
    
});
}
async function searchcities(cities){
    let select = document.querySelector("#cities")
    select.innerHTML = ""
cities.forEach(element => {
    
    
    let option = document.createElement("option")
    option.value = element.Ref
    option.textContent = element.Description
    
    select.addEventListener("change", function(){

    })
    select.append(option)
    
});
}
search()
window.maap = map;