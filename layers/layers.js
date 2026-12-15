var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleRoad_1 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Amenities_2 = new ol.format.GeoJSON();
var features_Amenities_2 = format_Amenities_2.readFeatures(json_Amenities_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Amenities_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Amenities_2.addFeatures(features_Amenities_2);
var lyr_Amenities_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Amenities_2, 
                style: style_Amenities_2,
                popuplayertitle: 'Amenities',
                interactive: true,
                title: '<img src="styles/legend/Amenities_2.png" /> Amenities'
            });
var format_ParkLocations_3 = new ol.format.GeoJSON();
var features_ParkLocations_3 = format_ParkLocations_3.readFeatures(json_ParkLocations_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ParkLocations_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParkLocations_3.addFeatures(features_ParkLocations_3);
var lyr_ParkLocations_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParkLocations_3, 
                style: style_ParkLocations_3,
                popuplayertitle: 'Park Locations',
                interactive: true,
                title: '<img src="styles/legend/ParkLocations_3.png" /> Park Locations'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleRoad_1.setVisible(true);lyr_Amenities_2.setVisible(true);lyr_ParkLocations_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleRoad_1,lyr_Amenities_2,lyr_ParkLocations_3];
lyr_Amenities_2.set('fieldAliases', {'id': 'id', 'Title': 'Title', 'Reserve': 'Reserve', });
lyr_ParkLocations_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Address': 'Address', 'Link': 'Link', 'Reserve': 'Reserve', });
lyr_Amenities_2.set('fieldImages', {'id': 'TextEdit', 'Title': 'TextEdit', 'Reserve': 'TextEdit', });
lyr_ParkLocations_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'Address': 'TextEdit', 'Link': 'TextEdit', 'Reserve': 'TextEdit', });
lyr_Amenities_2.set('fieldLabels', {'id': 'hidden field', 'Title': 'no label', 'Reserve': 'header label - always visible', });
lyr_ParkLocations_3.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'Address': 'header label - always visible', 'Link': 'no label', 'Reserve': 'header label - visible with data', });
lyr_ParkLocations_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});