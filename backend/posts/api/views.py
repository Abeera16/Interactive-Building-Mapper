from rest_framework.decorators import api_view
from rest_framework.response import Response
from posts.models import Building
from .serializers import BuildingSerializer
from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse



@api_view(['GET'])
def get_h12_buildings(request):
    buildings = Building.objects.all()
    serializer = BuildingSerializer(buildings, many=True)
    return Response(serializer.data)

def get_available_locations(request):
    available_locations = Building.objects.filter(name__isnull=True).values('id', 'lat', 'lon')
    return JsonResponse(list(available_locations), safe=False)

@api_view(['POST'])
def add_building(request):
    data = request.data
    try:
        building = Building.objects.get(lat=data['lat'], lon=data['lon'])
        serializer = BuildingSerializer(building, data=data, partial=True)
    except Building.DoesNotExist:
        serializer = BuildingSerializer(data=data)
    
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Building added/updated successfully!", "id": serializer.instance.id}, status=201)
    return Response(serializer.errors, status=400)
        
@api_view(['GET'])
def get_building_by_id(request, osm_id):
    try:
        building = Building.objects.get(osm_id=osm_id)
        serializer = BuildingSerializer(building)
        return Response(serializer.data)
    except Building.DoesNotExist:
        return Response({"error": "Building not found"},status=404)