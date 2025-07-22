from django.contrib import admin

# Register your models here.
from polls1.models import SensorDigital, SaidaDigital

admin.site.register(SensorDigital),
admin.site.register(SaidaDigital),