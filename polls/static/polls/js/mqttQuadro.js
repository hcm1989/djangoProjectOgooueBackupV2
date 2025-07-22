var wsbroker = location.hostname;  // mqtt websocket enabled broker
var wsport = 15675; // port for above
var client = new Paho.MQTT.Client(wsbroker, wsport, "/ws", "myclientid_" + parseInt(Math.random() * 100, 10));

var messageIn21;
var lastMessageIn21;
var lastMessageHumIn21
var errorCount21;
var errorCountHum21;
var valueTemp21;
var valueHum21;
var messageIn14;
var messageIn15;
var messageIn16;
var messageIn17;
var messageIn19;
var messageIn20;
var messageButton36;


client.onConnectionLost = function (responseObject) {
    console.log("CONNECTION LOST - " + responseObject.errorMessage);
    document.getElementById("output-mqtt").innerText="Desligado";
    document.getElementById("light-circle-mqtt").style.color="#616161";
    //document.getElementById("thermostat-mqtt").style.color="#616161";
    document.getElementById("network-mqtt").style.color="#616161";
};

client.onMessageArrived = function (message) {
       // Sensor Temperatura quadro eletrico
        if(message.destinationName=="outTopicTemp21"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);


            if(message.payloadString == "nan" && errorCount21 < 4){
                //setGaugeValue(gaugeElement,(lastMessageIn21/100) );
                errorCount21 ++;
                setGaugeValue(gaugeElement,(lastMessageIn21/100) );
                document.getElementById("output-temp-21").innerText = lastMessageIn21;
                document.getElementById("output-temp-21-unid").innerText="ºC";
            }else {
                errorCount21=0;
                lastMessageIn21 = message.payloadString;
                setGaugeValue(gaugeElement,(message.payloadString/100) );
                document.getElementById("output-temp-21").innerText = message.payloadString;
                document.getElementById("output-temp-21-unid").innerText="ºC";
            }
            lastMessageIn21 = message.payloadString;
            valueTemp21 = message.payloadString;


        }

        // Sensor Humidade quadro eletrico
        if(message.destinationName=="outTopicHum21"){
           //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            //setGaugeValueHum21(gaugeElementHum21,(message.payloadString/100) );
           // document.getElementById("output-hum-21").innerText=message.payloadString;
           // document.getElementById("output-hum-21-unid").innerText="ºF";

            if(message.payloadString == "nan" && errorCountHum21 < 4){
                //console.log(errorCountHum21)
                errorCountHum21 ++;
                setGaugeValueHum21(gaugeElementHum21,(lastMessageHumIn21/100) );
                document.getElementById("output-hum-21").innerText = lastMessageHumIn21;
                document.getElementById("output-hum-21-unid").innerText="ºF";
            }else {
                errorCountHum21=0;
                lastMessageHumIn21 = message.payloadString;
                setGaugeValueHum21(gaugeElementHum21,(message.payloadString/100) );
                document.getElementById("output-hum-21").innerText = message.payloadString;
                document.getElementById("output-hum-21-unid").innerText="ºF";
            }
            lastMessageHumIn21 = message.payloadString;
            valueHum21 = message.payloadString;
        }

        // Sensor Estado do sensor de Temperatura  quadro eletrico
        if(message.destinationName=="outTopicStatus21"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString == "1" && valueTemp21 == "0.00" && valueHum21 == "0.00") {
                 console.log(errorCount21);
                 console.log(errorCountHum21);
                messageIn21 = 0;
                statusSensorTemp21();
            } else {
                messageIn21 = 1;
                statusSensorTemp21();
            }
        }

        // Sensor Temperatura quadro eletrico
        if(message.destinationName=="outTopicTempEsp32"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            setGaugeValueESP32(gaugeElementESP32,(message.payloadString/100) );
            document.getElementById("output-temp-esp32").innerText = message.payloadString;
            document.getElementById("output-temp-esp32-unid").innerText="ºC";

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
                statusESP = true;
                statusSensorIn19();
            }else{
                messageIn19 = 0;
                statusESP = false;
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

        //VENTILADOR DO QUADRO ELETRICO
        if(message.destinationName=="outTopic36"){
          //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString =="1"){
                messageButton36 = 1;
                animationOn36();
            }else{
                messageButton36 = 0;
                animationOff36();
            }
        }
}

