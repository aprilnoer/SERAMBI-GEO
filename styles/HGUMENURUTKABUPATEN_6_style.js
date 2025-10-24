var size = 0;
var placement = 'point';
function categories_HGUMENURUTKABUPATEN_6(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'Batang Hari':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(48,18,59,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Bungo':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(70,98,216,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Kerinci':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(53,171,248,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Merangin':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(27,229,181,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Muaro Jambi':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(116,254,93,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Sarolangun':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(201,239,52,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Tanjung Jabung Barat':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(251,185,56,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Tanjung Jabung Timur':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(245,105,24,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Tebo':
                    return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(201,41,3,0.6990000000000001)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_HGUMENURUTKABUPATEN_6 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("KAB");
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
    
    var style = categories_HGUMENURUTKABUPATEN_6(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
