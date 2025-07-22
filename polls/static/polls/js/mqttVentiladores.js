var wsbroker = location.hostname;  // mqtt websocket enabled broker
var wsport = 15675; // port for above
var client = new Paho.MQTT.Client(wsbroker, wsport, "/ws", "myclientid_" + parseInt(Math.random() * 100, 10));

var messageButton39;
var messageButton33;
var messageButton34;
var messageButton35;
var messageIn6;
var messageIn7;
var messageIn8;
var messageIn10;
var messageIn11;
var messageIn12;
var messageIn37;
var messageIn38;



    client.onConnectionLost = function (responseObject) {
        console.log("CONNECTION LOST - " + responseObject.errorMessage);
    };


        client.onConnectionLost = function (responseObject) {
        console.log("CONNECTION LOST - " + responseObject.errorMessage);
    };

    client.onMessageArrived = function (message) {

        if(message.destinationName=="outTopic39"){
          //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
           //document.querySelector('#jokes').innerText = message.payloadString;
            //messageButtonUTA = message.payloadString;
            if (message.payloadString =="1"){
                messageButton39 = 1;
                animationOn39();
            }else{
                messageButton39 = 0;
                animationOff39();
            }
        }

        if(message.destinationName=="outTopic33"){
            if (message.payloadString =="1"){
                messageButton33 = 1;
                animationOn33();
            }else{
                messageButton33 = 0;
                animationOff33();
            }
        }

        // Avaria no disjuntor 3 VE 1
        if(message.destinationName=="outTopic8"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString =="1"){
                messageIn8 = 1;
                animationOff33();
            }else{
                messageIn8 = 0;
                functionRetornoFunc33();
            }
        }

        if(message.destinationName=="outTopic34"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString =="1"){
                messageButton34 = 1;
                animationOn34();
            }else{
                messageButton34 = 0;
                animationOff34();
            }
        }

        if(message.destinationName=="outTopic35"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString =="1"){
                messageButton35 = 1;
                animationOn35();
            }else{
                messageButton35 = 0;
                //animationOff34();
            }
        }

       // Avaria no disjuntor 3 VED Piso -1
        if(message.destinationName=="outTopic10"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString =="1"){
                messageIn10 = 1;
                animationOff34();
            }else{
                messageIn10 = 0;
                functionRetornoFunc34();
                functionRetornoFunc35();
            }
        }

        // Avaria no pressostato  UTA 1
        if(message.destinationName=="outTopic6"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString =="1"){
                messageIn6 = 1;
                animationOff39();
            }else{
                messageIn6 = 0;
            }
        }

        // Avaria na  UTA 1
        if(message.destinationName=="outTopic7"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString =="1"){
                messageIn7 = 1;
                animationOff39();
                //document.getElementById("aviso-39").innerText = "Ligar O Disjuntor Motor";
            }else{
                messageIn7 = 0;
                functionRetornoFunc39();
            }
        }

        // Sensor 50PPM Piso -1
        if(message.destinationName=="outTopic11"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn11 = 1;
                statusSensorIn11();
            }else{
                messageIn11 = 0;
                statusSensorIn11();
            }
        }

        // Sensor 100PPM Piso -1
        if(message.destinationName=="outTopic12"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn12 = 1;
                statusSensorIn12();
            }else{
                messageIn12 = 0;
                statusSensorIn12();
            }
        }

        // Sensor Central de detenção de incêndio e botoneira (VED Piso -1)
        if(message.destinationName=="outTopic37") {
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString == "1") {
                messageIn37 = 1;
                animationOn35();
                statusSensorIn37();
            } else {
                messageIn37 = 0;
                animationOff34();
                statusSensorIn37();
            }
        }

         // Sensor para opção manual
        if(message.destinationName=="outTopic38"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn38 = 1;
                statusSensorIn38();
                /*document.getElementById("btnAut39").disabled = true;
                document.getElementById("btnMan39").disabled = true;
                document.getElementById("btnAut33").disabled = true;
                document.getElementById("btnMan33").disabled = true;
                document.getElementById("btnAut34").disabled = true;
                document.getElementById("btnMan34").disabled = true;*/
            }else{
                messageIn38 = 0;
                statusSensorIn38();
            }
        }
        //print_first(message.payloadString);
    };

    var options = {
        timeout: 3,
        keepAliveInterval: 30,
        onSuccess: function () {
            console.log("CONNECTION SUCCESS");
            //client.subscribe('outTopic', {qos: 1});
            client.subscribe('outTopic39', {qos: 2});
            client.subscribe('outTopic33', {qos: 2});
            client.subscribe('outTopic34', {qos: 2});
            client.subscribe('outTopic35', {qos: 2});

            client.subscribe('outTopic6', {qos: 2});
            client.subscribe('outTopic7', {qos: 2});
            client.subscribe('outTopic8', {qos: 2});
            client.subscribe('outTopic10', {qos: 2});
            client.subscribe('outTopic11', {qos: 2});
            client.subscribe('outTopic12', {qos: 2});
            client.subscribe('outTopic37', {qos: 2});
            client.subscribe('outTopic38', {qos: 2});

        },
        onFailure: function (message) {
            console.log("CONNECTION FAILURE - " + message.errorMessage);
        }
    };

    if (location.protocol == "https:") {
        options.useSSL = true;
    }

    console.log("CONNECT TO " + wsbroker + ":" + wsport);
    client.connect(options);

