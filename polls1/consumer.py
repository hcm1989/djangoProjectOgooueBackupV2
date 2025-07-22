import paho.mqtt.client as mqtt
import datetime
import paho.mqtt.subscribe as subscribe
from channels.generic.websocket import WebsocketConsumer
from channels.layers import get_channel_layer
from time import sleep
from django.utils import timezone
from asgiref.sync import async_to_sync

from polls.models import Ventiladores, Automatico, Manual,Relogios, setupSensorTemperatura, EntradaAnalogica, SetupContador, Contador,Prioridade
from polls1.models import SensorDigital,SaidaDigital

channel_layer = get_channel_layer()

saveOutTopic6_ON = False
saveOutTopic6_OFF = True
saveOutTopic7 = False
saveOutTopic7_OFF = True
saveOutTopic8_ON = False
saveOutTopic8_OFF = True
saveOutTopic9_ON = False
saveOutTopic9_OFF = True
saveOutTopic13_ON = False
saveOutTopic13_OFF = True


saveOutTopic39_ON = False
saveOutTopic39_OFF = True
saveOutTopic33_ON = False
saveOutTopic33_OFF = True

saveOutTopic36_ON = False
saveOutTopic36_OFF = True

contadorInTopics_OFF = True
contadorInTopics_ON = False
CDI_ON = False


