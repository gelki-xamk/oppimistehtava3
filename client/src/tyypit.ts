export interface Henkilo {
    id: number;
    etunimi: string;
    sukunimi: string;
    titteli: string;
    kuva: string;
}

export interface HenkiloTiedot extends Henkilo {
    puhelin: string;
    sahkoposti: string;
    aloittanutPvm: string;
    aloittanutAikaleima: string;
}

export interface ApiData {
    henkilot: Henkilo[];
    virhe: string;
    haettu: boolean;
}