const socketData = new WebSocket(`ws://${window.location.host}/ws/socket-server/`)
var clickedButton39;
var buttonValue39;
var nome = "buttonAut39";
var nomeDestino39 ="inTopic39";

var clickedButton33;
var buttonValue33;
var nomeBtnAut33 = "buttonAut33";
var nomeDestino33 ="inTopic33";

var clickedButton34;
var buttonValue34;
var nomeBtnAutVel34 = "buttonAutVel34";
var nomeDestino34 ="inTopic34";

var dataBDclicked39;
// Button Automatic UTA
function functionAut39() {
    if(!clickedButton39 && !messageIn37){
        clickedButton39 = true;
        buttonValue39 = 1;
        var finalVar = {
            'messageNome':nome,
            'messageStatus':buttonValue39,
            'messageDestino':nomeDestino39,
        }
        socketData.send(JSON.stringify(finalVar));
    }else{
        clickedButton39 = false;
        buttonValue39 = "0";
        //console.log(buttonValue39);
        var finalVar = {
            'messageNome':nome,
            'messageStatus':buttonValue39,
            'messageDestino':nomeDestino39,
        }
        socketData.send(JSON.stringify(finalVar));
        sendIn39(buttonValue39);
        //console.log(finalVar);
        }
}


//Automatico VE 1
function functionAut33() {
    if(!clickedButton33 && !messageIn37){
        //document.getElementById("btnMan33").disabled = true;
        clickedButton33 = true;
        buttonValue33 = 1;
        var finalVar33 = {
            'messageNome':nomeBtnAut33,
            'messageStatus':buttonValue33,
            'messageDestino':nomeDestino33,
        }
        socketData.send(JSON.stringify(finalVar33));
    }else{
        //document.getElementById("btnMan33").disabled = false;
        clickedButton33 = false;
        buttonValue33 = "0";
        //console.log(buttonValue39);
        var finalVar33 = {
            'messageNome':nomeBtnAut33,
            'messageStatus':buttonValue33,
            'messageDestino':nomeDestino33,
        }
        socketData.send(JSON.stringify(finalVar33));
        sendIn33(buttonValue33);
        }
}

//Automatico  VED P.-1
function functionAut34() {
    if(!clickedButton34){
        //document.getElementById("btnMan34").disabled = true;
        clickedButton34 = true;
        buttonValue34= "1";
         var finalVar34 = {
             'messageNome':nomeBtnAutVel34,
             'messageStatus':buttonValue34,
             'messageDestino':nomeDestino34,
         }
        socketData.send(JSON.stringify(finalVar34));
    }else{
        //document.getElementById("btnMan34").disabled = false;
        clickedButton34 = false;
        buttonValue34 = "0";
        //console.log(buttonValue39);

         var finalVar34 = {
             'messageNome':nomeBtnAutVel34,
             'messageStatus':buttonValue34,
             'messageDestino':nomeDestino34,
         }
        socketData.send(JSON.stringify(finalVar34));
         if (messageButton34 && !messageButton35)
            sendIn34(buttonValue34);
         else if(!messageButton34 && messageButton35)
             sendIn35("0");

        }
}


 socketData.onmessage = function (event){
var dataBD = JSON.parse(event.data)
     //console.log(dataBD.message_statusButtonAut33)
     //console.log(dataBD.message_statusButtonMan33)
     if(dataBD.message_statusButtonAut39 == "1" && dataBD.message_statusButtonMan39 == "0" && messageIn38 == "0"){
         clickedButton39 = true;
         clicked39 = false;
         document.getElementById("btnAut39").disabled = false;
         document.getElementById("btnMan39").disabled = true;
     }
     else if(dataBD.message_statusButtonAut39 == "0" && dataBD.message_statusButtonMan39 == "1" && messageIn38 == "0"){
         clicked39 = true;
         clickedButton39 = false;
         document.getElementById("btnAut39").disabled = true;
         document.getElementById("btnMan39").disabled = false;
     }else if (messageIn38 == "1" && ((dataBD.message_statusButtonAut39 == "0" && dataBD.message_statusButtonMan39 == "1") || (dataBD.message_statusButtonAut39 == "1" && dataBD.message_statusButtonMan39 == "0") || (dataBD.message_statusButtonAut39 == "0" && dataBD.message_statusButtonMan39 == "0"))) {
         document.getElementById("btnAut39").disabled = true;
         document.getElementById("btnMan39").disabled = true;
     }
     else{
         clicked39 = false;
         clickedButton39 = false;
         document.getElementById("btnAut39").disabled = false;
         document.getElementById("btnMan39").disabled = false;
     }


     if(dataBD.message_statusButtonAut33 == "1" && dataBD.message_statusButtonMan33 == "0"){
         clickedButton33 = true;
         clicked33 = false;
         document.getElementById("btnAut33").disabled = false;
         document.getElementById("btnMan33").disabled = true;
     }
     else if(dataBD.message_statusButtonAut33 == "0" && dataBD.message_statusButtonMan33 == "1"){
         clicked33 = true;
         clickedButton33 = false;
         document.getElementById("btnAut33").disabled = true;
         document.getElementById("btnMan33").disabled = false;
     }else if (messageIn38 == "1" && ((dataBD.message_statusButtonAut33 == "0" && dataBD.message_statusButtonMan33 == "1") || (dataBD.message_statusButtonAut33 == "1" && dataBD.message_statusButtonMan33 == "0") || (dataBD.message_statusButtonAut33 == "0" && dataBD.message_statusButtonMan33 == "0"))) {
         document.getElementById("btnAut33").disabled = true;
         document.getElementById("btnMan33").disabled = true;
     }
     else{
         clicked33 = false;
         clickedButton33 = false;
         document.getElementById("btnAut33").disabled = false;
         document.getElementById("btnMan33").disabled = false;
     }


     if(dataBD.message_statusButtonAut34 == "1" && dataBD.message_statusButton1VelMan34 == "0" && dataBD.message_statusButton2VelMan34 == "0"){
         clickedButton34 = true;
         clicked34 = false;
         document.getElementById("btnAut34").disabled = false;
         document.getElementById("btnMan34").disabled = true;
     }
     else if(dataBD.message_statusButtonAut34 == "0" && dataBD.message_statusButton1VelMan34 == "1" && dataBD.message_statusButton2VelMan34 == "0"){
         clicked34 = true;
         //clicked35=false;
         clickedButton34 = false;
         document.getElementById("btnAut34").disabled = true;
         document.getElementById("btnMan34").disabled = false;
     }
     else if(dataBD.message_statusButtonAut34 == "0" && dataBD.message_statusButton1VelMan34 == "0" && dataBD.message_statusButton2VelMan34 == "1"){
         clicked35=true;
         clicked34 = false;
         clickedButton34 = false;
         document.getElementById("btnAut34").disabled = true;
         document.getElementById("btnMan34").disabled = false;
     }else if (messageIn38 == "1") {
         document.getElementById("btnAut34").disabled = true;
         document.getElementById("btnMan34").disabled = true;
     }
     else{
         /*clicked35=true;
         clicked34=false;
         sair34=1;
         clickedButton34 = false;*/
         document.getElementById("btnAut34").disabled = false;
         document.getElementById("btnMan34").disabled = false;
     }


 }