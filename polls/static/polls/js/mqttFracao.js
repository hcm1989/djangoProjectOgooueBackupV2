var wsbroker = location.hostname;  // mqtt websocket enabled broker
var wsport = 15675; // port for above
var client = new Paho.MQTT.Client(wsbroker, wsport, "/ws", "myclientid_" + parseInt(Math.random() * 100, 10));

var messageIn5;
var lastMessageTemp5;
var lastMessageHum5;
var errorCountTemp5;
var errorCountHum5;
var valueTemp5
var valueHum5
var messageIn9;
var messageIn13;
var messageButton33;
var messageIn8;

    client.onConnectionLost = function (responseObject) {
        console.log("CONNECTION LOST - " + responseObject.errorMessage);
    };


    client.onMessageArrived = function (message) {
        // Sensor Temperatura Fração
        if(message.destinationName=="outTopicTemp5"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if(message.payloadString == "nan" && errorCountTemp5 < 4){
                errorCountTemp5 ++;
                setGaugeValueTemp5(gaugeElementTemp5,(lastMessageTemp5/100) );
                document.getElementById("output-temp-5").innerText=message.payloadString;
                document.getElementById("output-temp-5-unid").innerText="ºC";


            } else {
                errorCountTemp5 = 0;
                lastMessageTemp5 = message.payloadString;
                setGaugeValueTemp5(gaugeElementTemp5,(message.payloadString/100) );
                document.getElementById("output-temp-5").innerText=message.payloadString;
                document.getElementById("output-temp-5-unid").innerText="ºC";

            }
            lastMessageTemp5 = message.payloadString;
            valueTemp5 = message.payloadString;

        }

        // Sensor Humidade Fração
        if(message.destinationName=="outTopicHum5"){
           //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if(message.payloadString == "nan" && errorCountHum5 < 4){
                lastMessageHum5 ++;
                setGaugeValueHum5(gaugeElementHum5,(lastMessageHum5/100) );
                document.getElementById("output-hum-5").innerText=message.payloadString;
                document.getElementById("output-hum-5-unid").innerText="ºF";

            } else {
                errorCountHum5 = 0;
                lastMessageHum5 = message.payloadString;
                setGaugeValueHum5(gaugeElementHum5,(message.payloadString/100) );
                document.getElementById("output-hum-5").innerText=message.payloadString;
                document.getElementById("output-hum-5-unid").innerText="ºF";
            }
            lastMessageHum5 = message.payloadString;
            valueHum5 = message.payloadString;
        }

        // Sensor Estado do sensor de Temperatura  Fração
        if(message.destinationName=="outTopicStatus5"){
            //console.log("RECEIVE ON " + message.destinationName + " PAYLOAD " + message.payloadString);
            if (message.payloadString == "1" && valueTemp5 == "0.00" && valueHum5 == "0.00") {
                messageIn5 = 0;
                statusSensorTemp5();
            } else  {
                messageIn5 = 1;
                statusSensorTemp5();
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

        //Ventilador VE1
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


    };


 var options = {
        timeout: 3,
        keepAliveInterval: 30,
        onSuccess: function () {
            console.log("CONNECTION SUCCESS");
            client.subscribe('outTopic9', {qos: 2});
            client.subscribe('outTopic13', {qos: 2});
             client.subscribe('outTopic33', {qos: 2});

            client.subscribe('outTopicTemp5', {qos: 0});
            client.subscribe('outTopicHum5', {qos: 0});
            client.subscribe('outTopicStatus5', {qos: 0});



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


   var alertSensorIn5 = 0;
    function statusSensorTemp5(){
        if(messageIn5){
            alertSensorIn5 = 0;
            document.getElementById("light-circle-5").style.color="#66bb6a";
            document.getElementById("thermostat-5").style.color="#66bb6a";
            document.getElementById("water_drop-5").style.color="#66bb6a";
            document.getElementById("output-5").innerText="Ligado";

        }else{
            document.getElementById("light-circle-5").style.color="#616161";
            document.getElementById("thermostat-5").style.color="#616161";
            document.getElementById("water_drop-5").style.color="#616161";
            document.getElementById("output-5").innerText="Desligado";
            if(alertSensorIn5=="0"){
                M.toast({html: 'Sensor de temperatura  desligado', classes: 'rounded'});
            }
            alertSensorIn5=1;
        }
    }


    // sensor Janela
var alertSensorIn9 = 0;
    function statusSensorIn9() {
        if(!messageIn9){
            alertSensorIn9 = 0;
            document.getElementById("light-circle-9").style.color="#616161";
            document.getElementById("sensor_window-9").style.color="#616161";
            document.getElementById("output-9").innerText="Fechada";
        }else{
            document.getElementById("light-circle-9").style.color="#66bb6a";
            document.getElementById("sensor_window-9").style.color="#66bb6a";
            document.getElementById("output-9").innerText="Aberta";
            if(alertSensorIn9=="0"){
                M.toast({html: 'Janela aberta.', classes: 'rounded'});
            }
            alertSensorIn9=1;
        }
    };


    //Sensor porta da sala
var alertSensorIn13 = 0;
    function statusSensorIn13() {
        if(!messageIn13){
            alertSensorIn13 = 0;
            document.getElementById("light-circle-13").style.color="#616161";
            document.getElementById("sensor_door-13").style.color="#616161";
            document.getElementById("output-13").innerText="Fechada";
        }else{
            document.getElementById("light-circle-13").style.color="#66bb6a";
            document.getElementById("sensor_door-13").style.color="#66bb6a";
            document.getElementById("output-13").innerText="Aberta";
            if(alertSensorIn13=="0"){
                M.toast({html: 'Porta da sala aberta.', classes: 'rounded'});
            }
            alertSensorIn13=1;
        }
    };

var alertSensorIn8 = 0;

    function animationOn33() {
        if(messageButton33){
            alertSensorIn8=0;
            document.getElementById("loading33").style.animation="rotationStart 2s infinite linear";

            document.getElementById("light-circle-33").style.color="#66bb6a";
            document.getElementById("snowflake-33").style.color="#66bb6a";
            document.getElementById("output-33").innerText="Ligado";
        }
    };


    function animationOff33() {
       if (!messageButton33 && !messageIn8) {

            alertSensorIn8=0;
            document.getElementById("loading33").style.animation = "rotationStop";
            document.getElementById("light-circle-33").style.color = "#616161";
            document.getElementById("snowflake-33").style.color="#616161";
            document.getElementById("output-33").innerText = "Desligado";

       } else if(messageIn8){
           if(messageButton33){
               valueBtn33="0";
               sendIn33(valueBtn33);
           }
           avaria33=1;
           document.getElementById("loading33").style.animation = "rotationStop";
           document.getElementById("light-circle-33").style.color = "#FF0000";
           document.getElementById("output-33").innerText = "DM2 Desligado";
           document.getElementById("snowflake-33").style.color="#616161";
           if(alertSensorIn8=="0"){
                M.toast({html: 'Disjuntor motor 2 desligado.', classes: 'rounded'});
           }
           alertSensorIn8=1;
        }
    };
