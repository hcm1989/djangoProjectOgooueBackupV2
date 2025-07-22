import datetime
from time import sleep
import paho.mqtt.publish as publish
import paho.mqtt.subscribe as subscribe
from django.utils import timezone
from asgiref.sync import async_to_sync
from celery import shared_task
from channels.layers import get_channel_layer
from polls.models import Ventiladores, Relogios, Prioridade, setupSensorTemperatura,Automatico, Manual,EntradaAnalogica,sensor

channel_layer = get_channel_layer()
saveOutTopicTemp5_OFF = True
@shared_task()
def get_mqtt_tempeture_saveBD():
    global saveOutTopicTemp5_OFF
    formatTodayDateNow = getTodayDate()
    nomeDestino = "outTopicTemp5"
    msgTopicTemp5 = subscribe.simple(nomeDestino, hostname="10.10.0.104")
    topicTemp5 = msgTopicTemp5.payload.decode("utf-8")
    valorTemp5 = topicTemp5
    ##print(valorTemp5)
    msgTopicHum5 = subscribe.simple("outTopicHum5", hostname="10.10.0.104")
    topicHum5 = msgTopicHum5.payload.decode("utf-8")
    valorHum5 = topicHum5
    msgTopicStatus5 = subscribe.simple("outTopicStatus5", hostname="10.10.0.104")
    topicStatus5 = msgTopicStatus5.payload.decode("utf-8")
    valorTemp5LastBD = EntradaAnalogica.objects.filter(nome_destino="outTopicTemp5").last().temperatura

    if(topicStatus5 == "0"):
        valorStatus5 = "1"
    else:
        valorStatus5 = "0"

    if ((valorStatus5 == "1" and valorTemp5 != "0") and (
                valorTemp5 > str(valorTemp5LastBD+0.3) or valorTemp5 < str(valorTemp5LastBD-0.3))):
        print("SAVE TEMP5")
        tempHumSave5 = EntradaAnalogica(nome_sensor=sensor.objects.all()[0], ventilador = Ventiladores.objects.all()[1], nome_destino=nomeDestino,
                                       pub_date=formatTodayDateNow, temperatura=valorTemp5, humidade=valorHum5, estado=valorStatus5)
        tempHumSave5.save()
    elif(msgTopicStatus5 == "0" and saveOutTopicTemp5_OFF == False):
        tempHumSave5 = EntradaAnalogica(nome_sensor=sensor.objects.all()[0], ventilador=Ventiladores.objects.all()[1],
                                       nome_destino=nomeDestino,
                                       pub_date=formatTodayDateNow, temperatura=valorTemp5, humidade=valorHum5,
                                       estado=valorStatus5)
        tempHumSave5.save()
        saveOutTopicTemp5_OFF = True


@shared_task()
def get_mqtt_tempeture():
    global saveOutTopicTemp21_OFF
    global saveOutTopicTempEsp32_OFF
    formatTodayDateNow = getTodayDate()

    nomeDestino = "outTopicTemp21"
    msgTopicTemp21 = subscribe.simple(nomeDestino, hostname="10.10.0.104")
    topicTemp21 = msgTopicTemp21.payload.decode("utf-8")
    valorTemp21 = topicTemp21
    ##print(valorTemp21)
    msgTopicHum21 = subscribe.simple("outTopicHum21", hostname="10.10.0.104")
    topicHum21 = msgTopicHum21.payload.decode("utf-8")
    valorHum21 = topicHum21
    msgTopicStatus21 = subscribe.simple("outTopicStatus21", hostname="10.10.0.104")
    topicStatus21 = msgTopicStatus21.payload.decode("utf-8")
    valorTemp21LastBD = EntradaAnalogica.objects.filter(nome_destino="outTopicTemp21").last().temperatura
    if(topicStatus21 == "0"):
        valorStatus21 = "1"
    else:
        valorStatus21 = "0"

    if ((valorStatus21 == "1" and valorTemp21 != "0") and (
                valorTemp21 > str(valorTemp21LastBD+0.3) or valorTemp21 < str(valorTemp21LastBD-0.3))):
        print("SAVE TEMP21")
        tempHumSave21 = EntradaAnalogica(nome_sensor=sensor.objects.all()[1], ventilador = Ventiladores.objects.all()[3], nome_destino=nomeDestino,
                                       pub_date=formatTodayDateNow, temperatura=valorTemp21, humidade=valorHum21, estado=valorStatus21)
        tempHumSave21.save()
    elif(msgTopicStatus21 == "0" and saveOutTopicTemp21_OFF == False):
        tempHumSave21 = EntradaAnalogica(nome_sensor=sensor.objects.all()[1], ventilador=Ventiladores.objects.all()[3],
                                       nome_destino=nomeDestino,
                                       pub_date=formatTodayDateNow, temperatura=valorTemp21, humidade=valorHum21,
                                       estado=valorStatus21)
        tempHumSave21.save()
        saveOutTopicTemp21_OFF = True

    nomeDestino = "outTopicTempEsp32"
    msgTopicTempEsp32 = subscribe.simple(nomeDestino, hostname="10.10.0.104")
    topicTempEsp32  = msgTopicTempEsp32.payload.decode("utf-8")
    valorTempEsp32  = topicTempEsp32
    ##print(valorTempEsp32)

    valorTempEsp32LastBD = EntradaAnalogica.objects.filter(nome_destino="outTopicTempEsp32").last().temperatura

    if ((valorStatus21 == "1" and valorTempEsp32 != "0") and (
            valorTempEsp32 > str(valorTempEsp32LastBD + 0.3) or valorTempEsp32 < str(valorTempEsp32LastBD - 0.3))):
        print("MODULO REMOTO 1")

        tempHumSave = EntradaAnalogica(nome_sensor=sensor.objects.all()[2], ventilador=Ventiladores.objects.all()[3],
                                         nome_destino=nomeDestino,
                                         pub_date=formatTodayDateNow, temperatura=valorTempEsp32, humidade=0,
                                         estado=valorStatus21)
        tempHumSave.save()
    elif (msgTopicStatus21 == "0" and saveOutTopicTempEsp32_OFF == False):
        tempHumSave = EntradaAnalogica(nome_sensor=sensor.objects.all()[2], ventilador=Ventiladores.objects.all()[3],
                                       nome_destino=nomeDestino,
                                       pub_date=formatTodayDateNow, temperatura=valorTempEsp32, humidade=0,
                                       estado=valorStatus21)
        tempHumSave.save()
        saveOutTopicTempEsp32_OFF = True





def getTodayDate():
        todayDate = datetime.datetime.now()
        formatTodayMinsNow = todayDate.strftime("%Y-%m-%d %H:%M:%S")
        return formatTodayMinsNow

