import minimalmodbus
import paho.mqtt.subscribe as subscribe
import datetime
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from celery import shared_task
import paho.mqtt.publish as publish

from .models import Ventiladores, Automatico, Manual, Contador
#from datetime import datetime, timedelta


rs485 = minimalmodbus.Instrument('/dev/ttyUSB0',1)
rs485.serial.baudrate = 115200
rs485.serial.bytesize = 8
rs485.serial.parity = minimalmodbus.serial.PARITY_NONE
rs485.serial.stopbits = 1
rs485.serial.timeout = 2
rs485.debug = False
rs485.address = 2
rs485.mode = minimalmodbus.MODE_RTU
#rs485.close_port_after_each_call = True

channel_layer = get_channel_layer()


@shared_task()
def get_status_buttons():
    ButtonAut34 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[2])
    ButtonMan34 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[2])
    statusButtonAut34 = ButtonAut34.last().estado
    btnMan1Vel = ButtonMan34.filter(nome="buttonMan1Vel34")
    btnMan2Vel = ButtonMan34.filter(nome="buttonMan2Vel35")
    statusButton1VelMan34 = btnMan1Vel.last().estado
    statusButton2VelMan34 = btnMan2Vel.last().estado

    ButtonAut39 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[0])
    ButtonMan39 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[0])
    statusButtonAut39 = ButtonAut39.last().estado
    statusButtonMan39 = ButtonMan39.last().estado

    ButtonAut33 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[1])
    ButtonMan33 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[1])
    statusButtonAut33 = ButtonAut33.last().estado
    statusButtonMan33 = ButtonMan33.last().estado

    ButtonAut36 = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[3])
    ButtonMan36 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[3])
    statusButtonAut36 = ButtonAut36.last().estado
    statusButtonMan36 = ButtonMan36.last().estado
    #print("=D =D")
    #print(ButtonAut34)
    async_to_sync(channel_layer.group_send)(
        'statusButtons', {
            'type': 'send_statusBtn',
            'text_statusButtonAut39': statusButtonAut39,
            'text_statusButtonMan39': statusButtonMan39,
            'text_statusButtonAut33': statusButtonAut33,
            'text_statusButtonMan33': statusButtonMan33,
            'text_statusButtonAut34': statusButtonAut34,
            'text_statusButton1VelMan34': statusButton1VelMan34,
            'text_statusButton2VelMan34': statusButton2VelMan34,
            'text_statusButtonAut36': statusButtonAut36,
            'text_statusButtonMan36': statusButtonMan36,
        }
    )



