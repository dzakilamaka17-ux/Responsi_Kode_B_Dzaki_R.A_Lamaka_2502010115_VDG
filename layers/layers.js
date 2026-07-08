var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Kecamatan_SlemanSleman_Kecamatan_1 = new ol.format.GeoJSON();
var features_Kecamatan_SlemanSleman_Kecamatan_1 = format_Kecamatan_SlemanSleman_Kecamatan_1.readFeatures(json_Kecamatan_SlemanSleman_Kecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kecamatan_SlemanSleman_Kecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kecamatan_SlemanSleman_Kecamatan_1.addFeatures(features_Kecamatan_SlemanSleman_Kecamatan_1);
var lyr_Kecamatan_SlemanSleman_Kecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kecamatan_SlemanSleman_Kecamatan_1, 
                style: style_Kecamatan_SlemanSleman_Kecamatan_1,
                popuplayertitle: 'Kecamatan_Sleman — Sleman_Kecamatan',
                interactive: true,
    title: 'Kecamatan_Sleman — Sleman_Kecamatan<br />\
    <img src="styles/legend/Kecamatan_SlemanSleman_Kecamatan_1_0.png" /> 90000 - 140000<br />\
    <img src="styles/legend/Kecamatan_SlemanSleman_Kecamatan_1_1.png" /> 60000 - 90000<br />\
    <img src="styles/legend/Kecamatan_SlemanSleman_Kecamatan_1_2.png" /> 40000 - 60000<br />\
    <img src="styles/legend/Kecamatan_SlemanSleman_Kecamatan_1_3.png" /> 30000 - 40000<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Kecamatan_SlemanSleman_Kecamatan_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Kecamatan_SlemanSleman_Kecamatan_1];
lyr_Kecamatan_SlemanSleman_Kecamatan_1.set('fieldAliases', {'fid': 'fid', 'WADMKC': 'WADMKC', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Laki-laki': 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Laki-laki', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Perempuan': 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Perempuan', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Jumlah': 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Jumlah', });
lyr_Kecamatan_SlemanSleman_Kecamatan_1.set('fieldImages', {'fid': 'TextEdit', 'WADMKC': 'TextEdit', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Laki-laki': 'Range', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Perempuan': 'Range', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Jumlah': 'Range', });
lyr_Kecamatan_SlemanSleman_Kecamatan_1.set('fieldLabels', {'fid': 'inline label - visible with data', 'WADMKC': 'inline label - visible with data', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Laki-laki': 'inline label - visible with data', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Perempuan': 'inline label - visible with data', 'Jumlah Penduduk Menurut Kecamatan dan Jenis Kelamin di Kabupaten Sleman, 2026 — Sheet1_Jumlah': 'inline label - visible with data', });
lyr_Kecamatan_SlemanSleman_Kecamatan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});