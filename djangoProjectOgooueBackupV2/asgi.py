"""
ASGI config for djangoProjectOgoouev1 project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/3.0/howto/deployment/asgi/
"""

import os

from polls.consumer import JokesConsumer, EchoConsumer
from polls1.consumer import MqttConsumer
#import polls.consumers
from django.conf.urls import url
from django.core.asgi import get_asgi_application
from channels.auth import AuthMiddlewareStack
from channels.routing import ProtocolTypeRouter,URLRouter,ChannelNameRouter
#from polls.routing import ws_urlpatterns
import polls.routing

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'djangoProjectOgooueBackupV2.settings')

application = ProtocolTypeRouter({
    'http':get_asgi_application(),
    #'websocket':AuthMiddlewareStack(URLRouter(ws_urlpatterns))
    #'websocket':AuthMiddlewareStack(URLRouter(polls.routing.websocket_urlpatterns))
    "websocket": AuthMiddlewareStack(
            URLRouter([
                url(r"^ws/socket-server/$", EchoConsumer.as_asgi()),
                url(r"^ws/socket_rs485/$", JokesConsumer.as_asgi()),
            ])
    ),
    "channel": ChannelNameRouter({
        "mqtt": MqttConsumer.as_asgi(),
    }),

})