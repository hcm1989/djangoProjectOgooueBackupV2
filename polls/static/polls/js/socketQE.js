const socketDataQuadro = new WebSocket(`ws://${window.location.host}/ws/socket-server/`)

var clickedButton36;
var buttonValue36;
var nome = "buttonAut36";
var nomeDestino36 ="inTopic36";

// Button Automatic VENTILADOR DO QE
function functionAut36() {
    if(!clickedButton36){
        clickedButton36 = true;
        buttonValue36 = 1;
        var finalVar = {
            'messageNome':nome,
            'messageStatus':buttonValue36,
            'messageDestino':nomeDestino36,
        }
        socketDataQuadro.send(JSON.stringify(finalVar));
    }else{
        clickedButton36 = false;
        buttonValue36 = "0";
        var finalVar = {
            'messageNome':nome,
            'messageStatus':buttonValue36,
            'messageDestino':nomeDestino36,
        }
        socketDataQuadro.send(JSON.stringify(finalVar));
        sendIn36(buttonValue36);
        //console.log(finalVar);
    }
}

 socketDataQuadro.onmessage = function (event) {
     var dataBD = JSON.parse(event.data)
     //console.log(dataBD.message_statusButtonAut33)
     //console.log(dataBD.message_statusButtonMan33)
     if (dataBD.message_statusButtonAut36 == "1" && dataBD.message_statusButtonMan36 == "0") {
         clickedButton36 = true;
         clicked36 = false;
         document.getElementById("btnAut36").disabled = false;
         document.getElementById("btnMan36").disabled = true;
     } else if (dataBD.message_statusButtonAut36 == "0" && dataBD.message_statusButtonMan36 == "1") {
         clicked36 = true;
         clickedButton36 = false;
         document.getElementById("btnAut36").disabled = true;
         document.getElementById("btnMan36").disabled = false;
     } else {
         clicked36 = false;
         clickedButton36 = false;
         document.getElementById("btnAut36").disabled = false;
         document.getElementById("btnMan36").disabled = false;
     }


 }


