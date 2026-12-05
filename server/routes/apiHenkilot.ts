import express from "express";
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { Virhe } from "../errors/virhekasittelija.js";
import tarkistaToken from "../middlewares/tarkistaToken.js";

const apiHenkilotRouter: express.Router = express.Router();

// Kaikkien henkilöiden perustietojen hakeminen
apiHenkilotRouter.get("/", async (req: Request, res: Response) => {

    const henkilot = await prisma.henkilo.findMany({
        select: {
            id: true,
            etunimi: true,
            sukunimi: true,
            titteli: true,
            kuva: true
        },
        orderBy: {
            id: "asc"
        }
    });

    if (henkilot.length === 0) {
        throw new Virhe(404, "Henkilötietoja ei löytynyt");
    }

    res.json(henkilot);
});

// Yksittäisen henkilön tarkempien tietojen hakeminen
apiHenkilotRouter.get("/:id", tarkistaToken, async (req: Request, res: Response) => {

    const id: number = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw new Virhe(400, "Virheellinen henkilön tunniste");
    }

    const henkilo = await prisma.henkilo.findUnique({
        where: {
            id: id
        }
    });

    if (!henkilo) {
        throw new Virhe(404, "Henkilöä ei löytynyt");
    }

    res.json(henkilo);
});

export default apiHenkilotRouter;