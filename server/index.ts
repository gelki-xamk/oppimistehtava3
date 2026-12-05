import express from "express";
import type { Request, Response, NextFunction } from "express";
import cors from "cors";

import apiHenkilotRouter from "./routes/apiHenkilot.js";
import apiAuthRouter from "./routes/apiAuth.js";
import virhekasittelija, { Virhe } from "./errors/virhekasittelija.js";

const app: express.Application = express();

const portti: number = 3103;

app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req: Request, res: Response) => {
    res.json({
        viesti: "Henkilöstöhakemiston palvelin toimii"
    });
});

app.use("/api/henkilot", apiHenkilotRouter);
app.use("/api/auth", apiAuthRouter);

// Tuntemattomien reittien käsittely
app.use((req: Request, res: Response, next: NextFunction) => {
    next(new Virhe(404, "Virheellinen reitti"));
});

// Keskitetty virheenkäsittely
app.use(virhekasittelija);

app.listen(portti, () => {
    console.log(`Palvelin käynnistyi porttiin ${portti}`);
});