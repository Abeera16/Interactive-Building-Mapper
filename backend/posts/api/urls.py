from django.urls import path
from .views import get_h12_buildings, get_building_by_id, get_available_locations, add_building

urlpatterns = [
    path('buildings/', get_h12_buildings, name='get_h12_buildings'),
    path('buildings/<int:osm_id>/', get_building_by_id, name='get_building_by_id'),
    path('available-locations/', get_available_locations, name='available_locations'),
    path('buildings/add/', add_building, name='add_building'),  # Fix the URL
]
