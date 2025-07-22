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
var messageIn9;
var messageIn10;
var messageIn11;
var messageIn12;
var messageIn13;
var messageIn14;
var messageIn15;
var messageIn16;
var messageIn17;
var messageIn19;
var messageIn20;
var messageIn37;
var messageIn38;
var messageIn5;
var messageIn21;


    client.onConnectionLost = function (responseObject) {
        console.log("CONNECTION LOST - " + responseObject.errorMessage);
    };

    client.onMessageArrived = function (message) {
        // document.querySelector('#jokes').innerText = message.payloadString;
        //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
        if(message.destinationName=="statusOutTopic39"){
           console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
           //document.querySelector('#jokes').innerText = message.payloadString;
            messageButton39 = message.payloadString;
        }

        if(message.destinationName=="statusOutTopic33"){
           console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
           messageButton33 = message.payloadString;
        }

        if(message.destinationName=="statusOutTopic34"){
           console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
           messageButton34 = message.payloadString;
        }

        if(message.destinationName=="statusOutTopic35"){
           console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
           messageButton35 = message.payloadString;
        }

        if(message.destinationName=="outTopic39"){
          // console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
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
            if (message.payloadString =="1"){
                messageIn7 = 1;
                animationOff39();
                //document.getElementById("aviso-39").innerText = "Ligar O Disjuntor Motor";
            }else{
                messageIn7 = 0;
                functionRetornoFunc39();
            }
        }
        // Sensor Janela
        if(message.destinationName=="outTopic9"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn9 = 1;
                statusSensorIn9();
            }else{
                messageIn9 = 0;
                statusSensorIn9();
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
        // Sensor porta da Sala
        if(message.destinationName=="outTopic13"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn13 = 1;
                statusSensorIn13();
            }else{
                messageIn13 = 0;
                statusSensorIn13();
            }
        }
        // Sensor sinalização da fase L1
        if(message.destinationName=="outTopic14"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn14 = 1;
                statusSensorIn14();
            }else{
                messageIn14 = 0;
                statusSensorIn14();
            }
        }
        // Sensor sinalização da fase L2
        if(message.destinationName=="outTopic15"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn15 = 1;
                statusSensorIn15();
            }else{
                messageIn15 = 0;
                statusSensorIn15();
            }
        }
        // Sensor sinalização da fase L3
        if(message.destinationName=="outTopic16"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn16 = 1;
                statusSensorIn16();
            }else{
                messageIn16 = 0;
                statusSensorIn16();
            }
        }
        // Sensor porta do quadro eletrico
        if(message.destinationName=="outTopic17"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn17 = 1;
                statusSensorIn17();
            }else{
                messageIn17 = 0;
                statusSensorIn17();
            }
        }
        // Sensor de estado da tensão de comando 24V
        if(message.destinationName=="outTopic19"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn19 = 1;
                statusSensorIn19();
            }else{
                messageIn19 = 0;
                statusSensorIn19();
            }
        }
        // Sensor de estado da alimentação da UPS e Comando 230V
        if(message.destinationName=="outTopic20"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn20 = 1;
                statusSensorIn20();
            }else{
                messageIn20 = 0;
                statusSensorIn20();
            }
        }
        // Sensor Central de detenção de incêndio e botoneira (VED Piso -1)
        if(message.destinationName=="outTopic37") {
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString == "1") {
                messageIn37 = 1;
                statusSensorIn37();
            } else {
                messageIn37 = 0;
                statusSensorIn37();
            }
        }

        // Sensor Temperatura Fração
        if(message.destinationName=="outTopicTemp5"){
            console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            document.getElementById("output-temp-5").innerText=message.payloadString;
            document.getElementById("output-temp-5-unid").innerText="ºC";
        }

        // Sensor Humidade Fração
        if(message.destinationName=="outTopicHum5"){
            console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            document.getElementById("output-hum-5").innerText=message.payloadString;
            document.getElementById("output-hum-5-unid").innerText="ºF";
        }

        // Sensor Estado do sensor de Temperatura  Fração
        if(message.destinationName=="outTopicStatus5"){
            console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString == "1") {
                messageIn5 = 0;
                statusSensorTemp5();
            } else {
                messageIn5 = 1;
                statusSensorTemp5();
            }
        }

        // Sensor Temperatura quadro eletrico
        if(message.destinationName=="outTopicTemp21"){
           // console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            document.getElementById("output-temp-21").innerText=message.payloadString;
            document.getElementById("output-temp-21-unid").innerText="ºC";
        }

        // Sensor Humidade quadro eletrico
        if(message.destinationName=="outTopicHum21"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            document.getElementById("output-hum-21").innerText=message.payloadString;
            document.getElementById("output-hum-21-unid").innerText="ºF";
        }

        // Sensor Estado do sensor de Temperatura  quadro eletrico
        if(message.destinationName=="outTopicStatus21"){
            console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString == "1") {
                messageIn21 = 0;
                statusSensorTemp21();
            } else {
                messageIn21 = 1;
                statusSensorTemp21();
            }
        }

         // Sensor para opção manual
        /*if(message.destinationName=="outTopic38"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);

            if (message.payloadString =="1"){
                messageIn38 = 1;
                statusSensorIn38();
            }else{
                messageIn38 = 0;
                statusSensorIn38();
            }
        }*/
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
            client.subscribe('outTopic9', {qos: 2});
            client.subscribe('outTopic10', {qos: 2});
            client.subscribe('outTopic11', {qos: 2});
            client.subscribe('outTopic12', {qos: 2});
            client.subscribe('outTopic13', {qos: 2});
            client.subscribe('outTopic14', {qos: 2});
            client.subscribe('outTopic15', {qos: 2});
            client.subscribe('outTopic16', {qos: 2});
            client.subscribe('outTopic17', {qos: 2});
            client.subscribe('outTopic19', {qos: 2});
            client.subscribe('outTopic20', {qos: 2});
            client.subscribe('outTopic37', {qos: 2});

            client.subscribe('outTopicTemp5', {qos: 0});
            client.subscribe('outTopicHum5', {qos: 0});
            client.subscribe('outTopicStatus5', {qos: 0});

            client.subscribe('outTopicTemp21', {qos: 0});
            client.subscribe('outTopicHum21', {qos: 0});
            client.subscribe('outTopicStatus21', {qos: 0});

            //client.subscribe('outTopic38', {qos: 2});
            client.subscribe('statusOutTopic39', {qos: 1});
            client.subscribe('statusOutTopic33', {qos: 1});
            client.subscribe('statusOutTopic34', {qos: 1});
            client.subscribe('statusOutTopic35', {qos: 1});


           /* message = new Paho.MQTT.Message("0");
            message.destinationName = "inTopic";
            client.send(message);*/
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




    var clicked39 = messageButton39;
    var valueBtn39 = messageButton39;
    var alertButton39 = 0;
    var alertSensorIn6 = 0;
    var alertSensorIn7 = 0;
    var alertSensorIn6_7 = 0;
    var clicked33 = messageButton33;
    var valueBtn33 = messageButton33;
    var alertButton33 = 0;
    var alertSensorIn8 = 0;
    var clicked34 = messageButton34;
    var clicked35 = messageButton35;
    var valueBtn34 = messageButton34;
    var valueBtn35 = messageButton35;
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

        if(!clicked39 && !messageIn7){
            //clicked=true;
            clickedAvaria39=true
            animationOn39();
            valueBtn39="1";
            sendIn39(valueBtn39);
            ;
        }else{
            clickedAvaria39=false;
            animationOff39();
            valueBtn39="0";
            sendIn39(valueBtn39);
            if(alertButton39=="0" && messageIn7){
                M.toast({html: 'Disjuntor motor 1 desligado.', classes: 'rounded'});
            }
        }
    }

    function functionRetornoFunc39() {
        if(avaria39 && clickedAvaria39 ){
            if(!messageButton39){
                valueBtn39="1";
                sendIn39(valueBtn39);
            }
        }
    }

    function sendIn39 (data) {
        message = new Paho.MQTT.Message(data);
        message.destinationName = "inTopic39";
        console.log("SEND ON " + message.destinationName + " PAYLOAD " + data);
        client.send(message);
    };

    function animationOn39() {
        if (messageButton39 && !messageIn6){
            clicked39=true;
            avaria39=0;
            alertSensorIn6=0;
            alertSensorIn7=0;
            alertSensorIn6_7=0;
            document.getElementById("loading39").style.animation="rotationStart 2s infinite linear";
            document.getElementById("btnMan39").style.background="#FF0000";
            document.getElementById("light-circle-39").style.color="#66bb6a";
            document.getElementById("output-39").innerText="Ligado";
            document.getElementById("manName39").innerText = "On";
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
            clicked39=false;
            alertSensorIn6=0;
            alertSensorIn7=0;
            alertSensorIn6_7=0;
            document.getElementById("loading39").style.animation = "rotationStop";
            document.getElementById("btnMan39").style.background = "#26a69a";
            document.getElementById("light-circle-39").style.color = "#616161";
            document.getElementById("output-39").innerText = "Desligado";
            document.getElementById("manName39").innerText = "Off";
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
           document.getElementById("output-39").innerText = "DM1 Desligado";
           if(alertSensorIn7=="0"){
                M.toast({html: 'Disjuntor motor 1 desligado.', classes: 'rounded'});
           }
           alertSensorIn7=1;
       }else if(messageIn6 && messageIn7){
            alertSensorIn6=0;
            alertSensorIn7=0;
            document.getElementById("light-circle-39").style.color = "#FF0000";
            document.getElementById("output-39").innerText = "Avaria Presost. e DM1";
            if(alertSensorIn6_7=="0"){
                M.toast({html: 'Disjuntor motor 1 desligado e Avaria no Pressostato.', classes: 'rounded'});
            }
            alertSensorIn6_7=1;
        }
    };