class MqttConsumer(WebsocketConsumer):

    def on_connect(client, userdata, flags, rc):
        print("Connected with result code " + str(rc))

        # Subscribing in on_connect() means that if we lose the connection and
        # reconnect then subscriptions will be renewed.

        client.subscribe("outTopic37")
        client.subscribe("outTopic33")
        #client.subscribe("outTopic12")
        #client.subscribe("outTopic11")
        #client.subscribe("outTopic34")
        client.subscribe("outTopic101")
        client.subscribe("outTopic102")
        client.subscribe("outTopic309")

        client.subscribe("outTopic303")
        client.subscribe("outTopic6")
        client.subscribe("outTopic7")
        client.subscribe("outTopic39")
        client.subscribe("outTopic8")
        client.subscribe("outTopic9")
        client.subscribe("outTopic13")
        client.subscribe("outTopic36")



    # The callback for when a PUBLISH message is received from the server.
    def on_message(client, userdata, msg):
        global saveOutTopic6_ON
        global saveOutTopic6_OFF
        global saveOutTopic7
        global saveOutTopic7_OFF
        global saveOutTopic8_ON
        global saveOutTopic8_OFF
        global saveOutTopic9_ON
        global saveOutTopic9_OFF
        global saveOutTopic13_ON
        global saveOutTopic13_OFF

        global saveOutTopic39_ON
        global saveOutTopic39_OFF
        global saveOutTopic33_ON
        global saveOutTopic33_OFF
        global saveOutTopic36_ON
        global saveOutTopic36_OFF

        global contadorInTopics_ON
        global contadorInTopics_OFF
        global CDI_ON

        ButtonAut34 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[2])
        statusButtonAut34 = ButtonAut34.last().estado

        ButtonAut39 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[0])
        #ButtonMan39 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[0])
        statusButtonAut39 = ButtonAut39.last().estado
        #statusButtonMan39 = ButtonMan39.last().estado

        ButtonAut33 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[1])
        #ButtonMan33 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[1])
        statusButtonAut33 = ButtonAut33.last().estado
        #statusButtonMan33 = ButtonMan33.last().estado


        ButtonAut36 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[3])
        statusButtonAut36 = ButtonAut36.last().estado







        if msg.topic.endswith("outTopic37"):
            if (msg.payload == b'1' and CDI_ON == False):
                client.publish("inTopic33", 0)
                client.publish("inTopic34", 0)
                client.publish("inTopic39", 0)
                CDI_ON = True
            elif (msg.payload == b'0'):
                CDI_ON = False

        if (statusButtonAut34 == "1" and contadorInTopics_OFF == True):
            if msg.topic.endswith("outTopic101"):
                #print(msg.payload)
                relogio34 = Relogios.objects.filter(ventilador=Ventiladores.objects.all()[2])
                formatTodayDateNow = getTodayDateIH()
                to_tz = timezone.get_default_timezone()
                for relogioOn34 in relogio34:
                    formatRelogioOn34 = relogioOn34.pub_date_on.astimezone(to_tz).strftime("%Y-%m-%d %H:%M")
                    for relogioOff34 in relogio34:
                        formatRelogioOff34 = relogioOff34.pub_date_off.astimezone(to_tz).strftime("%Y-%m-%d %H:%M")
                        if (formatTodayDateNow >= formatRelogioOn34 and formatTodayDateNow < formatRelogioOff34):
                            if (msg.payload == b'0' and CDI_ON == False):
                                client.publish("inTopic34", 1)
                                print("IH ON 2")

                        elif ((formatRelogioOn34 < formatTodayDateNow) or (formatRelogioOff34 >= formatTodayDateNow)):
                            if (msg.payload == b'2'or msg.payload == b'3'):
                                client.publish("inTopic34", 0)
                                print("IH OFF 2")

                if (msg.payload == b'1' and CDI_ON == False):
                    client.publish("inTopic34", 1)

            if msg.topic.endswith("outTopic102"):
                #print(msg.payload)
                if (msg.payload == b'1'):
                    client.publish("inTopic34", 0)
                    client.publish("inTopic35", 1)
                elif (msg.payload == b'2'):
                    client.publish("inTopic35", 0)

        if (statusButtonAut39 == "1" and contadorInTopics_OFF == True):
            if msg.topic.endswith("outTopic309"):
                #print(msg.payload)
                relogio39 = Relogios.objects.filter(ventilador=Ventiladores.objects.all()[0])
                formatTodayDateNow = getTodayDateIH()
                to_tz = timezone.get_default_timezone()
                for relogioOn39 in relogio39:
                    formatRelogioOn39 = relogioOn39.pub_date_on.astimezone(to_tz).strftime("%Y-%m-%d %H:%M")
                    for relogioOff39 in relogio39:
                        formatRelogioOff39 = relogioOff39.pub_date_off.astimezone(to_tz).strftime("%Y-%m-%d %H:%M")
                        if (formatTodayDateNow >= formatRelogioOn39 and formatTodayDateNow < formatRelogioOff39):
                            if (msg.payload == b'1' and CDI_ON == False):
                                client.publish("inTopic39", 1)

                        elif ((formatRelogioOn39 < formatTodayDateNow) or (formatRelogioOff39 >= formatTodayDateNow)):
                            if (msg.payload == b'2' or msg.payload == b'3'):
                                client.publish("inTopic39", 0)

                        if(msg.payload == b'3') :
                            client.publish("inTopic39", 0)

        if (statusButtonAut33 == "1" and contadorInTopics_OFF == True):
            temperatura5 = EntradaAnalogica.objects.filter(nome_destino="outTopicTemp5")
            valueTemp5 = temperatura5.last().temperatura
            valueTempSetOn = setupSensorTemperatura.objects.all()[0].temperatura_set_on
            if msg.topic.endswith("outTopic303"):
                relogio33 = Relogios.objects.filter(ventilador=Ventiladores.objects.all()[1])
                formatTodayDateNow = getTodayDateIH()
                to_tz = timezone.get_default_timezone()
                for relogioOn33 in relogio33:
                    formatRelogioOn33 = relogioOn33.pub_date_on.astimezone(to_tz).strftime("%Y-%m-%d %H:%M")
                    for relogioOff33 in relogio33:
                        formatRelogioOff33 = relogioOff33.pub_date_off.astimezone(to_tz).strftime("%Y-%m-%d %H:%M")
                if (formatTodayDateNow >= formatRelogioOn33 and formatTodayDateNow < formatRelogioOff33):
                    if (msg.payload == b'1' and valueTemp5 >= valueTempSetOn and CDI_ON == False):
                        print("ON 1")
                        client.publish("inTopic33", 1)
                        status33 = "1"
                        #outTopic33Save = SaidaDigital(nome="Cantator U.E.1", nome_destino=msg.topic,
                        #                              ventilador=Ventiladores.objects.all()[1],
                        #                              pub_date=formatTodayDateNow,
                        #                              estado=status33)
                        #outTopic33Save.save()
                        #print("SAVE ON 1")

                    elif (msg.payload == b'2'):
                        print("OFF 0")
                        client.publish("inTopic33", 0)
                        status33 = "0"
                        #outTopic33Save = SaidaDigital(nome="Cantator U.E.1", nome_destino=msg.topic,
                        #                              ventilador=Ventiladores.objects.all()[1],
                        #                              pub_date=formatTodayDateNow,
                        #                              estado=status33)
                        #outTopic33Save.save()
                        print("SAVE OFF 0")


                elif (msg.payload == b'3' and ((formatRelogioOff33 >= formatTodayDateNow) or (valueTemp5 < valueTempSetOn))) :
                        print("IH OFF 1")
                        client.publish("inTopic33", 0)
                        if((formatRelogioOff33 >= formatTodayDateNow) or (valueTemp5 < valueTempSetOn)):
                            status33 = "0"
                            #outTopic33Save = SaidaDigital(nome="Cantator U.E.1", nome_destino=msg.topic,
                            #                              ventilador=Ventiladores.objects.all()[1],
                            #                              pub_date=formatTodayDateNow,
                            #                              estado=status33)
                            #outTopic33Save.save()

                if(msg.payload == b'3' and valueTemp5 < valueTempSetOn):
                    print("SENSOR OFF 1")
                    client.publish("inTopic33", 0)
                    status33 = "0"
                    #outTopic33Save = SaidaDigital(nome="Cantator U.E.1", nome_destino=msg.topic,
                    #                              ventilador=Ventiladores.objects.all()[1],
                    ##                              pub_date=formatTodayDateNow,
                    #                              estado=status33)
                    #outTopic33Save.save()


        if msg.topic.endswith("outTopic6"):
            #print(msg.payload)
            if(msg.payload == b'1' and saveOutTopic6_ON == False):
                #print("Save outTopic6 Pressostato ON")
                formatTodayDateNow = getTodayDateIH()
                outTopic6Save = SensorDigital(nome="Pressostato UTA 1", nome_destino=msg.topic,
                                              ventilador=Ventiladores.objects.all()[0], pub_date=formatTodayDateNow,
                                              estado=msg.payload.decode("utf-8"))
                outTopic6Save.save()
                saveOutTopic6_ON = True
                saveOutTopic6_OFF = False
            elif (msg.payload == b'0' and saveOutTopic6_OFF == False):
                #print("Save outTopic6 Pressostato OFF")
                formatTodayDateNow = getTodayDateIH()
                outTopic6Save = SensorDigital(nome="Pressostato UTA 1", nome_destino=msg.topic,
                                              ventilador=Ventiladores.objects.all()[0], pub_date=formatTodayDateNow,
                                              estado=msg.payload.decode("utf-8"))
                outTopic6Save.save()
                saveOutTopic6_ON = False
                saveOutTopic6_OFF = True


        if msg.topic.endswith("outTopic7"):
            #print(msg.payload)
            if(msg.payload == b'1' and saveOutTopic7 == False):
                #print("Save outTopic7 DISPARO ON")
                formatTodayDateNow = getTodayDateIH()
                outTopic7Save = SensorDigital(nome="Disparo proteção", nome_destino=msg.topic,
                                              ventilador=Ventiladores.objects.all()[0], pub_date=formatTodayDateNow,
                                              estado=msg.payload.decode("utf-8"))
                outTopic7Save.save()
                saveOutTopic7 = True
                saveOutTopic7_OFF = False
            elif(msg.payload == b'0' and saveOutTopic7_OFF == False):
                #print("Save outTopic7 DISPARO OFF")
                formatTodayDateNow = getTodayDateIH()
                outTopic7Save = SensorDigital(nome="Disparo proteção", nome_destino=msg.topic,
                                              ventilador=Ventiladores.objects.all()[0], pub_date=formatTodayDateNow,
                                              estado=msg.payload.decode("utf-8"))
                outTopic7Save.save()
                saveOutTopic7 = False
                saveOutTopic7_OFF = True


        if msg.topic.endswith("outTopic39"):
            #print(msg.payload)
            if(msg.payload == b'1'):
                if(saveOutTopic39_ON == False):
                    #print("Save outTopic39 ON")
                    formatTodayDateNow = getTodayDateIH()
                    outTopic39Save = SaidaDigital(nome="Contator UTA", nome_destino=msg.topic,
                                                ventilador=Ventiladores.objects.all()[0], pub_date=formatTodayDateNow,
                                                estado=msg.payload.decode("utf-8"))
                    outTopic39Save.save()
                    saveOutTopic39_ON = True
                    saveOutTopic39_OFF = False
            elif (msg.payload == b'0'):
                if(saveOutTopic39_OFF == False):
                    #print("Save outTopic39 OFF")
                    formatTodayDateNow = getTodayDateIH()
                    outTopic39Save = SaidaDigital(nome="Contator UTA", nome_destino=msg.topic,
                                                ventilador=Ventiladores.objects.all()[0], pub_date=formatTodayDateNow,
                                                estado=msg.payload.decode("utf-8"))
                    outTopic39Save.save()
                    saveOutTopic39_ON = False
                    saveOutTopic39_OFF = True




        if msg.topic.endswith("outTopic8"):
            #print(msg.payload)
            if(msg.payload == b'1' and saveOutTopic8_ON == False):
                #print("Save outTopic8 DISPARO ON")
                formatTodayDateNow = getTodayDateIH()
                outTopic8Save = SensorDigital(nome="Disparo proteção", nome_destino=msg.topic,
                                            ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                            estado=msg.payload.decode("utf-8"))
                outTopic8Save.save()
                saveOutTopic8_ON = True
                saveOutTopic8_OFF = False
            elif (msg.payload == b'0' and saveOutTopic8_OFF == False):
                #print("Save outTopic8 DISPARO OFF")
                formatTodayDateNow = getTodayDateIH()
                outTopic8Save = SensorDigital(nome="Disparo proteção", nome_destino=msg.topic,
                                            ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                            estado=msg.payload.decode("utf-8"))
                outTopic8Save.save()
                saveOutTopic8_ON = False
                saveOutTopic8_OFF = True


        if msg.topic.endswith("outTopic33"):
            #print(msg.payload)
            if(msg.payload == b'1'):
                if(saveOutTopic33_ON == False):
                    print("Save outTopic33 ON")
                    formatTodayDateNow = getTodayDateIH()
                    outTopic33Save = SaidaDigital(nome="Contator U.E.1", nome_destino=msg.topic,
                                                ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                                estado=msg.payload.decode("utf-8"))
                    outTopic33Save.save()
                    saveOutTopic33_ON = True
                    saveOutTopic33_OFF = False
            elif (msg.payload == b'0'):
                if(saveOutTopic33_OFF == False):
                    print("Save outTopic33 OFF")
                    formatTodayDateNow = getTodayDateIH()
                    outTopic33Save = SaidaDigital(nome="Contator U.E.1", nome_destino=msg.topic,
                                                ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                                estado=msg.payload.decode("utf-8"))
                    outTopic33Save.save()
                    saveOutTopic33_ON = False
                    saveOutTopic33_OFF = True

        #Sensores Janela e Porta
        if msg.topic.endswith("outTopic9"):
            #print(msg.payload)
            if(msg.payload == b'1' and saveOutTopic9_ON == False):
                print("Save outTopic9 Janela ON")
                formatTodayDateNow = getTodayDateIH()
                outTopic9Save = SensorDigital(nome="Sensor Janela", nome_destino=msg.topic,
                                            ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                            estado=msg.payload.decode("utf-8"))
                outTopic9Save.save()
                saveOutTopic9_ON = True
                saveOutTopic9_OFF = False
            elif (msg.payload == b'0' and saveOutTopic9_OFF == False):
                print("Save outTopic9 Janela OFF")
                formatTodayDateNow = getTodayDateIH()
                outTopic9Save = SensorDigital(nome="Sensor Janela", nome_destino=msg.topic,
                                            ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                            estado=msg.payload.decode("utf-8"))
                outTopic9Save.save()
                saveOutTopic9_ON = False
                saveOutTopic9_OFF = True

        if msg.topic.endswith("outTopic13"):
            if(msg.payload == b'1' and saveOutTopic13_ON == False):
                print("Save outTopic13 Porta Aberta ON")
                formatTodayDateNow = getTodayDateIH()
                outTopic13Save = SensorDigital(nome="Sensor Porta", nome_destino=msg.topic,
                                            ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                            estado=msg.payload.decode("utf-8"))
                outTopic13Save.save()
                saveOutTopic13_ON = True
                saveOutTopic13_OFF = False
            elif (msg.payload == b'0' and saveOutTopic13_OFF == False):
                print("Save outTopic13 Porta Fechada OFF")
                formatTodayDateNow = getTodayDateIH()
                outTopic13Save = SensorDigital(nome="Sensor Porta", nome_destino=msg.topic,
                                            ventilador=Ventiladores.objects.all()[1], pub_date=formatTodayDateNow,
                                            estado=msg.payload.decode("utf-8"))
                outTopic13Save.save()
                saveOutTopic13_ON = False
                saveOutTopic13_OFF = True


        if msg.topic.endswith("outTopic36"):
            if (statusButtonAut36 == "1"):
                temperatura21 = EntradaAnalogica.objects.filter(nome_destino="outTopicTemp21")
                valueTemp21 = temperatura21.last().temperatura
                temperaturaEsp32 = EntradaAnalogica.objects.filter(nome_destino="outTopicTempEsp32")
                valueTempEsp32 = temperaturaEsp32.last().temperatura
                valueTempSetOn21 = setupSensorTemperatura.objects.all()[1].temperatura_set_on
                valueTempSetOnESP32 = setupSensorTemperatura.objects.all()[2].temperatura_set_on

                if ((valueTemp21 >= valueTempSetOn21 or
                        valueTempEsp32 >= valueTempSetOnESP32) and msg.payload == b'0' and saveOutTopic36_ON == False):
                    print("ON 1")
                    client.publish("inTopic36", 1)
                    formatTodayDateNow = getTodayDateIH()
                    outTopic36Save = SaidaDigital(nome="Saida Ventilador Q.E.", nome_destino=msg.topic,
                                                  ventilador=Ventiladores.objects.all()[3], pub_date=formatTodayDateNow,
                                                  estado=1)
                    outTopic36Save.save()
                    saveOutTopic36_ON = True
                    saveOutTopic36_OFF = False
                elif ((valueTemp21 < valueTempSetOn21 and
                        valueTempEsp32 < valueTempSetOnESP32) and msg.payload == b'1'and saveOutTopic36_OFF == False):
                    print("OFF 1")
                    client.publish("inTopic36", 0)
                    formatTodayDateNow = getTodayDateIH()
                    outTopic36Save = SaidaDigital(nome="Saida Ventilador Q.E.", nome_destino=msg.topic,
                                                  ventilador=Ventiladores.objects.all()[3], pub_date=formatTodayDateNow,
                                                  estado=0)
                    outTopic36Save.save()
                    saveOutTopic36_ON = False
                    saveOutTopic36_OFF = True

        if (statusButtonAut34 == "1" or statusButtonAut33 == "1" or statusButtonAut39 == "1" and CDI_ON == False ):
            realTimeActive_Energy = Contador.objects.all().last().energia_ativa_realtime
            valueCount = SetupContador.objects.all()[0].consumo_set_on
           # print("Contador")

            if (realTimeActive_Energy > valueCount and contadorInTopics_ON == False):
                print("xD")
                ordemPrioridade = Prioridade.objects.all()
                for ordemPrioridades in ordemPrioridade:
                    saidasVent = Automatico.objects.filter(ventilador=ordemPrioridades.ordem.id)
                    print(saidasVent.first().nome_destino)
                    inTopics = saidasVent.first().nome_destino
                    sleep(1)
                    client.publish(str(inTopics), 0)
                    contadorInTopics_ON = True
                    contadorInTopics_OFF = False
            elif (realTimeActive_Energy != 0 and realTimeActive_Energy <= valueCount and contadorInTopics_OFF == False):
                print("ON COUNTER =D")
                ordemPrioridade = Prioridade.objects.all()
                for ordemPrioridades in ordemPrioridade:
                    saidasVent = Automatico.objects.filter(ventilador=ordemPrioridades.ordem.id)
                    print(saidasVent.first().nome_destino)
                    inTopics = saidasVent.first().nome_destino
                    sleep(1)
                    client.publish(str(inTopics), 1)
                    contadorInTopics_ON = False
                    contadorInTopics_OFF = True


            #client.publish("inTopic36", 1)
            #status33 = "1"
            #outTopic33Save = SaidaDigital(nome="Cantator U.E.1", nome_destino=msg.topic,
            #                              ventilador=Ventiladores.objects.all()[1],
            #                              pub_date=formatTodayDateNow,
            #                              estado=status33)
            #outTopic33Save.save()
            #print("SAVE ON 1")
            ##msgTopic36 = subscribe.simple("outTopic36", hostname="10.10.0.104")
            ##    msgTopic36 = msgTopic36.payload.decode("utf-8")
            ##valueTempSetOn = get_temperatura_set_on36()
            ##valueTemESP32SetOn = get_temp_esp32_set_on()

            ##if((float(topicTemp21) >= valueTempSetOn or float(topicTempEsp32) >= valueTemESP32SetOn) and msgTopic36 == "0"):
            ##    #print("ON 1")
            ##   publish.single("inTopic36", "1", hostname="10.10.0.104")
            ##elif((float(topicTemp21) < valueTempSetOn) and (float(topicTempEsp32) < valueTemESP32SetOn) and msgTopic36 == "1"):
            ##    #print("OFF 1")
            ##    publish.single("inTopic36", "0", hostname="10.10.0.104")

    #hostname = "192.168.43.104"10.10.0.104
    #hostname = "10.10.0.104"
    client = mqtt.Client()
    client.on_connect = on_connect
    client.on_message = on_message

    client.connect("10.10.0.104", 1883, 60)
    #client.connect(hostname, 1883, 60)

    # Blocking call that processes network traffic, dispatches callbacks and
    # handles reconnecting.
    # Other loop*() functions are available that give a threaded interface and a
    # manual interface.
    client.loop_start()


def getTodayDateIH():
    todayDate = datetime.datetime.now()
    formatTodayMinsNow = todayDate.strftime("%Y-%m-%d %H:%M")
    return formatTodayMinsNow

def get_temperatura_set_on33():
    return setupSensorTemperatura.objects.all()[2].temperatura_set_on
