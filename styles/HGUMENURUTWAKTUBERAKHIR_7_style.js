var size = 0;
var placement = 'point';
function categories_HGUMENURUTWAKTUBERAKHIR_7(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case '0 s.d. 5 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(215,25,28,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '6 s.d. 10 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(232,91,59,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '11 s.d. 15 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(249,157,89,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '16 s.d. 20 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(254,201,128,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '21 s.d. 25 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,237,170,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '26 s.d. 30 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(236,247,185,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '30 s.d. 35 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(199,232,173,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '31 s.d. 35 Tahun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(157,211,166,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case '0':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(100,171,176,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
default:
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(43,131,186,0.698)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_HGUMENURUTWAKTUBERAKHIR_7 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("JANGKA_W");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_HGUMENURUTWAKTUBERAKHIR_7(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
