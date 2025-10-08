import express from 'express'

const app = express()
const port = 3000

app.use(express.json())
app.use(express.static('public'))

const pick = a => a[Math.floor(Math.random() * a.length)]

app.post("/generate", (req, res) => {
    const data = Array.from({ length: 10 }, () => ({
        name: pick(["Sarrah", "olivia", "Harry", "Martin", "John"]),
        salary: Math.floor(Math.random() * 1000000) + 50000,
        language: pick(["java", "c++", "python", "ruby", "javaScript"]),
        city: pick(["New York", "Delhi", "China", "Japan", "America"]),
        isManager: Math.random() < 0.5,
    }))
    res.json(data);
});


app.listen(port, '0.0.0.0', () => {
    console.log(`Example app listening on port ${port}`)
    console.log(`Access from phone: http://[YOUR-IP]:${port}`)
})
