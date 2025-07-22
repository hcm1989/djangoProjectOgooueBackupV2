from django.db import models

# Create your models here.

class Ventiladores(models.Model):
    nome = models.CharField(max_length=200)
    pub_date = models.DateTimeField('Data de Criação')
    #comutador_automatico = models.IntegerField(null=True)

    def __str__(self):
        return '{}'.format(self.nome)


class sensor(models.Model):
    nome = models.CharField(max_length=200)
    pub_date = models.DateTimeField('Data de Criação')
    #comutador_automatico = models.IntegerField(null=True)

    def __str__(self):
        return '{}'.format(self.nome)


class Prioridade(models.Model):
    ordem = models.OneToOneField(Ventiladores, on_delete=models.CASCADE)

    def __str__(self):
        return '{}'.format(self.ordem)


class Relogios(models.Model):
    nome = models.CharField(max_length=200)
    pub_date_on = models.DateTimeField('date on')
    pub_date_off = models.DateTimeField('date off')
    ventilador = models.ForeignKey(Ventiladores, on_delete=models.CASCADE)

    def __str__(self):
        return f'{self.nome} - {self.ventilador}'


class EntradaAnalogica(models.Model):
    nome_sensor = models.ForeignKey(sensor, on_delete=models.CASCADE, default="")
    ventilador = models.ForeignKey(Ventiladores, on_delete=models.CASCADE, default="")
    nome_destino = models.CharField(max_length=20)
    pub_date = models.DateTimeField('Data de Publicação')
    temperatura = models.FloatField(null=True)
    humidade = models.FloatField(null=True)
    estado = models.BooleanField(null=True)

    def __str__(self):
        return f'{self.nome_sensor} - {self.temperatura}'


class setupSensorTemperatura(models.Model):
    sensor = models.OneToOneField(sensor, on_delete=models.CASCADE)
    pub_date = models.DateTimeField('Data de Publicação')
    temperatura_set_on = models.FloatField(null=True)
    #temperatura_modulo_remoto_set_on = models.FloatField(null=True)

    def __str__(self):
        return f'{self.sensor} - {self.temperatura_set_on}'


class Automatico(models.Model):
    Estados = (
        ('0', 'Desligado'),
        ('1', 'Ligado')
    )
    nome = models.CharField(max_length=20)
    nome_destino = models.CharField(max_length=20, default="")
    ventilador = models.ForeignKey(Ventiladores, on_delete=models.CASCADE)
    pub_date = models.DateTimeField('Data de Publicação')
    estado = models.CharField(max_length=1, choices=Estados)

    def __str__(self):
        return f'{self.nome} - {self.ventilador}'


class Manual(models.Model):
    Estados = (
        ('0', 'Desligado'),
        ('1', 'Ligado')
    )
    nome = models.CharField(max_length=20)
    nome_destino = models.CharField(max_length=20,default="")
    ventilador = models.ForeignKey(Ventiladores, on_delete=models.CASCADE)
    pub_date = models.DateTimeField('Data de Publicação')
    estado = models.CharField(max_length=1, choices=Estados)

    def __str__(self):
        return f'{self.nome} - {self.ventilador}'


class Contador(models.Model):
    ventilador = models.ForeignKey(Ventiladores, on_delete=models.CASCADE)
    pub_date = models.DateTimeField('Data de Publicação')
    tensaoV1 = models.IntegerField(default=0)
    tensaoV2 = models.IntegerField(default=0)
    tensaoV3 = models.IntegerField(default=0)
    frequencia = models.FloatField(default=1.1)
    correnteI1 = models.FloatField(default=1.1)
    correnteI2 = models.FloatField(default=1.1)
    correnteI3 = models.FloatField(default=1.1)
    energia_ativa = models.FloatField(default=1.1)
    energia_ativa_realtime = models.FloatField(default=1.1)

    def __str__(self):
        return f'{self.ventilador} - {self.energia_ativa}'

class SetupContador(models.Model):
    nome_contador = models.OneToOneField(sensor, on_delete=models.CASCADE, default="")
    pub_date = models.DateTimeField('Data de Publicação')
    consumo_set_on = models.FloatField(null=True)

    def __str__(self):
        return f'{self.nome_contador} - {self.consumo_set_on}'

