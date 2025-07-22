#from django.urls import path
#from .consumer import JokesConsumer

from django.urls import re_path
from .import consumer

#ws_urlpatterns = [
#    path('ws/rs485/',JokesConsumer.as_asgi())
#]
websocket_urlpatterns = [
    re_path(r'ws/socket-server/',consumer.EchoConsumer.as_asgi()),
    re_path(r'ws/socket_rs485/',consumer.JokesConsumer.as_asgi())
]