from django.db import models

class Building(models.Model):
    name = models.CharField(max_length=255)
    osm_id = models.CharField(max_length=50) 
    lat = models.FloatField(db_column="lat")  # Keep original column name
    lon = models.FloatField(db_column="lon")  # Keep original column name
    height = models.FloatField(null=True, blank=True)
    color = models.CharField(max_length=50, null=True, blank=True)


    def __str__(self):
        return self.name or f"Building {self.osm_id}"
    

    class Meta:
        db_table = 'buildings' 
