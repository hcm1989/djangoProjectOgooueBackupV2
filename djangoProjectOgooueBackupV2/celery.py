import os
from celery import Celery

os.environ.setdefault('DJANGO_SETTINGS_MODULE','djangoProjectOgooueBackupV2.settings')

app = Celery('djangoProjectOgoouev1')

app.config_from_object('django.conf:settings', namespace='CELERY')

app.conf.beat_schedule = {

    'get_joke_5s':{
    'task':'polls.tasks.get_joke',
    'schedule':10.0
    },

    'get_joke_2s': {
        'task': 'polls.tasks.get_status_buttons',
        'schedule': 1.0
    },



    'mqtt_temp_30s': {
        'task': 'polls1.tasks.get_mqtt_tempeture',
        'schedule': 50.0
     },

    'mqtt_temp_25s': {
        'task': 'polls1.tasks.get_mqtt_tempeture_saveBD',
        'schedule': 40.0
    },

    #'mqtt_temp_15s': {
    #    'task': 'polls1.tasks.get_mqtt_tempeture_fracao',
    #    'schedule': 4.0
    #}


    #'mqtt_1s_btn39': {
    #    'task': 'polls.tasks.get_aut_btn39',
    #    'schedule': 3.0
    #},

    #'mqtt_1s_btn33': {
    #    'task': 'polls.tasks.get_aut_btn33',
    #    'schedule': 3.2
    #},



    #'mqtt_1s_btn35': {
    #    'task': 'polls.tasks.get_aut_btn35',
    #    'schedule': 4.0
    #},

    #'mqtt_1s': {
    #    'task': 'polls.tasks.get_aut',
    #    'schedule': 3.4
    #},

    #'mqtt_1s_CDI': {
    #    'task': 'polls.tasks.get_CDI',
    #    'schedule': 3
    #},

}

app.autodiscover_tasks()

#app.conf.timezone = 'Europe/Lisbon'