var clicked39;
var nomeBtn39 = "buttonMan39";
var valueBtn39;
var nomeDestino39 = "inTopic39";
//var alertButton39 = 0;
var alertSensorIn6 = 0;
var alertSensorIn7 = 0;
var alertSensorIn6_7 = 0;
var clicked33;
var nomeBtnMan33 = "buttonMan33";
var valueBtn33;
var nomeDestino33 ="inTopic33";

//var alertButton33 = 0;
var alertSensorIn8 = 0;
/*var clicked34 = messageButton34;
var clicked35 = messageButton35;
var valueBtn34 = messageButton34;
var valueBtn35 = messageButton35;*/
var clicked34;
var clicked35;
var valueBtn34;
var valueBtn35;
var nomeBtnMan1Vel34 = "buttonMan1Vel34";
var nomeDestino34 ="inTopic34";
var nomeBtnMan2Vel35 = "buttonMan2Vel35";
var nomeDestino35 ="inTopic35";
var alertButton34 = 0;
var alertSensorIn10 = 0;
var sair34=0;
var avaria39=0;
var clickedAvaria39=false;
var avaria33=0;
var clickedAvaria33=false;
var avaria34=0;
var clickedAvaria34=false;
var avaria35=0;
var clickedAvaria35=false;

//UTA
function functionMan39() {
    if(!clicked39 && !messageIn37){
         //document.getElementById("btnAut39").disabled = true;
         clicked39=true;
         clickedAvaria39=true;
         valueBtn39="1";
         sendIn39(valueBtn39);
         var finalVar = {
             'messageNome':nomeBtn39,
             'messageStatus':valueBtn39,
             'messageDestino':nomeDestino39
         }
        socketData.send(JSON.stringify(finalVar));
    }else{
        //document.getElementById("btnAut39").disabled = false;
        clicked39=false;
        clickedAvaria39=false;
        valueBtn39="0";
        sendIn39(valueBtn39);
        var finalVar = {
            'messageNome':nomeBtn39,
            'messageStatus':valueBtn39,
            'messageDestino':nomeDestino39
        }
        socketData.send(JSON.stringify(finalVar));
    }
}


    function sendIn39 (data) {
        message = new Paho.MQTT.Message(data);
        message.destinationName = "inTopic39";
        console.log("SEND ON " + message.destinationName + " PAYLOAD " + data);
        client.send(message);
    }


    function functionRetornoFunc39() {
        if(avaria39 && clickedAvaria39 ){
            if(!messageButton39){
                valueBtn39="1";
                sendIn39(valueBtn39);
            }
        }
    }


    function animationOn39() {
        if (messageButton39 && !messageIn6){
            avaria39=0;
            alertSensorIn6=0;
            alertSensorIn7=0;
            alertSensorIn6_7=0;
            document.getElementById("loading39").style.animation="rotationStart 2s infinite linear";
            if(clicked39){
                document.getElementById("btnMan39").style.background="#26a69a";
                document.getElementById("manName39").innerText = "On";
                document.getElementById("manNameAut39").innerText = "Off";
            }
            if(clickedButton39) {
                document.getElementById("btnAut39").style.background = "#26a69a";
                document.getElementById("manNameAut39").innerText = "On";
                document.getElementById("manName39").innerText = "Off";
            }
            document.getElementById("light-circle-39").style.color="#66bb6a";
            document.getElementById("snowflake-39").style.color="#66bb6a";
            document.getElementById("output-39").innerText="Ligado";
        }else if(messageIn6 ){
            document.getElementById("light-circle-39").style.color = "rgba(230,255,0,0.98)";
            document.getElementById("output-39").innerText = "Avaria Pressostato ";
            if(alertSensorIn6=="0"){
                M.toast({html: 'Avaria no Pressostato.', classes: 'rounded'});
            }
            alertSensorIn6=1;
       }

    };


    function animationOff39() {
       if (!messageButton39 && !messageIn6 && !messageIn7) {
            //clicked39=false;
            alertSensorIn6=0;
            alertSensorIn7=0;
            alertSensorIn6_7=0;
            document.getElementById("loading39").style.animation = "rotationStop";
            document.getElementById("btnMan39").style.background = "#26a69a";
            document.getElementById("btnAut39").style.background = "#26a69a";
            //document.getElementById("btnAut39").disabled = false;
            document.getElementById("light-circle-39").style.color = "#616161";
            document.getElementById("snowflake-39").style.color="#616161";
            document.getElementById("output-39").innerText = "Desligado";
            document.getElementById("manName39").innerText = "Off";

            if(clickedButton39) {
               // document.getElementById("btnAut39").style.background = "#FF0000";
                document.getElementById("manNameAut39").innerText = "On";
               // document.getElementById("manName39").innerText = "Off";
            }else {
                document.getElementById("manNameAut39").innerText = "Off";
            }
       }else if(messageIn6 && !messageIn7 && !messageButton39){
           //alertSensorIn6=0;
            alertSensorIn7=0;
            alertSensorIn6_7=0;
            document.getElementById("light-circle-39").style.color = "rgba(230,255,0,0.98)";
            document.getElementById("output-39").innerText = "Avaria Pressostato ";
            if(alertSensorIn6=="0"){
                M.toast({html: 'Avaria no Pressostato.', classes: 'rounded'});
            }
            alertSensorIn6=1;
       }else if(messageIn7 && !messageIn6){
           alertSensorIn6=0;
           alertSensorIn6_7=0;
           if(messageButton39){
               valueBtn39="0";
               sendIn39(valueBtn39);
           }
           avaria39=1;
           document.getElementById("loading39").style.animation = "rotationStop";
           document.getElementById("light-circle-39").style.color = "#FF0000";
           document.getElementById("output-39").innerText = "DM1 Disparo Prot.";
           document.getElementById("snowflake-39").style.color="#616161";
           if(!clicked39 ){
                document.getElementById("btnMan39").style.background="#26a69a";
                document.getElementById("manName39").innerText = "Off";
                //document.getElementById("btnAut39").disabled = false;
                //document.getElementById("manNameAut39").innerText = "Off";
            }else {
                document.getElementById("btnMan39").style.background="#FF0000";
                document.getElementById("manName39").innerText = "On";
                //document.getElementById("btnAut39").disabled = true;
                //document.getElementById("btnMan39").disabled = false;
                //document.getElementById("manNameAut39").innerText = "Off";
           }
           if(!clickedButton39) {
                document.getElementById("btnAut39").style.background = "#26a69a";
                document.getElementById("manNameAut39").innerText = "Off";
                //document.getElementById("manName39").innerText = "Off";
            }else{
                document.getElementById("btnAut39").style.background = "#FF0000";
                document.getElementById("manNameAut39").innerText = "On";
           }
           if(alertSensorIn7=="0"){
                M.toast({html: 'Disjuntor motor 1 Disparo Proteção', classes: 'rounded'});
           }
           alertSensorIn7=1;
       }else if(messageIn6 && messageIn7){
            alertSensorIn6=0;
            alertSensorIn7=0;
            document.getElementById("light-circle-39").style.color = "#FF0000";
            document.getElementById("output-39").innerText = "Avaria Presost. e DM1 Disparo Prot.";
            if(alertSensorIn6_7=="0"){
                M.toast({html: 'Disjuntor motor 1 Disparo Proteção e Avaria no Pressostato.', classes: 'rounded'});
            }
            alertSensorIn6_7=1;
        }
    };




