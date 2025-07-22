from django.contrib import admin

from .models import Ventiladores,Relogios,Prioridade, EntradaAnalogica,Automatico, Manual, setupSensorTemperatura, \
    Contador, sensor, SetupContador

# Register your models here.
admin.site.register(Ventiladores),
admin.site.register(sensor),
admin.site.register(Automatico),
admin.site.register(Manual),
admin.site.register(Relogios),
admin.site.register(Prioridade),
admin.site.register(EntradaAnalogica),
admin.site.register(setupSensorTemperatura),
admin.site.register(Contador),
admin.site.register(SetupContador),