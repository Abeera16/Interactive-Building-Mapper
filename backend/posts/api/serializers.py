from rest_framework import serializers
from posts.models import Building

class BuildingSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Building
        fields = '__all__' 