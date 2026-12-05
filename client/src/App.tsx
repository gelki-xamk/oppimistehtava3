import { useState, useEffect } from "react";

import {
    Container,
    Typography,
    Paper,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Alert,
    CircularProgress,
    Box,
    AppBar,
    Toolbar,
    Button
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import Kirjautuminen from "./components/Kirjautuminen";
import Henkilotiedot from "./components/Henkilotiedot";

import type { Henkilo, HenkiloTiedot, ApiData } from "./tyypit";

const API_URL = "http://localhost:3103/api/henkilot";
const KUVA_URL = "http://localhost:3103/img";

function App() {

    const [apiData, setApiData] = useState<ApiData>({
        henkilot: [],
        virhe: "",
        haettu: false
    });

    const [token, setToken] = useState<string>(
        localStorage.getItem("token") || ""
    );

    const [kirjautuminenAuki, setKirjautuminenAuki] =
        useState<boolean>(false);

    const [valittuId, setValittuId] =
        useState<number | null>(null);

    const [valittuHenkilo, setValittuHenkilo] =
        useState<HenkiloTiedot | null>(null);

    const [henkiloVirhe, setHenkiloVirhe] =
        useState<string>("");

    const [haetaanHenkiloa, setHaetaanHenkiloa] =
        useState<boolean>(false);


    // Kaikkien henkilöiden perustietojen hakeminen

    const haeHenkilot = async (): Promise<void> => {

        setApiData({
            henkilot: [],
            virhe: "",
            haettu: false
        });

        try {

            const vastaus = await fetch(API_URL);

            if (vastaus.status === 200) {

                const henkilot: Henkilo[] = await vastaus.json();

                setApiData({
                    henkilot: henkilot,
                    virhe: "",
                    haettu: true
                });

            } else if (vastaus.status === 404) {

                setApiData({
                    henkilot: [],
                    virhe: "Henkilötietoja ei löytynyt.",
                    haettu: true
                });

            } else {

                setApiData({
                    henkilot: [],
                    virhe: "Palvelimella tapahtui virhe.",
                    haettu: true
                });

            }

        } catch {

            setApiData({
                henkilot: [],
                virhe: "Palvelimeen ei saada yhteyttä.",
                haettu: true
            });

        }
    };


    // Yksittäisen henkilön tarkempien tietojen hakeminen

    const haeHenkilotiedot = async (
        id: number,
        kaytettavaToken: string
    ): Promise<void> => {

        setHenkiloVirhe("");
        setHaetaanHenkiloa(true);

        try {

            const vastaus = await fetch(`${API_URL}/${id}`, {
                headers: {
                    Authorization: `Bearer ${kaytettavaToken}`
                }
            });

            if (vastaus.ok) {

                const henkilo: HenkiloTiedot =
                    await vastaus.json();

                setValittuHenkilo(henkilo);

            } else if (vastaus.status === 401) {

                localStorage.removeItem("token");

                setToken("");
                setValittuId(id);
                setKirjautuminenAuki(true);

            } else if (vastaus.status === 404) {

                setHenkiloVirhe("Henkilöä ei löytynyt.");

            } else {

                setHenkiloVirhe("Palvelimella tapahtui virhe.");

            }

        } catch {

            setHenkiloVirhe("Palvelimeen ei saada yhteyttä.");

        } finally {

            setHaetaanHenkiloa(false);

        }
    };


    // Henkilön valitseminen listasta

    const valitseHenkilo = async (id: number): Promise<void> => {

        setValittuId(id);
        setValittuHenkilo(null);
        setHenkiloVirhe("");

        const tallennettuToken = localStorage.getItem("token");

        if (!tallennettuToken) {

            setToken("");
            setKirjautuminenAuki(true);

        } else {

            await haeHenkilotiedot(id, tallennettuToken);

        }
    };


    // Onnistuneen kirjautumisen käsittely

    const onnistunutKirjautuminen = async (
        uusiToken: string
    ): Promise<void> => {

        localStorage.setItem("token", uusiToken);

        setToken(uusiToken);
        setKirjautuminenAuki(false);

        if (valittuId !== null) {

            await haeHenkilotiedot(valittuId, uusiToken);

        }
    };


    // Uloskirjautuminen

    const kirjauduUlos = () => {

        localStorage.removeItem("token");

        setToken("");
        setValittuId(null);
        setValittuHenkilo(null);
        setHenkiloVirhe("");
    };


    // Henkilöstölistan hakeminen sivun avautuessa

    useEffect(() => {

        haeHenkilot();

    }, []);


    return (
        <>

            <AppBar position="static">

                <Toolbar>

                    <PeopleIcon sx={{ mr: 2 }} />

                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Henkilöstöhakemisto
                    </Typography>

                    {token ? (

                        <Button
                            color="inherit"
                            onClick={kirjauduUlos}
                            disabled={haetaanHenkiloa}
                        >
                            Kirjaudu ulos
                        </Button>

                    ) : (

                        <Button
                            color="inherit"
                            onClick={() => {
                                setValittuId(null);
                                setKirjautuminenAuki(true);
                            }}
                            disabled={haetaanHenkiloa}
                        >
                            Kirjaudu
                        </Button>

                    )}

                </Toolbar>

            </AppBar>


            <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>

                <Typography variant="h4" gutterBottom>
                    Henkilöstö
                </Typography>

                <Typography color="text.secondary" sx={{ mb: 1 }}>
                    Yrityksen henkilöstöhakemisto
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3 }}
                >
                    Valitse henkilö nähdäksesi tarkemmat yhteystiedot.
                </Typography>


                {(!apiData.haettu || haetaanHenkiloa) && (

                    <Box sx={{ textAlign: "center", p: 4 }}>
                        <CircularProgress />
                    </Box>

                )}


                {apiData.virhe && (

                    <Alert
                        severity="error"
                        sx={{ mb: 2 }}
                        action={

                            <Button
                                color="inherit"
                                size="small"
                                onClick={haeHenkilot}
                            >
                                Yritä uudelleen
                            </Button>

                        }
                    >
                        {apiData.virhe}
                    </Alert>

                )}


                {henkiloVirhe && (

                    <Alert
                        severity="error"
                        sx={{ mb: 2 }}
                        onClose={() => setHenkiloVirhe("")}
                    >
                        {henkiloVirhe}
                    </Alert>

                )}


                {apiData.henkilot.length > 0 && (

                    <Paper elevation={2}>

                        <List disablePadding>

                            {apiData.henkilot.map((henkilo) => (

                                <ListItem
                                    key={henkilo.id}
                                    disablePadding
                                    divider
                                >

                                    <ListItemButton
                                        onClick={() =>
                                            valitseHenkilo(henkilo.id)
                                        }
                                        disabled={haetaanHenkiloa}
                                        sx={{ py: 1.5 }}
                                    >

                                        <ListItemAvatar>

                                            <Avatar
                                                alt={`${henkilo.etunimi} ${henkilo.sukunimi}`}
                                                src={`${KUVA_URL}/${henkilo.kuva}`}
                                                sx={{
                                                    width: 48,
                                                    height: 48
                                                }}
                                            />

                                        </ListItemAvatar>

                                        <ListItemText
                                            primary={`${henkilo.etunimi} ${henkilo.sukunimi}`}
                                            secondary={henkilo.titteli}
                                            sx={{ ml: 1 }}
                                        />

                                        <ChevronRightIcon
                                            color="action"
                                        />

                                    </ListItemButton>

                                </ListItem>

                            ))}

                        </List>

                    </Paper>

                )}

            </Container>


            <Kirjautuminen
                auki={kirjautuminenAuki}
                sulje={() => {
                    setKirjautuminenAuki(false);
                    setValittuId(null);
                }}
                onnistunutKirjautuminen={onnistunutKirjautuminen}
            />


            <Henkilotiedot
                henkilo={valittuHenkilo}
                sulje={() => {
                    setValittuHenkilo(null);
                    setValittuId(null);
                }}
            />

        </>
    );
}

export default App;