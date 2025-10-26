var express = require("express")
var bodyParser = require("body-parser")
var mongoose = require("mongoose")

const app = express()
app.use(bodyParser.json())
app.use(express.static('files'))
app.use(bodyParser.urlencoded({
    extended: true
}))

mongoose.connect('mongodb+srv://priyanichourey2903:rLUk7Fw8fZdly8oD@cluster0.y1weq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log("Connected to MongoDB database 'moneytrack'");
})
.catch(err => {
    console.error("Error connecting to MongoDB:", err);
});
var db = mongoose.connection
app.post("/add",(req,res)=>
{
    var category_select = req.body.category_select
    var amount_input = req.body.amount_input
    var info = req.body.category_info
    var date = req.body.date

    var data={
        "Category": category_select,
        "Amount" : amount_input,
        "Information" : info,
        "Data" : date

    }
    db.collection('users').insertOne(data, (err,collection) =>
    {
     if(err)
     {
        throw err;

     }
     //console.log("Record Inserted ")//
     
        })
})
app.get("/",(req,res)=>
{
    res.set({
        "Allow-access":`""`

    })
    return res.redirect('first.html')

}).listen(2000)

console.log("Port visible")
