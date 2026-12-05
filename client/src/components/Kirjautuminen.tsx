import { useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    DialogContentText,
    TextField,
    Button,
    Alert
} from "@mui/material";

interface Props {
    auki: boolean;
    sulje: () => void;
    onnistunutKirjautuminen: (token: string) => Promise<void>;
}

const LOGIN_URL = "http://localhost:3103/api/auth/login";

function Kirjautuminen(props: Props) {

    const [tunnus, setTunnus] = useState<string>("");
    const [salasana, setSalasana] = useState<string>("");
    const [virhe, setVirhe] = useState<string>("");
    const [ladataan, setLadataan] = useState<boolean>(false);

    const kirjaudu = async (): Promise<void> => {

        setVirhe("");

        if (!tunnus.trim() || !salasana) {
            setVirhe("Anna käyttäjätunnus ja salasana.");
            return;
        }

        setLadataan(true);

        try {

            const vastaus = await fetch(LOGIN_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tunnus: tunnus,
                    salasana: salasana
                })
            });

            if (vastaus.ok) {

                const data = await vastaus.json();

                setTunnus("");
                setSalasana("");

                await props.onnistunutKirjautuminen(data.token);

            } else if (vastaus.status === 401) {

                setVirhe("Virheellinen käyttäjätunnus tai salasana.");

            } else {

                setVirhe("Kirjautuminen epäonnistui.");

            }

        } catch {

            setVirhe("Palvelimeen ei saada yhteyttä.");

        } finally {

            setLadataan(false);

        }
    };

    const suljeDialogi = () => {

        setTunnus("");
        setSalasana("");
        setVirhe("");

        props.sulje();
    };

    return (

        <Dialog
            open={props.auki}
            onClose={ladataan ? undefined : suljeDialogi}
            fullWidth
            maxWidth="xs"
        >

            <DialogTitle>Kirjautuminen</DialogTitle>

            {/* MUUTOS 1: Kirjautumislomakkeen aloitus */}

            <form onSubmit={(e) => {
                e.preventDefault();

                if (!ladataan) {
                    void kirjaudu();
                }
            }}>

                <DialogContent>

                    <DialogContentText sx={{ mb: 2 }}>
                        Kirjaudu sisään nähdäksesi henkilön yhteystiedot.
                    </DialogContentText>

                    {virhe && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {virhe}
                        </Alert>
                    )}

                    <TextField
                        label="Käyttäjätunnus"
                        fullWidth
                        margin="normal"
                        value={tunnus}
                        onChange={(e) => setTunnus(e.target.value)}
                        autoComplete="username"
                        autoFocus
                    />

                    <TextField
                        label="Salasana"
                        type="password"
                        fullWidth
                        margin="normal"
                        value={salasana}
                        onChange={(e) => setSalasana(e.target.value)}
                        autoComplete="current-password"
                    />

                </DialogContent>

                <DialogActions>

                    {/* MUUTOS 2: Peruuta-painikkeen tyyppi */}

                    <Button
                        type="button"
                        onClick={suljeDialogi}
                        disabled={ladataan}
                    >
                        Peruuta
                    </Button>

                    {/* MUUTOS 3: Kirjautumispainikkeen tyyppi */}

                    <Button
                        variant="contained"
                        type="submit"
                        disabled={ladataan}
                    >
                        {ladataan ? "Kirjaudutaan..." : "Kirjaudu"}
                    </Button>

                </DialogActions>

            {/* MUUTOS 4: Kirjautumislomakkeen sulkeminen */}

            </form>

        </Dialog>

    );
}

export default Kirjautuminen;