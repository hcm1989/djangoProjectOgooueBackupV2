from django.urls import path

from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('base', views.base),
    path('quadro', views.quadro),
    path('fracao', views.fracao),
    path('ventiladores', views.ventiladores),
    path('historico', views.historico)
]