//VE 1
    function functionMan33() {
        if(!clicked33 && !messageIn8){
            clickedAvaria33=true;
            animationOn33();
            valueBtn33="1";
            sendIn33(valueBtn33);
        }else{
            clickedAvaria33=false;
            animationOff33();
            valueBtn33="0";
            sendIn33(valueBtn33);
            if(alertButton33=="0" && messageIn8){
                M.toast({html: 'Disjuntor motor 2 desligado.', classes: 'rounded'});
            }
        }
    }

    function functionRetornoFunc33() {
        if(avaria33 && clickedAvaria33 ){
            if(!messageButton33){
                valueBtn33="1";
                sendIn33(valueBtn33);
            }
        }
    }


    function sendIn33 (data) {
        message = new Paho.MQTT.Message(data);
        message.destinationName = "inTopic33";
        console.log("SEND ON " + message.destinationName + " PAYLOAD " + data);
        client.send(message);
    };

    function animationOn33() {
        if(messageButton33){
            clicked33=true;
            avaria39=0;
            alertSensorIn8=0;
            document.getElementById("loading33").style.animation="rotationStart 2s infinite linear";
            document.getElementById("btnMan33").style.background="#FF0000";
            document.getElementById("light-circle-33").style.color="#66bb6a";
            document.getElementById("output-33").innerText="Ligado";
            document.getElementById("manName33").innerText = "On";
        }
    };

    function animationOff33() {
       if (!messageButton33 && !messageIn8) {
            clicked33=false;
            alertSensorIn8=0;
            document.getElementById("loading33").style.animation = "rotationStop";
            document.getElementById("btnMan33").style.background = "#26a69a";
            document.getElementById("light-circle-33").style.color = "#616161";
            document.getElementById("output-33").innerText = "Desligado";
            document.getElementById("manName33").innerText = "Off";
       } else if(messageIn8){
           if(messageButton33){
               valueBtn33="0";
               sendIn33(valueBtn33);
           }
           avaria33=1;
           document.getElementById("loading33").style.animation = "rotationStop";
           document.getElementById("light-circle-33").style.color = "#FF0000";
           document.getElementById("output-33").innerText = "DM2 Desligado";
           if(alertSensorIn8=="0"){
                M.toast({html: 'Disjuntor motor 2 desligado.', classes: 'rounded'});
           }
           alertSensorIn8=1;
        }
    };



    //VED Piso -1
    function functionMan34() {
       if(!clicked34 && sair34=="0" && !messageIn10){
            animationOn34();
            clickedAvaria34=true;
            clickedAvaria35=false;
            sair34=0;
            valueBtn34="1";
            valueBtn35="0";
            console.log("1ºVel");
            sendIn34(valueBtn34);
            sendIn35(valueBtn35);
        }else if (clicked34 && sair34=="0" && !messageIn10) {
            animationOn35();
            clickedAvaria34=false;
            clickedAvaria35=true;
            sair34=1;
            valueBtn34="0";
            valueBtn35="1";
            console.log("2ª Vel");
            sendIn34(valueBtn34);
            sendIn35(valueBtn35);
        }else if(sair34=="1") {
            animationOff34();
            clickedAvaria34=false;
            clickedAvaria35=false;
            sair34=0;
            valueBtn34="0";
            valueBtn35="0";
            console.log("OFF");
            sendIn34(valueBtn34);
            sendIn35(valueBtn35);
        }else
       if(alertButton34=="0" && messageIn10){
           M.toast({html: 'Disjuntor VED P.-1 desligado.', classes: 'rounded'});
       }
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

    function animationOn34() {
        if(messageButton34 && !messageButton35){
            clicked34=true;
            alertSensorIn10=0;
            document.getElementById("loading34").style.animation="rotationStart 2s infinite linear";
            document.getElementById("btnMan34").style.background="#26a69a";
            document.getElementById("light-circle-34").style.color="#66bb6a";
            document.getElementById("output-34").innerText="1ª Velocidade";
            document.getElementById("manName34").innerText = "1ªV.";
        }
    };

    function animationOn35() {
        if(messageButton35 && !messageButton34){
            clicked35=true;
            clicked34=false;
            alertSensorIn10=0;
            document.getElementById("loading34").style.animation="rotationStart 1s infinite linear";
            document.getElementById("btnMan34").style.background="#FF0000";
            document.getElementById("light-circle-34").style.color="#66bb6a";
            document.getElementById("output-34").innerText="2ª Velocidade";
            document.getElementById("manName34").innerText = "2ªV.";
        }
    };

    function animationOff34() {
        if (!messageButton34 && !messageButton35 && !messageIn10) {
            clicked34=false;
            alertSensorIn10=0;
            document.getElementById("loading34").style.animation = "rotationStop";
            document.getElementById("btnMan34").style.background = "#26a69a";
            document.getElementById("light-circle-34").style.color = "#616161";
            document.getElementById("output-34").innerText = "Desligado";
            document.getElementById("manName34").innerText = "Off";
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
           document.getElementById("output-34").innerText = "D3 Desligado";
           if(alertSensorIn10=="0"){
                M.toast({html: 'Disjuntor 3 desligado.', classes: 'rounded'});
           }
           alertSensorIn10=1;
        }
    };


// sensor Janela
var alertSensorIn9 = 0;
    function statusSensorIn9() {
        if(!messageIn9){
            alertSensorIn9 = 0;
            document.getElementById("light-circle-9").style.color="#616161";
            document.getElementById("output-9").innerText="Fechada";
        }else{
            document.getElementById("light-circle-9").style.color="#66bb6a";
            document.getElementById("output-9").innerText="Aberta";
            if(alertSensorIn9=="0"){
                M.toast({html: 'Janela aberta.', classes: 'rounded'});
            }
            alertSensorIn9=1;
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

//Sensor porta da sala
var alertSensorIn13 = 0;
    function statusSensorIn13() {
        if(!messageIn13){
            alertSensorIn13 = 0;
            document.getElementById("light-circle-13").style.color="#616161";
            document.getElementById("output-13").innerText="Fechada";
        }else{
            document.getElementById("light-circle-13").style.color="#66bb6a";
            document.getElementById("output-13").innerText="Aberta";
            if(alertSensorIn13=="0"){
                M.toast({html: 'Porta da sala aberta.', classes: 'rounded'});
            }
            alertSensorIn13=1;
        }
    };

// Sensor sinalização da fase L1
var alertSensorIn14 = 0;
    function statusSensorIn14() {
        if(messageIn14){
            alertSensorIn14 = 0;
            document.getElementById("light-circle-14").style.color="#66bb6a";
            document.getElementById("output-14").innerText="Ligado";
        }else{
            if(alertSensorIn14=="0"){
                M.toast({html: 'Falta de fase L1.', classes: 'rounded'});
            }
            alertSensorIn14=1;
            document.getElementById("light-circle-14").style.color="#616161";
            document.getElementById("output-14").innerText="Desligado";
        }
    };

// Sensor sinalização da fase L2
var alertSensorIn15 = 0;
    function statusSensorIn15() {
        if(messageIn15){
            alertSensorIn15 = 0;
            document.getElementById("light-circle-15").style.color="#66bb6a";
            document.getElementById("output-15").innerText="Ligado";
        }else{
            document.getElementById("light-circle-15").style.color="#616161";
            document.getElementById("output-15").innerText="Desligado";
            if(alertSensorIn15=="0"){
                M.toast({html: 'Falta de fase L2.', classes: 'rounded'});
            }
            alertSensorIn15=1;
        }
    };

// Sensor sinalização da fase L3
var alertSensorIn16 = 0;
    function statusSensorIn16() {
        if(messageIn16){
            alertSensorIn16 = 0;
            document.getElementById("light-circle-16").style.color="#66bb6a";
            document.getElementById("output-16").innerText="Ligado";
        }else{
            document.getElementById("light-circle-16").style.color="#616161";
            document.getElementById("output-16").innerText="Desligado";
            if(alertSensorIn16=="0"){
                M.toast({html: 'Falta de fase L3.', classes: 'rounded'});
            }
            alertSensorIn16=1;
        }
    };

// Sensor porta do quadro eletrico
var alertSensorIn17 = 0;
    function statusSensorIn17() {
        if(!messageIn17){
            alertSensorIn17 = 0;
            document.getElementById("light-circle-17").style.color="#616161";
            document.getElementById("output-17").innerText="Fechada";
            document.getElementById("light-circle-17-1").style.color="#616161";
            document.getElementById("output-17-1").innerText="Desligado";
        }else{
            document.getElementById("light-circle-17").style.color="#66bb6a";
            document.getElementById("output-17").innerText="Aberta";
            document.getElementById("light-circle-17-1").style.color="#66bb6a";
            document.getElementById("output-17-1").innerText="Ligado";
            if(alertSensorIn17=="0"){
                M.toast({html: 'Porta do quadro eletrico aberta.', classes: 'rounded'});
            }
            alertSensorIn17=1;
        }
    };

// Sensor de estado da tensão de comando 24V
var alertSensorIn19 = 0;
    function statusSensorIn19() {
        if(messageIn19){
            alertSensorIn19 = 0;
            document.getElementById("light-circle-19").style.color="#66bb6a";
            document.getElementById("output-19").innerText="Ligado";
        }else{
            document.getElementById("light-circle-19").style.color="#616161";
            document.getElementById("output-19").innerText="Desligado";
            if(alertSensorIn19=="0"){
                M.toast({html: 'Tensão de comando desligado.', classes: 'rounded'});
            }
            alertSensorIn19=1;
        }
    };

// Sensor de estado da alimentação da UPS e Comando 230V
var alertSensorIn20 = 0;
    function statusSensorIn20() {
        if(messageIn20){
            alertSensorIn20 = 0;
            document.getElementById("light-circle-20").style.color="#66bb6a";
            document.getElementById("output-20").innerText="Ligado";
        }else{
            document.getElementById("light-circle-20").style.color="#616161";
            document.getElementById("output-20").innerText="Desligado";
            if(alertSensorIn20=="0"){
                M.toast({html: 'Tensão de alim. da UPS e comando 230V desligado', classes: 'rounded'});
            }
            alertSensorIn20=1;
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


   var alertSensorIn21 = 0;
    function statusSensorTemp21(){
        if(messageIn21){
            alertSensorIn21 = 0;
            document.getElementById("light-circle-21").style.color="#66bb6a";
            document.getElementById("output-21").innerText="Ligado";

        }else{
            document.getElementById("light-circle-21").style.color="#616161";
            document.getElementById("output-21").innerText="Desligado";
            if(alertSensorIn21=="0"){
                M.toast({html: 'Sensor de temperatura do quadro eletrico desligado', classes: 'rounded'});
            }
            alertSensorIn21=1;
        }
    }


   var alertSensorIn5 = 0;
    function statusSensorTemp5(){
        if(messageIn5){
            alertSensorIn5 = 0;
            document.getElementById("light-circle-5").style.color="#66bb6a";
            document.getElementById("output-5").innerText="Ligado";

        }else{
            document.getElementById("light-circle-5").style.color="#616161";
            document.getElementById("output-5").innerText="Desligado";
            if(alertSensorIn5=="0"){
                M.toast({html: 'Sensor de temperatura  desligado', classes: 'rounded'});
            }
            alertSensorIn5=1;
        }
    }


// Sensor para opção manual
/*var alertSensorIn38 = 0;
    function statusSensorIn38() {
        if(!messageIn38){
            alertSensorIn38 = 0;
            document.getElementById("light-circle-38").style.color="#616161";
            document.getElementById("output-38").innerText="Fechada";
        }else{
            document.getElementById("light-circle-38").style.color="#66bb6a";
            document.getElementById("output-38").innerText="Ligado";
            if(alertSensorIn38=="0"){
                M.toast({html: 'Modo manual do quadro eletrico ligado.', classes: 'rounded'});
            }
            alertSensorIn38=1;
        }
    };*/