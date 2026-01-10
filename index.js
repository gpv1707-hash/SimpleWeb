var express = require('express');
var app = express();
var path = require('path');

app.use(express.static('public'));

app.get('/', function(req, res){
    res.sendFile(path.join(__dirname,'index_SW.html'));
})

app.listen(5000, function(){
    console.log('7. listening on port 5000');
});
