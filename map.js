   
          const map = L.map('map', {
	center: [46.4825, 30.7233],
	zoom: 13,
});
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        const parcel = {
            weight:30,
            height:50,
            length:50,
            width:50,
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
        async function search() {
            try{

            
            const response = await fetch('https://api.novaposhta.ua/v2.0/json/', {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      apiKey: "",
      modelName: "AddressGeneral",
      calledMethod: "getWarehouses",
      methodProperties: {
        SettlementRef: 'e71c2a15-4b33-11e4-ab6d-005056801329',
        WarehouseStatus: "Working",
      }
    })
});


const obj = await response.json();
preloader.style.visibility="hidden";
const data = obj.data
console.log(data)  
data.forEach(element => {
  if((parcel.weight<=element.PlaceMaxWeightAllowed || parcel.weight<=element.TotalMaxWeightAllowed || (element.PlaceMaxWeightAllowed == 0 && element.TotalMaxWeightAllowed == 0)) && parcel.height<=element.ReceivingLimitationsOnDimensions.Height && parcel.width<=element.ReceivingLimitationsOnDimensions.Width && parcel.length<=element.ReceivingLimitationsOnDimensions.Length){
    console.log("3")
    let htmltext = `
    <p>${element.Description}</p>
    <button id = 'but' onclick = "forbut(this)">test</button>
    `
    switch(element.CategoryOfWarehouse){
    case "Branch":{
    let marker = L.marker([element.Latitude, element.Longitude], {
            icon: viddilenna
        }).addTo(map);
        marker.bindPopup(()=>{
            return htmltext
        })
        
        break;}
    case "Postomat":{
        let marker = L.marker([element.Latitude, element.Longitude], {
            icon: postomat
        }).addTo(map);
        marker.bindPopup(()=>{
            return htmltext
        })
        break;}
    case "DropOff":{
        let marker = L.marker([element.Latitude, element.Longitude], {
            icon: pynkt
        }).addTo(map);
        marker.bindPopup(()=>{
            return htmltext
        })
        break;}
  }
    }
    
    
    
            });
}
catch(error){
    console.log(error)
}
}
function forbut(el){
console.log(el.parentElement.firstElementChild.textContent)
}
search()
