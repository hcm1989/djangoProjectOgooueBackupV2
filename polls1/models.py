from django.db import models

# Create your models here.
from polls.models import Ventiladores


class SensorDigital(models.Model):
    Estados = (
        ('0', 'Desligado'),
        ('1', 'Ligado')
    )
    nome = models.CharField(max_length=200)
    nome_destino = models.CharField(max_length=20)
    ventilador = models.ForeignKey(Ventiladores, on_delete=models.CASCADE)
    pub_date = models.DateTimeField('Data de Publicação')
    estado = models.CharField(max_length=1, choices=Estados)

    def __str__(self):
        return f'{self.nome_destino} - {self.nome} - {self.ventilador}'

class SaidaDigital(models.Model):
    Estados = (
        ('0', 'Desligado'),
        ('1', 'Ligado')
    )
    nome = models.CharField(max_length=200)
    nome_destino = models.CharField(max_length=20)
    ventilador = models.ForeignKey(Ventiladores, on_delete=models.CASCADE)
    pub_date = models.DateTimeField('Data de Publicação')
    estado = models.CharField(max_length=1, choices=Estados)

    def __str__(self):
        return f'{self.nome_destino} - {self.nome} - {self.ventilador}'