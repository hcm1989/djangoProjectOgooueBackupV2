const socketDataFracao = new WebSocket(`ws://${window.location.host}/ws/socket-server/`)

 socketDataFracao.onmessage = function (event) {
     var dataBDFracao = JSON.parse(event.data)
     if(dataBDFracao.message_statusButtonAut33 == "1" && dataBDFracao.message_statusButtonMan33 == "0"){
          document.getElementById("statusVE1").innerText = "Automatico";
     }
     else if(dataBDFracao.message_statusButtonAut33 == "0" && dataBDFracao.message_statusButtonMan33 == "1"){
         document.getElementById("statusVE1").innerText = "Manual";
     }
     else{
         document.getElementById("statusVE1").innerText = "Desligado";
         //console.log("=DD")
     }

 }
