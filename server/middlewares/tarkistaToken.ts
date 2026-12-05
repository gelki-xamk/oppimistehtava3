import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

import { Virhe } from "../errors/virhekasittelija.js";

const tarkistaToken = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        throw new Virhe(401, "Token puuttuu");
    }

    const token = authorization.slice(7);

    const salaisuus = process.env.JWT_SALAISUUS;

    if (!salaisuus) {
        throw new Virhe(500, "Palvelimen asetuksissa on virhe");
    }

    try {

        jwt.verify(token, salaisuus, {
            algorithms: ["HS256"]
        });

    } catch {

        throw new Virhe(401, "Virheellinen tai vanhentunut token");

    }

    next();
};

export default tarkistaToken;