//VE 1
function functionMan33() {
    if(!clicked33 && !messageIn37){
         //document.getElementById("btnAut33").disabled = true;
         clicked33=true;
         clickedAvaria33=true;
         valueBtn33="1";
         sendIn33(valueBtn33);
         var finalVar33 = {
             'messageNome':nomeBtnMan33,
             'messageStatus':valueBtn33,
             'messageDestino':nomeDestino33,
         }
        socketData.send(JSON.stringify(finalVar33));
    }else{
        //document.getElementById("btnAut33").disabled = false;
        clicked33=false;
        clickedAvaria33=false
        valueBtn33="0";
        sendIn33(valueBtn33);
        var finalVar33 = {
            'messageNome':nomeBtnMan33,
            'messageStatus':valueBtn33,
            'messageDestino':nomeDestino33,
        }
        socketData.send(JSON.stringify(finalVar33));
    }
}


    function sendIn33 (data) {
        message = new Paho.MQTT.Message(data);
        message.destinationName = "inTopic33";
        console.log("SEND ON " + message.destinationName + " PAYLOAD " + data);
        client.send(message);
    };


    function functionRetornoFunc33() {
        if(avaria33 && clickedAvaria33 ){
            if(!messageButton33){
                valueBtn33="1";
                sendIn33(valueBtn33);
            }
        }
    }


    function animationOn33() {
        if(messageButton33){
            //clicked33=true;
            avaria33=0;
            alertSensorIn8=0;
            document.getElementById("loading33").style.animation="rotationStart 2s infinite linear";
            if(clicked33){
                document.getElementById("btnMan33").style.background="#26a69a";
                document.getElementById("manName33").innerText = "On";
                document.getElementById("manNameAut33").innerText = "Off";
            }
            if(clickedButton33) {
                document.getElementById("btnAut33").style.background = "#26a69a";
                document.getElementById("manNameAut33").innerText = "On";
                document.getElementById("manName33").innerText = "Off";
            }
            document.getElementById("light-circle-33").style.color="#66bb6a";
            document.getElementById("snowflake-33").style.color="#66bb6a";
            document.getElementById("output-33").innerText="Ligado";
        }
    };


    function animationOff33() {
       if (!messageButton33 && !messageIn8) {
            //clicked33=false;
            alertSensorIn8=0;
            document.getElementById("loading33").style.animation = "rotationStop";
            document.getElementById("btnMan33").style.background = "#26a69a";
            document.getElementById("btnAut33").style.background = "#26a69a";
            document.getElementById("light-circle-33").style.color = "#616161";
            document.getElementById("snowflake-33").style.color="#616161";
            document.getElementById("output-33").innerText = "Desligado";
            document.getElementById("manName33").innerText = "Off";
            if(clickedButton33) {
                document.getElementById("manNameAut33").innerText = "On";
            }else {
                document.getElementById("manNameAut33").innerText = "Off";
            }
       } else if(messageIn8){
           if(messageButton33){
               valueBtn33="0";
               sendIn33(valueBtn33);
           }
           avaria33=1;
           document.getElementById("loading33").style.animation = "rotationStop";
           document.getElementById("light-circle-33").style.color = "#FF0000";
           document.getElementById("output-33").innerText = "DM2 Disparo Prot.";
           document.getElementById("snowflake-33").style.color="#616161";
           if(!clicked33){
                document.getElementById("btnMan33").style.background="#26a69a";
                document.getElementById("manName33").innerText = "Off";
            }else {
                document.getElementById("btnMan33").style.background="#FF0000";
                document.getElementById("manName33").innerText = "On";
           }
           if(!clickedButton33) {
                document.getElementById("btnAut33").style.background = "#26a69a";
                document.getElementById("manNameAut33").innerText = "Off";
            }else{
                document.getElementById("btnAut33").style.background = "#FF0000";
                document.getElementById("manNameAut33").innerText = "On";
           }
           if(alertSensorIn8=="0"){
                M.toast({html: 'Disjuntor motor 2 Disparo Proteção', classes: 'rounded'});
           }
           alertSensorIn8=1;
        }
    };



