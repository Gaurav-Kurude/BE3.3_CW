const express = require('express');
const app = express();

app.use(express.json());

const cars = [
    {id:1, make: "Toyota", model: "Camry", year: 2020},
    {id:2, make: "Honda", model: "Civic", year: 2021},
    {id:3, make: "Ford", model: "Mustang", year: 2022},
    {id:4, make: "Chevrolet", model: "Corvette", year: 2023},
    {id:5, make: "Tesla", model: "Model 3", year: 2021},
    {id:6, make: "BMW", model: "X5", year: 2023},
    {id:7, make: "Mercedes-Benz", model: "C-Class", year: 2021},
    {id:8, make: "Audi", model: "A4", year: 2022},
    {id:9, make: "Volkswagen", model: "Golf", year: 2022},
    {id:10, make: "Audi", model: "A4", year: 2022},
    {id:11, make: "lexus", model: "RX", year: 2023},
    {id:12, make: "Hyundai", model: "Tucson", year: 2021},
    {id:13, make: "Kia", model: "Seltos", year: 2022},
    {id:14, make: "Mazda", model: "CX-5", year: 2023},
    {id:15, make: "Subaru", model: "Outback", year: 2021}
]

app.get("/", (req, res)=> {
    res.send("Hello, Express!");
});

app.post("/cars", (req, res) => {
    const newCar = req.body;

    if(!newCar.make || !newCar.model || !newCar.year){
        res.status(400).json({error: "Make, Model and Year are required fields"});
    } else {
        cars.push(newCar);
        res.status(201).json({message: "Car added successfully", car: newCar});
    }
})

app.get("/cars", (req, res) => {
    res.send(cars);
});

app.delete("/cars/:id", (req, res) => {
    const carId = req.params.id;

    const index = cars.findIndex((car) => car.id == carId);
    
    if(index === -1){
        res.status(404).json({error: "Car not found"});
    } else {
        cars.splice(index, 1);
        res.status(200).json({message: "Car deleted successfully"});
    }
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});