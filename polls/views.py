import datetime
from django.shortcuts import render
from .models import Automatico, Manual, Ventiladores, Contador
from django.http import HttpResponse
from polls1.models import SensorDigital,SaidaDigital
from django.db.models import Max, Sum, Min
text_message = 'Hello World!'
from django.db.models.query import EmptyQuerySet
# Create your views here.
def home(request):
    return render(request,'index.html')

def base(request):
    return render(request, 'base.html')

def quadro(request):
    return render(request, 'quadro.html')

def fracao(request):
    return render(request, 'fracao.html')

def ventiladores(request):
    ButtonAut39  = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[0])
    ButtonMan39 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[0])

    ButtonAut33  = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[1])
    ButtonMan33 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[1])

    ButtonAut34  = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[2])
    ButtonMan34 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[2])
    btnMan1Vel = ButtonMan34.filter(nome="buttonMan1Vel34")
    btnMan2Vel = ButtonMan34.filter(nome="buttonMan2Vel35")

    lastStatusButtonAut39 = ButtonAut39.last().estado
    lastStatusButtonMan39 = ButtonMan39.last().estado

    lastStatusButtonAut33 = ButtonAut33.last().estado
    lastStatusButtonMan33 = ButtonMan33.last().estado

    lastStatusButtonAut34 = ButtonAut34.last().estado
    lastStatusButton1VelMan34 = btnMan1Vel.last().estado
    lastStatusButton2VelMan34 = btnMan2Vel.last().estado


    context = {
        "lastStatusButtonAut39": lastStatusButtonAut39,
        "lastStatusButtonMan39": lastStatusButtonMan39,
        "lastStatusButtonAut33": lastStatusButtonAut33,
        "lastStatusButtonMan33": lastStatusButtonMan33,
        "lastStatusButtonAut34": lastStatusButtonAut34,
        "lastStatusButton1VelMan34": lastStatusButton1VelMan34,
        "lastStatusButton2VelMan34": lastStatusButton2VelMan34,
    }
    #print(context)
    return render(request, 'ventiladores.html',context)


def historico(request):
    ButtonAut39  = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[0])
    lastDatabtnAut39ON = ButtonAut39.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastDatabtnAut39OFF = ButtonAut39.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalbtnAut39 = ButtonAut39.all().count()

    ButtonMan39 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[0])
    totalbtnMan39 = ButtonMan39.all().count()
    lastDatabtnMan39ON = ButtonMan39.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastDatabtnMan39OFF = ButtonMan39.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")

    lastStatus6 = SensorDigital.objects.filter(nome_destino="outTopic6")
    lastStatus6_ON = lastStatus6.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastStatus6_OFF = lastStatus6.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalAvaria6 = SensorDigital.objects.filter(nome_destino="outTopic6").count()
    #print(lastStatus6)

    saida39LastOn = SaidaDigital.objects.filter(nome_destino="outTopic39")
    lastDatabtnOut39_ON = saida39LastOn.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastDatabtnOut39_OFF = saida39LastOn.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalsaida39 = SaidaDigital.objects.filter(nome_destino="outTopic39").count()


    lastStatusAvaria7 = SensorDigital.objects.filter(nome_destino="outTopic7")
    lastStatusAvaria7_ON = lastStatusAvaria7.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastStatusAvaria7_OFF = lastStatusAvaria7.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalAvaria7 = SensorDigital.objects.filter(nome_destino="outTopic7").count()

    thetime0 = datetime.datetime.now() - datetime.timedelta(hours=24)
    thetime1 = datetime.datetime.now()
    countUTA = Contador.objects.filter(pub_date__range=(thetime0, thetime1))

    #a = isinstance(countUTA.none(), EmptyQuerySet)

    if (countUTA):
        print("=D")
        valueCountUTAlast = countUTA.last().energia_ativa
        valueCountUTAfirst = countUTA.first().energia_ativa
        totalConsumer = valueCountUTAlast - valueCountUTAfirst

        totalcorrenteUTAI1 = countUTA.aggregate(TotacorrenteI1=Sum('correnteI1'))
        totalcorrenteUTAI2 = countUTA.aggregate(TotacorrenteI2=Sum('correnteI2'))
        totalcorrenteUTAI3 = countUTA.aggregate(TotacorrenteI3=Sum('correnteI3'))

    else:
        totalConsumer = 0
        totalcorrenteUTAI1 = 0
        totalcorrenteUTAI2 = 0
        totalcorrenteUTAI3 = 0



