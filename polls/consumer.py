import datetime
from channels.generic.websocket import AsyncWebsocketConsumer
import json
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from .models import Ventiladores, Automatico, Manual,Relogios, setupSensorTemperatura
from channels.db import database_sync_to_async
import paho.mqtt.client as mqtt
from paho.mqtt import publish, subscribe
from channels.consumer import SyncConsumer
from django.utils import timezone
channel_layer = get_channel_layer()
#from datetime import datetime, timedelta
from polls1.models import SaidaDigital
class JokesConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.channel_layer.group_add('RS485',self.channel_name)
        await self.accept()
        #thetime = datetime.now() - timedelta(hours=24)
        #format = await self.teste1(thetime)
        #print(format)


    async def disconnect(self,close_code):
        await self.channel_layer.group_discard('RS485', self.channel_name)

    async def send_jokes(self,event):
        message_Simple_VoltageV1 = event['text_Simple_VoltageV1']
        message_Simple_VoltageV2 = event['text_Simple_VoltageV2']
        message_Simple_VoltageV3 = event['text_Simple_VoltageV3']
        message_Frequency = event['text_Frequency']
        message_CurrentI1 = event['text_CurrentI1']
        message_CurrentI2 = event['text_CurrentI2']
        message_CurrentI3 = event['text_CurrentI3']
        #message_Sum_Active_Power = event['text_Sum_Active_Power']
        #message_Sum_Reactive_Power = event['text_Sum_Reactive_Power']
        #message_Sum_Apparent_Power = event['text_Sum_Apparent_Power']
        #message_Sum_Power_Factor = event['text_Sum_Power_Factor']
        #message_Active_Power_Phase1 = event['text_Active_Power_Phase1']
        #message_Reactive_Power_Phase1 = event['text_Reactive_Power_Phase1']
        #message_Apparent_Power_Phase1 = event['text_Apparent_Power_Phase1']
        #message_Power_Factor_Phase1 = event['text_Power_Factor_Phase1']
        message_Active_Energy = event['text_Active_Energy']
        message_realTimeActive_Energy = event['text_realTimeActive_Energy']
        ##print(message_Simple_VoltageV1)
        ##print(message_CurrentI1)

        await self.send(json.dumps({
            'message_Simple_VoltageV1': message_Simple_VoltageV1,
            'message_Simple_VoltageV2': message_Simple_VoltageV2,
            'message_Simple_VoltageV3': message_Simple_VoltageV3,
            'message_Frequency': message_Frequency,
            'message_CurrentI1': message_CurrentI1,
            'message_CurrentI2': message_CurrentI2,
            'message_CurrentI3': message_CurrentI3,
            #'message_Sum_Active_Power': message_Sum_Active_Power,
            #'message_Sum_Reactive_Power': message_Sum_Reactive_Power,
            #'message_Sum_Apparent_Power': message_Sum_Apparent_Power,
            #'message_Sum_Power_Factor': message_Sum_Power_Factor,
            #'message_Active_Power_Phase1': message_Active_Power_Phase1,
            #'message_Reactive_Power_Phase1': message_Reactive_Power_Phase1,
            #'message_Apparent_Power_Phase1': message_Apparent_Power_Phase1,
            #'message_Power_Factor_Phase1': message_Power_Factor_Phase1,
           #'message_Active_Energy': message_Active_Energy,
            'message_Active_Energy': message_Active_Energy,
            'message_realTimeActive_Energy' : message_realTimeActive_Energy
                                    }
        ))

    #@database_sync_to_async
    #def teste1(self,thetime):
    #    test1 = Manual.objects.filter(pub_date__date=thetime)
    #    return test1