//VED Piso -1
function functionMan34() {
    if(!clicked34 && sair34=="0"){
         //document.getElementById("btnAut34").disabled = true;
         clickedAvaria34=true;
         clickedAvaria35=false;
         sair34=0;
         valueBtn34="1";
         valueBtn35="0";
         console.log("1ºVel");
         sendIn34(valueBtn34);
         sendIn35(valueBtn35);
         var finalVar34 = {
             'messageNome':nomeBtnMan1Vel34,
             'messageStatus':valueBtn34,
             'messageDestino':nomeDestino34,
         }
         socketData.send(JSON.stringify(finalVar34));
         var finalVar35 = {
             'messageNome':nomeBtnMan2Vel35,
             'messageStatus':valueBtn35,
             'messageDestino':nomeDestino35,
         }
        socketData.send(JSON.stringify(finalVar35));
    }else if (clicked34 && sair34=="0") {
        //document.getElementById("btnAut34").disabled = true;
        clickedAvaria34=false;
        clickedAvaria35=true;
        sair34=1;
        valueBtn34="0";
        valueBtn35="1";
        console.log("2ª Vel");
        sendIn34(valueBtn34);
        sendIn35(valueBtn35);
         var finalVar34 = {
             'messageNome':nomeBtnMan1Vel34,
             'messageStatus':valueBtn34,
             'messageDestino':nomeDestino34,
         }
         socketData.send(JSON.stringify(finalVar34));
         var finalVar35 = {
             'messageNome':nomeBtnMan2Vel35,
             'messageStatus':valueBtn35,
             'messageDestino':nomeDestino35,
         }
        socketData.send(JSON.stringify(finalVar35));
    }else if(sair34=="1"){
        //document.getElementById("btnAut34").disabled = false;
        clickedAvaria34=false;
        clickedAvaria35=false;
        sair34=0;
        valueBtn34="0";
        valueBtn35="0";
        console.log("OFF");
        sendIn34(valueBtn34);
        sendIn35(valueBtn35);
         var finalVar34 = {
             'messageNome':nomeBtnMan1Vel34,
             'messageStatus':valueBtn34,
             'messageDestino':nomeDestino34,
         }
         socketData.send(JSON.stringify(finalVar34));
         var finalVar35 = {
             'messageNome':nomeBtnMan2Vel35,
             'messageStatus':valueBtn35,
             'messageDestino':nomeDestino35,
         }
        socketData.send(JSON.stringify(finalVar35));
    }
}




    function sendIn34 (data) {
        message = new Paho.MQTT.Message(data);
        message.destinationName = "inTopic34";
        console.log("SEND ON " + message.destinationName + " PAYLOAD " + data);
        client.send(message);
    };

    function sendIn35 (data) {
        message = new Paho.MQTT.Message(data);
        message.destinationName = "inTopic35";
        console.log("SEND ON " + message.destinationName + " PAYLOAD " + data);
        client.send(message);
    };

    function functionRetornoFunc34() {
        if(avaria34 && clickedAvaria34){
            if(!messageButton34){
                valueBtn34="1";
                sendIn34(valueBtn34);
                console.log("AQUI");
            }
        }
    };

   function functionRetornoFunc35() {
        if(avaria35 && clickedAvaria35){
            if(!messageButton35){
                valueBtn35="1";
                sendIn35(valueBtn35);
                console.log("AQUI");
            }
        }
    };

    function animationOn34() {
        if(messageButton34 && !messageButton35){
            clicked34=true;
            alertSensorIn10=0;
            document.getElementById("loading34").style.animation="rotationStart 2s infinite linear";
            if(clicked34){
                document.getElementById("btnMan34").style.background="#26a69a";
                document.getElementById("manName34").innerText = "1ªV.";
                document.getElementById("manNameAut34").innerText = "Off";
            }
            if(clickedButton34) {
                document.getElementById("btnAut34").style.background = "#26a69a";
                document.getElementById("manNameAut34").innerText = "On";
                document.getElementById("manName34").innerText = "Off";
            }
            document.getElementById("btnMan34").style.background="#26a69a";
            document.getElementById("light-circle-34").style.color="#66bb6a";
            document.getElementById("snowflake-34").style.color="#66bb6a";
            document.getElementById("output-34").innerText="1ª Velocidade";

        }
    };

    function animationOn35() {
        if(messageButton35 && !messageButton34){
            clicked35=true;
            clicked34=false;
            alertSensorIn10=0;
            document.getElementById("loading34").style.animation="rotationStart 1s infinite linear";
            if(clicked35 && !clicked34){
                document.getElementById("btnMan34").style.background="#26a69a";
                document.getElementById("manName34").innerText = "2ªV.";
                document.getElementById("manNameAut34").innerText = "Off";
                document.getElementById("snowflake-34").style.color="#66bb6a";
            }
            if(clickedButton34) {
                document.getElementById("btnAut34").style.background = "#26a69a";
                document.getElementById("manNameAut34").innerText = "On";
                document.getElementById("manName34").innerText = "Off";
                document.getElementById("snowflake-34").style.color="#66bb6a";
            }
            if(messageIn37){
                document.getElementById("snowflake-34").style.color="#f10505";
            }
            document.getElementById("light-circle-34").style.color="#66bb6a";
            document.getElementById("output-34").innerText="2ª Velocidade";
        }
        if(messageIn37){
            document.getElementById("snowflake-34").style.color="#f10505";
            document.getElementById("loading34").style.animation="rotationStart 1s infinite linear";
            document.getElementById("light-circle-34").style.color="#66bb6a";
            document.getElementById("output-34").innerText="2ª Velocidade";
        }
    };

    function animationOff34() {
        if (!messageButton34 && !messageButton35 && !messageIn10 && !messageIn37) {
            clicked34=false;
            alertSensorIn10=0;
            document.getElementById("loading34").style.animation = "rotationStop";
            document.getElementById("btnMan34").style.background = "#26a69a";
            document.getElementById("btnAut34").style.background = "#26a69a";
            document.getElementById("light-circle-34").style.color = "#616161";
            document.getElementById("snowflake-34").style.color="#616161";
            document.getElementById("output-34").innerText = "Desligado";
            document.getElementById("manName34").innerText = "Off";
            if(clickedButton34) {
                document.getElementById("manNameAut34").innerText = "On";
            }else {
                document.getElementById("manNameAut34").innerText = "Off";
            }
       } else if(messageIn10){
           if(messageButton34){
               valueBtn34="0";
               sendIn34(valueBtn34);
           }else if (messageButton35){
               valueBtn35="0";
               sendIn35(valueBtn35);
            }
           avaria34=1;
           avaria35=1;
           document.getElementById("loading34").style.animation = "rotationStop";
           document.getElementById("light-circle-34").style.color = "#FF0000";
           document.getElementById("output-34").innerText = "D3 Disparo Prot.";
           document.getElementById("snowflake-34").style.color="#616161";
           if(!clicked34 && sair34=="0"){
                document.getElementById("btnMan34").style.background="#26a69a";
                document.getElementById("manName34").innerText = "Off";
            }else if(clicked34 && sair34=="0") {
                document.getElementById("btnMan34").style.background="#FF0000";
                document.getElementById("manName34").innerText = "1ªV.";
           }else if(sair34=="1") {
               document.getElementById("btnMan34").style.background="#FF0000";
               document.getElementById("manName34").innerText = "2ªV.";
           }
           if(!clickedButton34) {
                document.getElementById("btnAut34").style.background = "#26a69a";
                document.getElementById("manNameAut34").innerText = "Off";
            }else{
                document.getElementById("btnAut34").style.background = "#FF0000";
                document.getElementById("manNameAut34").innerText = "On";
           }
           if(alertSensorIn10=="0"){
                M.toast({html: 'Disjuntor 3 Disparo Proteção', classes: 'rounded'});
           }
           alertSensorIn10=1;
        }
    };


    //Sensor 50PPM Piso -1
