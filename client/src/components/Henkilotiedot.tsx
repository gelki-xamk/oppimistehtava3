import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Avatar,
    Typography,
    Box,
    Stack,
    Divider
} from "@mui/material";

import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import WorkIcon from "@mui/icons-material/Work";

import type { HenkiloTiedot } from "../tyypit";

interface Props {
    henkilo: HenkiloTiedot | null;
    sulje: () => void;
}

const KUVA_URL = "http://localhost:3103/img";

const laskeTyosuhteenKesto = (aloittanutPvm: string): number => {

    const [paiva, kuukausi, vuosi] = aloittanutPvm
        .split(".")
        .map(Number);

    const nyt = new Date();

    let vuodet = nyt.getFullYear() - vuosi;

    if (
        nyt.getMonth() + 1 < kuukausi ||
        (
            nyt.getMonth() + 1 === kuukausi &&
            nyt.getDate() < paiva
        )
    ) {
        vuodet--;
    }

    return Math.max(0, vuodet);
};

function Henkilotiedot(props: Props) {

    const henkilo = props.henkilo;

    if (!henkilo) {
        return null;
    }

    const vuodet = laskeTyosuhteenKesto(henkilo.aloittanutPvm);

    return (

        <Dialog
            open={true}
            onClose={props.sulje}
            fullWidth
            maxWidth="xs"
        >

            <DialogTitle>Henkilön tiedot</DialogTitle>

            <DialogContent>

                <Box sx={{ textAlign: "center", mb: 3 }}>

                    <Avatar
                        src={`${KUVA_URL}/${henkilo.kuva}`}
                        alt={`${henkilo.etunimi} ${henkilo.sukunimi}`}
                        sx={{
                            width: 110,
                            height: 110,
                            mx: "auto",
                            mb: 2
                        }}
                    />

                    <Typography variant="h5">
                        {henkilo.etunimi} {henkilo.sukunimi}
                    </Typography>

                    <Typography color="text.secondary">
                        {henkilo.titteli}
                    </Typography>

                </Box>

                <Divider sx={{ mb: 3 }} />

                <Stack spacing={2}>

                    <Stack direction="row" spacing={2}
    sx={{ alignItems: "center" }}>

                        <PhoneIcon color="action" />

                        <Box>
                            <Typography variant="caption"
                                color="text.secondary">
                                Puhelinnumero
                            </Typography>

                            <Typography>
                                {henkilo.puhelin}
                            </Typography>
                        </Box>

                    </Stack>

                    <Stack direction="row" spacing={2}
    sx={{ alignItems: "center" }}>

                        <EmailIcon color="action" />

                        <Box>
                            <Typography variant="caption"
                                color="text.secondary">
                                Sähköpostiosoite
                            </Typography>

                            <Typography sx={{ overflowWrap: "anywhere" }}>
                                {henkilo.sahkoposti}
                            </Typography>
                        </Box>

                    </Stack>

                    <Stack direction="row" spacing={2}
    sx={{ alignItems: "center" }}>

                        <WorkIcon color="action" />

                        <Box>
                            <Typography variant="caption"
                                color="text.secondary">
                                Työsuhteen kesto
                            </Typography>

                            <Typography>
                                {vuodet} {vuodet === 1 ? "vuosi" : "vuotta"}
                            </Typography>
                        </Box>

                    </Stack>

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button onClick={props.sulje}>
                    Sulje
                </Button>

            </DialogActions>

        </Dialog>

    );
}

export default Henkilotiedot;