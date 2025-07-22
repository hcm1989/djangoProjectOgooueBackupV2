const socketRS485 = new WebSocket(`ws://${window.location.host}/ws/socket_rs485/`)

socketRS485.onmessage = function (event){
var dataRS485 = JSON.parse(event.data)

     document.querySelector('#message-simple-voltageV1').innerText = dataRS485.message_Simple_VoltageV1;
     document.querySelector('#message-simple-voltageV2').innerText = dataRS485.message_Simple_VoltageV2;
     document.querySelector('#message-simple-voltageV3').innerText = dataRS485.message_Simple_VoltageV3;
     document.querySelector('#message-frequency').innerText = dataRS485.message_Frequency;
     document.querySelector('#message-currentI1').innerText = dataRS485.message_CurrentI1;
     document.querySelector('#message-currentI2').innerText = dataRS485.message_CurrentI2;
     document.querySelector('#message-currentI3').innerText = dataRS485.message_CurrentI3;
     /*document.querySelector('#message-sum-active-power').innerText = dataRS485.message_Sum_Active_Power;
     document.querySelector('#message-sum-reactive-power').innerText = dataRS485.message_Sum_Reactive_Power;
     document.querySelector('#message-sum-apparent-power').innerText = dataRS485.message_Sum_Apparent_Power;
     document.querySelector('#message-sum-power-factor').innerText = dataRS485.message_Sum_Power_Factor;
     document.querySelector('#message-active-power-phase1').innerText = dataRS485.message_Active_Power_Phase1;
     document.querySelector('#message-reactive-power-phase1').innerText = dataRS485.message_Reactive_Power_Phase1;
     document.querySelector('#message-apparent-power-phase1').innerText = dataRS485.message_Apparent_Power_Phase1;
     document.querySelector('#message-power-factor-phase1').innerText = dataRS485.message_Power_Factor_Phase1;*/
     document.querySelector('#message-active-energy').innerText = dataRS485.message_Active_Energy;
     document.querySelector('#message-real-time-active-energy').innerText = dataRS485.message_realTimeActive_Energy;
     //console.log('Data', data)
 }