var alertSensorIn11 = 0;
    function statusSensorIn11() {
        if(!messageIn11){
            alertSensorIn11 = 0;
            document.getElementById("light-circle-11").style.color="#616161";
            document.getElementById("output-11").innerText="Desligado";
        }else{
            document.getElementById("light-circle-11").style.color="#66bb6a";
            document.getElementById("output-11").innerText="Ligado";
            if(alertSensorIn11=="0"){
                M.toast({html: '50PPM Piso -1 activo.', classes: 'rounded'});
            }
            alertSensorIn11=1;
        }
    };

//Sensor 100PPM Piso -1
var alertSensorIn12 = 0;
    function statusSensorIn12() {
        if(!messageIn12){
            alertSensorIn12 = 0;
            document.getElementById("light-circle-12").style.color="#616161";
            document.getElementById("output-12").innerText="Desligado";
        }else{
            document.getElementById("light-circle-12").style.color="#66bb6a";
            document.getElementById("output-12").innerText="Ligado";
            if(alertSensorIn12=="0"){
                M.toast({html: '100PPM Piso -1 activo.', classes: 'rounded'});
            }
            alertSensorIn12=1;
        }
    };

    // Sensor Central de detenção de incêndio e botoneira (VED Piso -1)
    var alertSensorIn37 = 0;
    function statusSensorIn37() {
        if(!messageIn37){
            alertSensorIn37 = 0;
            document.getElementById("light-circle-37").style.color="#616161";
            document.getElementById("output-37").innerText="Desligado";
        }else{
            document.getElementById("light-circle-37").style.color="#66bb6a";
            document.getElementById("output-37").innerText="Ligado";
            if(alertSensorIn37=="0"){
                M.toast({html: 'CDI/Bototeira ligado.', classes: 'rounded'});
            }
            alertSensorIn37=1;
        }
    };

// Sensor para opção manual
var alertSensorIn38 = 0;
    function statusSensorIn38() {
        if(!messageIn38){
            alertSensorIn38 = 0;
            /*document.getElementById("light-circle-38").style.color="#616161";
            document.getElementById("output-38").innerText="Fechada";*/
        }else{
           /* document.getElementById("light-circle-38").style.color="#66bb6a";
            document.getElementById("output-38").innerText="Ligado";*/
            if(alertSensorIn38=="0"){
                M.toast({html: 'Modo manual do quadro eletrico ligado.', classes: 'rounded'});
            }
            alertSensorIn38=1;
        }
    };