var options = {
    timeout: 3,
    keepAliveInterval: 30,
    onSuccess: function () {
        console.log("CONNECTION SUCCESS");
            document.getElementById("output-mqtt").innerText="Ligado";
            document.getElementById("light-circle-mqtt").style.color="#66bb6a";
            //document.getElementById("thermostat-mqtt").style.color="#66bb6a";
            document.getElementById("network-mqtt").style.color="#66bb6a";

            client.subscribe('outTopicTemp21', {qos: 0});
            client.subscribe('outTopicHum21', {qos: 0});
            client.subscribe('outTopicStatus21', {qos: 0});
            client.subscribe('outTopicTempEsp32', {qos: 0});

            client.subscribe('outTopic14', {qos: 2});
            client.subscribe('outTopic15', {qos: 2});
            client.subscribe('outTopic16', {qos: 2});
            client.subscribe('outTopic17', {qos: 2});
            client.subscribe('outTopic19', {qos: 2});
            client.subscribe('outTopic20', {qos: 2});
            client.subscribe('outTopic36', {qos: 2});

            document.getElementById("output-esp").innerText="Desligado";
            document.getElementById("light-circle-esp").style.color="#616161";
            document.getElementById("thermostat-esp").style.color="#616161";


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




var alertSensorIn21 = 0;
function statusSensorTemp21(){
    if(messageIn21){
        alertSensorIn21 = 0;
        document.getElementById("light-circle-21").style.color="#66bb6a";
        document.getElementById("thermostat-21").style.color="#66bb6a";
        document.getElementById("water_drop-21").style.color="#66bb6a";
        document.getElementById("output-21").innerText="Ligado";

    }else{
        document.getElementById("light-circle-21").style.color="#616161";
        document.getElementById("thermostat-21").style.color="#616161";
        document.getElementById("water_drop-21").style.color="#616161";
        document.getElementById("output-21").innerText="Desligado";
        if(alertSensorIn21=="0"){
            M.toast({html: 'Sensor de temperatura do quadro eletrico desligado', classes: 'rounded'});
        }
        alertSensorIn21=1;
    }
}


// Sensor sinalização da fase L1
var alertSensorIn14 = 0;
    function statusSensorIn14() {
        if(messageIn14){
            alertSensorIn14 = 0;
            document.getElementById("light-circle-14").style.color="#66bb6a";
            document.getElementById("tungsten-14").style.color="#66bb6a";
            document.getElementById("output-14").innerText="Ligado";
        }else{
            if(alertSensorIn14=="0"){
                M.toast({html: 'Falta de fase L1.', classes: 'rounded'});
            }
            alertSensorIn14=1;
            document.getElementById("tungsten-14").style.color="#616161";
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
            document.getElementById("tungsten-15").style.color="#66bb6a";
            document.getElementById("output-15").innerText="Ligado";
        }else{
            document.getElementById("light-circle-15").style.color="#616161";
            document.getElementById("tungsten-15").style.color="#616161";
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
            document.getElementById("tungsten-16").style.color="#66bb6a";
            document.getElementById("output-16").innerText="Ligado";
        }else{
            document.getElementById("light-circle-16").style.color="#616161";
            document.getElementById("tungsten-16").style.color="#616161";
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
            document.getElementById("tungsten-17").style.color="#616161";
            document.getElementById("output-17").innerText="Fechada";
            document.getElementById("light-circle-17-1").style.color="#616161";
            document.getElementById("tungsten-17-1").style.color="#616161";
            document.getElementById("output-17-1").innerText="Desligado";
        }else{
            document.getElementById("light-circle-17").style.color="#66bb6a";
            document.getElementById("tungsten-17").style.color="#66bb6a";
            document.getElementById("output-17").innerText="Aberta";
            document.getElementById("light-circle-17-1").style.color="#66bb6a";
            document.getElementById("tungsten-17-1").style.color="#66bb6a";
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
            document.getElementById("bolt-19").style.color="#66bb6a";
            document.getElementById("output-19").innerText="Ligado";

             document.getElementById("output-esp").innerText="Ligado";
             document.getElementById("light-circle-esp").style.color="#66bb6a";
             document.getElementById("thermostat-esp").style.color="#66bb6a";
        }else{
            document.getElementById("light-circle-19").style.color="#616161";
            document.getElementById("bolt-19").style.color="#616161";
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
            document.getElementById("bolt-20").style.color="#66bb6a";
            document.getElementById("output-20").innerText="Ligado";
        }else{
            document.getElementById("light-circle-20").style.color="#616161";
            document.getElementById("bolt-20").style.color="#616161";
            document.getElementById("output-20").innerText="Desligado";
            if(alertSensorIn20=="0"){
                M.toast({html: 'Tensão de alim. da UPS e comando 230V desligado', classes: 'rounded'});
            }
            alertSensorIn20=1;
        }
    };

var nomeBtn36 = "buttonMan36";
var valueBtn36;
var clicked36;
var nomeDestino36 ="inTopic36";

//BUTTON MAN. VENTILADOR DO QE
function functionMan36() {
    if(!clicked36){
        console.log("ON")
         clicked36=true;
         valueBtn36="1";
         sendIn36(valueBtn36);
         var finalVar = {
             'messageNome':nomeBtn36,
             'messageStatus':valueBtn36,
             'messageDestino':nomeDestino36,
         }
        socketDataQuadro.send(JSON.stringify(finalVar));
    }else{
        console.log("OFF")
        clicked36=false;
        valueBtn36="0";
        sendIn36(valueBtn36);
        var finalVar = {
            'messageNome':nomeBtn36,
            'messageStatus':valueBtn36,
            'messageDestino':nomeDestino36,
        }
        socketDataQuadro.send(JSON.stringify(finalVar));
    }
}

    function sendIn36 (data) {
        message = new Paho.MQTT.Message(data);
        message.destinationName = "inTopic36";
        console.log("SEND ON " + message.destinationName + " PAYLOAD " + data);
        client.send(message);
    }

    function animationOn36() {
        if (messageButton36 ){
            console.log("Rotation ON");
            document.getElementById("loading36").style.animation="rotationStart 2s infinite linear";
            if(clicked36){
                document.getElementById("btnMan36").style.background="#26a69a";
                document.getElementById("manName36").innerText = "On";
                document.getElementById("manNameAut36").innerText = "Off";
            }
            if(clickedButton36) {
                document.getElementById("btnAut36").style.background = "#26a69a";
                document.getElementById("manNameAut36").innerText = "On";
                document.getElementById("manName36").innerText = "Off";
            }
            document.getElementById("light-circle-36").style.color="#66bb6a";
            //document.getElementById("snowflake-39").style.color="#66bb6a";
            document.getElementById("output-36").innerText="Ligado";
        }

    };

    function animationOff36() {
       if (!messageButton36) {
            document.getElementById("loading36").style.animation = "rotationStop";
            document.getElementById("btnMan36").style.background = "#26a69a";
            document.getElementById("btnAut36").style.background = "#26a69a";
            document.getElementById("light-circle-36").style.color = "#616161";
            document.getElementById("output-36").innerText = "Desligado";
            document.getElementById("manName36").innerText = "Off";

           if(clickedButton36) {
                document.getElementById("manNameAut36").innerText = "On";
            }else {
                document.getElementById("manNameAut36").innerText = "Off";
            }
       }
    };


