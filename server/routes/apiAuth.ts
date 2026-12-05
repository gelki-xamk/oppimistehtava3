import express from "express";
import type { Request, Response } from "express";
import { createHash } from "node:crypto";
import jwt from "jsonwebtoken";
import "dotenv/config";

import { prisma } from "../lib/prisma.js";
import { Virhe } from "../errors/virhekasittelija.js";

const apiAuthRouter: express.Router = express.Router();

apiAuthRouter.post("/login", async (req: Request, res: Response) => {

    const { tunnus, salasana } = req.body ?? {};

    if (
        typeof tunnus !== "string" ||
        typeof salasana !== "string" ||
        !tunnus.trim() ||
        !salasana
    ) {
        throw new Virhe(400, "Anna käyttäjätunnus ja salasana");
    }

    const kayttaja = await prisma.kayttaja.findUnique({
        where: {
            tunnus: tunnus
        }
    });

    const salasanaHash = createHash("sha256")
        .update(salasana)
        .digest("hex");

    if (!kayttaja || kayttaja.salasana !== salasanaHash) {
        throw new Virhe(401, "Virheellinen käyttäjätunnus tai salasana");
    }

    const salaisuus = process.env.JWT_SALAISUUS;

    if (!salaisuus) {
        throw new Virhe(500, "Palvelimen asetuksissa on virhe");
    }

    const token = jwt.sign(
        {
            id: kayttaja.id,
            tunnus: kayttaja.tunnus
        },
        salaisuus,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    );

    res.json({
        token: token
    });
});

export default apiAuthRouter;