class EchoConsumer(AsyncWebsocketConsumer):

    async def connect(self):
        await self.channel_layer.group_add('statusButtons', self.channel_name)
        #await self.channel_layer.group_add('mqtt', self.channel_name)
        #await self.channel_layer.group_add('mqttTemps', self.channel_name)
        await self.accept()


    async def disconnect(self,close_code):
        await self.channel_layer.group_discard('statusButtons', self.channel_name)
        #await self.channel_layer.group_discard('mqtt', self.channel_name)
        #await self.channel_layer.group_discard('mqttTemps', self.channel_name)


    async def send_statusBtn(self,event):
        message_statusButtonAut39 = event['text_statusButtonAut39']
        message_statusButtonMan39 = event['text_statusButtonMan39']
        message_statusButtonAut33 = event['text_statusButtonAut33']
        message_statusButtonMan33 = event['text_statusButtonMan33']
        message_statusButtonAut34 = event['text_statusButtonAut34']
        message_statusButton1VelMan34 = event['text_statusButton1VelMan34']
        message_statusButton2VelMan34 = event['text_statusButton2VelMan34']
        message_statusButtonAut36 = event['text_statusButtonAut36']
        message_statusButtonMan36 = event['text_statusButtonMan36']
        #print(message_statusButtonAut36)
        #print(message_statusButtonMan36)

        await self.send(json.dumps({
            'message_statusButtonAut39': message_statusButtonAut39,
            'message_statusButtonMan39': message_statusButtonMan39,
            'message_statusButtonAut33': message_statusButtonAut33,
            'message_statusButtonMan33': message_statusButtonMan33,
            'message_statusButtonAut34': message_statusButtonAut34,
            'message_statusButton1VelMan34': message_statusButton1VelMan34,
            'message_statusButton2VelMan34': message_statusButton2VelMan34,
            'message_statusButtonAut36': message_statusButtonAut36,
            'message_statusButtonMan36': message_statusButtonMan36,
            }
        ))


    # Receive message from WebSocket
    async def receive(self, text_data):
        text_data_json = json.loads(text_data)
        messageNome = text_data_json['messageNome']
        messageStatus = text_data_json['messageStatus']
        messageDestino = text_data_json['messageDestino']
        print(messageNome)
        #print(messageStatus)

        #await self.functionButtonAut(messageNome,messageStatus)
        #await self.functionButtonMan(messageNome, messageStatus)
        if (messageNome == "buttonMan39"):
            self.nameVentilador = await self.get_name_Ventiladores()
            self.formatTodayMinsNow = await self.getTodayDate()
            await saveButtonManDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

        if (messageNome == "buttonMan33"):
            self.nameVentilador = await self.get_name_Ventiladores33()
            self.formatTodayMinsNow = await self.getTodayDate()
            await saveButtonManDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

        if (messageNome == "buttonMan1Vel34"):
            print(messageNome)
            self.nameVentilador = await self.get_name_Ventiladores34()
            print(self.nameVentilador)
            self.formatTodayMinsNow = await self.getTodayDate()
            print(self.formatTodayMinsNow)
            print(messageStatus)
            await saveButtonManDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

        if (messageNome == "buttonMan2Vel35"):
            print(messageNome)
            self.nameVentilador = await self.get_name_Ventiladores34()
            print(self.nameVentilador)
            self.formatTodayMinsNow = await self.getTodayDate()
            print(self.formatTodayMinsNow)
            print(messageStatus)
            await saveButtonManDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

        if (messageNome == "buttonMan36"):
            self.nameVentilador = await self.get_name_Ventiladores36()
            self.formatTodayMinsNow = await self.getTodayDate()
            await saveButtonManDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

        if(messageNome == "buttonAut39"):
            self.nameVentilador = await self.get_name_Ventiladores()
            self.formatTodayMinsNow = await self.getTodayDate()
            await saveButtonsDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

        if (messageNome == "buttonAut33"):
            nameVentilador = await self.get_name_Ventiladores33()
            self.formatTodayMinsNow = await self.getTodayDate()
            await saveButtonsDB(messageNome, messageDestino, nameVentilador, self.formatTodayMinsNow, messageStatus)

        if (messageNome == "buttonAutVel34"):
            self.nameVentilador = await self.get_name_Ventiladores34()
            self.formatTodayMinsNow = await self.getTodayDate()
            await saveButtonsDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

        if (messageNome == "buttonAut36"):
            self.nameVentilador = await self.get_name_Ventiladores36()
            self.formatTodayMinsNow = await self.getTodayDate()
            await saveButtonsDB(messageNome, messageDestino, self.nameVentilador, self.formatTodayMinsNow, messageStatus)











    async def send_sub(self,event):
        message_text_topic = event['topic']
        message_text_payload = event['payload']

        #message_text_statusButtonAut33 = event['statusButtonAut33']
        #print(message_text_statusButtonAut33)





    #async def functionButtonAut(self, messageNome, messageStatus):
    #    if(messageNome == "buttonAut39"):
    #        nameVentilador = await self.get_name_Ventiladores()
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        await saveButtonsDB(messageNome, nameVentilador, self.formatTodayMinsNow, messageStatus)

    #    if (messageNome == "buttonAut33"):
    #        nameVentilador = await self.get_name_Ventiladores33()
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        await saveButtonsDB(messageNome, nameVentilador, self.formatTodayMinsNow, messageStatus)

    #    if (messageNome == "buttonAutVel34"):
    #        self.nameVentilador = await self.get_name_Ventiladores34()
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        await saveButtonsDB(messageNome, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

    #    if (messageNome == "buttonAut36"):
    #        self.nameVentilador = await self.get_name_Ventiladores36()
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        await saveButtonsDB(messageNome, self.nameVentilador, self.formatTodayMinsNow, messageStatus)


            #username1 = await self.get_name_Comutadores_date()
            #print(username1)

            #print(self.formatTodayMinsNow)

    #async def functionButtonMan(self, messageNome, messageStatus):
    #    if (messageNome == "buttonMan39"):
    #        self.nameVentilador = await self.get_name_Ventiladores()
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        await saveButtonManDB(messageNome, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

    #    if (messageNome == "buttonMan33"):
    #        self.nameVentilador = await self.get_name_Ventiladores33()
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        await saveButtonManDB(messageNome, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

    #    if (messageNome == "buttonMan1Vel34"):
    #        print(messageNome)
    #        self.nameVentilador = await self.get_name_Ventiladores34()
    #        print(self.nameVentilador)
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        print(self.formatTodayMinsNow)
    #        print(messageStatus)
    #        await saveButtonManDB(messageNome, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

    #    if (messageNome == "buttonMan2Vel35"):
    #        print(messageNome)
    #        self.nameVentilador = await self.get_name_Ventiladores34()
    #        print(self.nameVentilador)
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        print(self.formatTodayMinsNow)
    #        print(messageStatus)
    #        await saveButtonManDB(messageNome, self.nameVentilador, self.formatTodayMinsNow, messageStatus)

    #    if (messageNome == "buttonMan36"):
    #        self.nameVentilador = await self.get_name_Ventiladores36()
    #        self.formatTodayMinsNow = await self.getTodayDate()
    #        await saveButtonManDB(messageNome, self.nameVentilador, self.formatTodayMinsNow, messageStatus)




    async def getTodayDate(self):
        todayDate = datetime.datetime.now()
        formatTodayMinsNow = todayDate.strftime("%Y-%m-%d %H:%M:%S")
        return formatTodayMinsNow

    @database_sync_to_async
    def get_name_Ventiladores(self):
        return Ventiladores.objects.all()[0]

    @database_sync_to_async
    def get_name_Ventiladores33(self):
        return Ventiladores.objects.all()[1]

    @database_sync_to_async
    def get_name_Ventiladores34(self):
        return Ventiladores.objects.all()[2]

    @database_sync_to_async
    def get_name_Ventiladores36(self):
        return Ventiladores.objects.all()[3]

    @database_sync_to_async
    def get_name_Comutadores_date(self):
        return Automatico.objects.all()[0].pub_date

    @database_sync_to_async
    def get_statusButtonAut34(self):
        ButtonAut34 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[2])
        statusButtonAut34 = ButtonAut34.last().estado
        return statusButtonAut34
        #print(statusButtonAut34)
    @database_sync_to_async
    def get_statusButton1VelMan34(self):
        ButtonMan34 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[2])
        btnMan1Vel = ButtonMan34.filter(nome="buttonMan1Vel34")
        statusButton1VelMan34 = btnMan1Vel.last().estado
        return statusButton1VelMan34

    @database_sync_to_async
    def get_statusButton2VelMan34(self):
        ButtonMan34 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[2])
        btnMan2Vel = ButtonMan34.filter(nome="buttonMan2Vel35")
        statusButton2VelMan34 = btnMan2Vel.last().estado
        return statusButton2VelMan34


@database_sync_to_async
def saveButtonsDB(messageNome, messageDestino, nameVentilador, formatTodayMinsNow, messageStatus):
     buttonAuts=Automatico(nome=messageNome, nome_destino=messageDestino, ventilador=nameVentilador, pub_date=formatTodayMinsNow, estado=messageStatus)
     buttonAuts.save()


@database_sync_to_async
def saveButtonManDB(messageNome, messageDestino, nameVentilador, formatTodayMinsNow, messageStatus):
     buttonAut39=Manual(nome=messageNome, nome_destino=messageDestino, ventilador=nameVentilador, pub_date=formatTodayMinsNow, estado=messageStatus)
     buttonAut39.save()