@shared_task()
def get_joke():
    global contadorInTopics_ON
    global contadorInTopics_OFF
    try:
        Simple_VoltageV1 = rs485.read_long(50520, functioncode=3, signed=False, ) / 100.0  # U32 V/100
        Simple_VoltageV2 = rs485.read_long(50522, functioncode=3, signed=False, ) / 100.0  # U32 V/100
        Simple_VoltageV3 = rs485.read_long(50524, functioncode=3, signed=False, ) / 100.0  # U32 V/100
        Frequency = rs485.read_long(50526, functioncode=3, signed=False) / 1000.0  # U32 Hz/100
        CurrentI1 = rs485.read_long(50528, functioncode=3, signed=False) / 1000.0  # U32 A/1000
        CurrentI2 = rs485.read_long(50530, functioncode=3, signed=False) / 1000.0  # U32 A/1000
        CurrentI3 = rs485.read_long(50532, functioncode=3, signed=False) / 1000.0  # U32 A/1000
        #Sum_Active_Power = rs485.read_long(50536, functioncode=3, signed=True) / 0.1  # S32 W/0.1
        #Sum_Reactive_Power = rs485.read_long(50538, functioncode=3, signed=True) / 0.1  # S32 VAr/0.1
        #Sum_Apparent_Power = rs485.read_long(50540, functioncode=3, signed=False) / 0.1  # U32 VA/0.1
        #Sum_Power_Factor = rs485.read_long(50542, functioncode=3, signed=True) / 1000  # S32 -/1000
        #Active_Power_Phase1 = rs485.read_long(50544, functioncode=3, signed=True) / 0.1  # S32 W/0.1
        #Reactive_Power_Phase1 = rs485.read_long(50550, functioncode=3, signed=True) / 0.1  # S32 var/0.1
        #Apparent_Power_Phase1 = rs485.read_long(50556, functioncode=3, signed=False) / 0.1  # U32 VA/0.1
        #Power_Factor_Phase1 = rs485.read_long(50562, functioncode=3, signed=True) / 1000  # U32 -/1000
        #Active_Energy = rs485.read_long(36868, functioncode=3, signed=False)  # U32 Wh
        Active_Energy1 = rs485.read_long(51202, functioncode=3, signed=False)/ 100.0  # U32 Wh
        realTimeActive_Energy1 = rs485.read_long(50536, functioncode=3, signed=False) / 100.0  # U32 Wh


        #print('Simple Voltage: {0:.2f} Volts'.format(Simple_Voltage))
        #print('Frequency: {:.2f} Hz'.format(Frequency))
        #print('Current: {0:.3f} Amps'.format(Current))
        #print('Sum Active Power: {0:.1f} Watts'.format(Sum_Active_Power))
        #print('Sum Reactive Power: {0:.1f} VAr'.format(Sum_Reactive_Power))
        #print('Sum Apparent Power: {0:.1f} VoltAmps'.format(Sum_Apparent_Power))
        #print('Sum Power Factor: {0:.3f}'.format(Sum_Power_Factor))
        #print('Active Power Phase 1: {0:.1f} Watt'.format(Active_Power_Phase1))
        #print('Reactive Power Phase 1: {0:.1f} Watt'.format(Reactive_Power_Phase1))
        #print('Apparent Power Phase 1: {0:.1f} Watt'.format(Apparent_Power_Phase1))
        #print('Power Factor Phase 1: {0:.1f}'.format(Power_Factor_Phase1))
        #print('Active Energy: {0:.3f} kWh'.format(Active_Energy / 1000.0))
        ##print('Active Energy: {0:.3f} kWh'.format(Active_Energy1))
        print(realTimeActive_Energy1)
        #print('Frequency: {:.2f} Hz'.format(Active_Energy1))
        ventilador_count = Ventiladores.objects.all()[1]
        formatTodayDateNow = getTodayDate()
        rs485Save = Contador(ventilador=ventilador_count, pub_date=formatTodayDateNow , tensaoV1=Simple_VoltageV1,
                             tensaoV2=Simple_VoltageV2, tensaoV3=Simple_VoltageV3, frequencia=Frequency, correnteI1=CurrentI1,
                             correnteI2=CurrentI2, correnteI3=CurrentI3, energia_ativa=Active_Energy1, energia_ativa_realtime=realTimeActive_Energy1)
        rs485Save.save()


    except IOError:
        Simple_VoltageV1 = 0
        Simple_VoltageV2 = 0
        Simple_VoltageV3 = 0
        Frequency = 0
        CurrentI1 = 0
        CurrentI2 = 0
        CurrentI3 = 0
        Active_Energy1 = 0
        realTimeActive_Energy1 = 0
        #Sum_Active_Power = 0
        #Sum_Reactive_Power = 0
        #Sum_Apparent_Power = 0
        #Sum_Power_Factor = 0
        #Active_Power_Phase1 = 0
        #Reactive_Power_Phase1 = 0
        #Apparent_Power_Phase1 = 0
        #Power_Factor_Phase1 = 0
        #Active_Energy = 0

        print("Failed to read from instrument")


    async_to_sync(channel_layer.group_send)(
        'RS485', {
            'type': 'send_jokes',
            'text_Simple_VoltageV1': Simple_VoltageV1,
            'text_Simple_VoltageV2': Simple_VoltageV2,
            'text_Simple_VoltageV3': Simple_VoltageV3,
            'text_Frequency': Frequency,
            'text_CurrentI1': CurrentI1,
            'text_CurrentI2': CurrentI2,
            'text_CurrentI3': CurrentI3,
            'text_Active_Energy': Active_Energy1,
            'text_realTimeActive_Energy' : realTimeActive_Energy1,
        }
    )



def getTodayDate():
    todayDate = datetime.datetime.now()
    formatTodayMinsNow = todayDate.strftime("%Y-%m-%d %H:%M:%S")
    return formatTodayMinsNow
