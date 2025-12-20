Map.addLayer(milan)
var date_1 = '2020-04-01'
var date_2= '2020-08-28'
var collection = ee.ImageCollection('COPERNICUS/S5P/OFFL/L3_CO')
     .filterBounds(milan)
     .filterDate(date_1, date_2)
     .select('CO_column_number_density')
     .map(function(a){
       return a.set('month', ee.Image(a).date().get('month'))
     });
Map.addLayer(collection.mean().clip(milan))
//print(collection)

var months = ee.List(collection.aggregate_array('month')).distinct()
//print(months)

var mc = months.map(function(x){
  return collection.filterMetadata('month', 'equals', x).mean().set('month',x)
});

var band_viz = {
  min: 0,
  max: 0.05,
  palette: ['black', 'blue', 'purple', 'cyan', 'green', 'yellow', 'red']
};

Map.addLayer(collection.mean().clip(milan), band_viz, 'S5P CO');

var finel_Image = ee.ImageCollection.fromImages(mc)
var chart = ui.Chart.image.series(finel_Image, milan, ee.Reducer.mean(), 1113.2, 'month')
.setOptions({
  title: 'CO Concentration',
  vAxis: {title: 'concentration'},
  hAxis: {title: 'month'},
})
print(chart)






