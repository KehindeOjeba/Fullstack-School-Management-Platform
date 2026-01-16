import express from "express";

const app = express();
const port = 3000;

const router = express.Router();

app.use(express.json());

let cars = [
    {id: 1, make: 'Toyota', year: 2021, price: 6000},
    {id: 2, make: 'Benz', year: 1998, price: 9000},
    {id: 3, make: 'Telsa', year: 2007, price: 400},
]

app.get('/', (req, res) => {
    res.send('helooooooo from here')
});

router.get('/', (req, res) => {
    res.json(cars);
})
router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const car = cars.find((car) => car.id === id);
    if (!car) return res.status(404).send('Car not found')
    res.json(car);
})

//update
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const car = cars.find((car) => car.id === id);
    if (!car) return res.status(404).send('here')
    res.json(car);
})

app.use('/api/v1/cars', router)
app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));

