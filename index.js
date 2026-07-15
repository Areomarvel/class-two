const express = require("express");
const app = express();
const port = 4966
const worldcup = [
    { 
        Country: "Nigeria", 
        Player: "osihmhen",
        Coach: "Eguavoen"
    },
    { 
        Country: "France", 
        Player: "Kylian Mbappe",
        Coach: "Didier Deschamps"
    },
    {
        Country: "Brazil",
        Player: "Neymar",
        Coach: "Tite"
    },
    {
        Country: "Argentina",
        Player: "Lionel Messi",
        Coach: "Lionel Scaloni"
    },
    {
        Country: "Germany",
        Player: "Manuel Neuer",
        Coach: "Joachim Löw"
    },
    {
        Country: "Spain",
        Player: "Sergio Ramos",
        Coach: "Luis Enrique"
    },
    {
        Country: "Netherlands",
        Player: "Arjen Robben",
        Coach: "Louis van Gaal"
    },
    {
        Country: "Portugal",
        Player: "Bruno Fernandes",
        Coach: "Fernando Santos"
    },
    {
        Country: "Uruguay",
        Player: "Luis Suárez",
        Coach: "Óscar Tabárez"
    },
    {
        Country: "Mexico",
        Player: "Hirving Lozano",
        Coach: "Jorge Sampaoli"
    },
    {
        Country: "Belgium",
        Player: "Kevin De Bruyne",
        Coach: "Roberto Martínez"
    },
    {
        Country: "Croatia",
        Player: "Luka Modrić",
        Coach: "Zlatko Dalić"
    },
    {
        Country: "Denmark",
        Player: "Kasper Schmeichel",
        Coach: "Age Hareide"
    },
    {
        Country: "Sweden",
        Player: "Zlatan Ibrahimović",
        Coach: "Janne Andersson"
    },
    {
        Country: "Switzerland",
        Player: "Xherdan Shaqiri",
        Coach: "Vladimir Petković"
    },
    {
        Country: "Poland",
        Player: "Robert Lewandowski",
        Coach: "Czesław Michniewicz"
    },
    {
        Country: "Colombia",
        Player: "James Rodríguez",
        Coach: "Reinaldo Rueda"
    },
    {
        Country: "Chile",
        Player: "Alexis Sánchez",
        Coach: "Reinaldo Rueda"
    },
    {
        Country: "Peru",
        Player: "Paolo Guerrero",
        Coach: "Ricardo Gareca"
    },
    {
        Country: "Japan",
        Player: "Takumi Minamino",
        Coach: "Hajime Moriyasu"
    },
    {
        Country: "South Korea",
        Player: "Son Heung-min",
        Coach: "Choi Kang-hee"
    }


];





app.get("/", (req, res) => {
    res.send("Welcome to backend class");
    console.log('marvellous');
    
});
app.get("/worldcup", (req, res) => {
    res.send(worldcup);
});
app.get("/hurray", (req, res) => {
    res.send("I built my first API");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

