Map.addLayer(milan);
var O3 = ee.ImageCollection("COPERNICUS/S5P/OFFL/L3_O3");



var firstImage = O3.first();
var bandNames = firstImage.bandNames();
print("Band names in the first image:", bandNames);

var image = O3.filterBounds(milan)
  .select('O3_column_number_density')
  .filterDate('2020-06-01', '2020-06-30');
  
var collectionSize = image.size();
print("Number of images in the collection:", collectionSize); 

var amount = image.size();
print(amount)

print(image)
var band_viz = {
  min: 0.12,
  max: 0.15,
  palette: ['black', 'blue', 'purple', 'cyan', 'green', 'yellow', 'red']
};

var average_O3= image.reduce(ee.Reducer.mean())
var study_area= average_O3.clip(milan)

Map.addLayer(study_area, band_viz, 'S5P O3');

var chart = ui.Chart.image.series(image, milan, ee.Reducer.mean(), 1113.2, 'system:time_start')
 .setOptions({
 title: ('O3 Concentration(June-Dicemaber 2020)'),
 //vAxis: {title: 'concentration'},
 //hAxis: {title: 'month'},
 });
print(chart);