#Unidade exterior 1
    ButtonAut33  = Automatico.objects.filter(ventilador=Ventiladores.objects.all()[1])
    lastDatabtnAut33ON = ButtonAut33.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastDatabtnAut33OFF = ButtonAut33.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalbtnAut33 = ButtonAut33.all().count()

    ButtonMan33 = Manual.objects.filter(ventilador=Ventiladores.objects.all()[1])
    lastDatabtnMan33ON = ButtonMan33.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastDatabtnMan33OFF = ButtonMan33.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalbtnMan33 = ButtonMan33.all().count()


    saida33LastOn = SaidaDigital.objects.filter(nome_destino="outTopic33")
    lastDatabtnOut33_ON = saida33LastOn.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastDatabtnOut33_OFF = saida33LastOn.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalsaida33 = SaidaDigital.objects.filter(nome_destino="outTopic33").count()

    lastStatusAvaria8 = SensorDigital.objects.filter(nome_destino="outTopic8")
    lastStatusAvaria8_ON = lastStatusAvaria8.filter(estado=1).last().pub_date.strftime("%H:%M %Y-%m-%d")
    lastStatusAvaria8_OFF = lastStatusAvaria8.filter(estado=0).last().pub_date.strftime("%H:%M %Y-%m-%d")
    totalAvaria8 = SensorDigital.objects.filter(nome_destino="outTopic8").count()

    sensor = SensorDigital.objects.filter(pub_date__range=(thetime0, thetime1))

    if (sensor):
        sensorPorta9_24H = sensor.filter(nome_destino="outTopic9").count()
        sensorjanela13_24H = sensor.filter(nome_destino="outTopic13").count()


    else:
        sensorPorta9_24H = 0
        sensorjanela13_24H = 0




    counts = Contador.objects.filter(pub_date__range=(thetime0, thetime1))
    for count in counts:
        '{{ count.energia_ativa }}'
        #print(count.energia_ativa)

    contextHistorico = {
        "counts": counts,
        "lastDatabtnMan39ON" : lastDatabtnMan39ON,
        "totalbtnMan39" : totalbtnMan39,
        "lastDatabtnMan39OFF" : lastDatabtnMan39OFF,
        "lastDatabtnAut39ON" : lastDatabtnAut39ON,
        "lastDatabtnAut39OFF" : lastDatabtnAut39OFF,
        "totalbtnAut39" : totalbtnAut39,
        "lastStatus6_ON" : lastStatus6_ON,
        "lastStatus6_OFF": lastStatus6_OFF,
        "totalAvaria6" : totalAvaria6,
        "lastStatusAvaria7_ON" : lastStatusAvaria7_ON,
        "lastStatusAvaria7_OFF" : lastStatusAvaria7_OFF,
        "totalAvaria7" : totalAvaria7,
        "totalConsumer" : totalConsumer,
        "totalcorrenteUTAI1" : totalcorrenteUTAI1,
        "totalcorrenteUTAI2" : totalcorrenteUTAI2,
        "totalcorrenteUTAI3": totalcorrenteUTAI3,
        "totalsaida39" : totalsaida39,
        "lastDatabtnOut39_ON" : lastDatabtnOut39_ON,
        "lastDatabtnOut39_OFF" : lastDatabtnOut39_OFF,
        "lastDatabtnAut33ON" : lastDatabtnAut33ON,
        "lastDatabtnAut33OFF" : lastDatabtnAut33OFF,
        "totalbtnAut33" : totalbtnAut33,
        "lastDatabtnMan33ON" : lastDatabtnMan33ON,
        "lastDatabtnMan33OFF" : lastDatabtnMan33OFF,
        "totalbtnMan33" : totalbtnMan33,
        "lastDatabtnOut33_ON": lastDatabtnOut33_ON,
        "lastDatabtnOut33_OFF" : lastDatabtnOut33_OFF,
        "totalsaida33" : totalsaida33,
        "lastStatusAvaria8_ON" :lastStatusAvaria8_ON,
        "lastStatusAvaria8_OFF" : lastStatusAvaria8_OFF,
        "totalAvaria8" : totalAvaria8,
        "sensorPorta9_24H" : sensorPorta9_24H,
        "sensorjanela13_24H" : sensorjanela13_24H,






    }

    return render(request, 'historico.html', contextHistorico)