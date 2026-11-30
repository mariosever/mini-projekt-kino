// Mini projekt - Kino ulaznice
// Vrijednosti iz forme su već dohvaćene.
// Ti izračunaj račun: if / else if / else, += i logički operatori (&&, ||).

const cijenaOdrasli = 8;
const cijenaDjeca = 5;
const cijenaStudenti = 6;

function izracunaj() {
    let brojOdraslih = Number(document.getElementById('odrasli').value);
    let brojDjece = Number(document.getElementById('djeca').value);
    let brojStudenata = Number(document.getElementById('studenti').value);
    let studentski = document.getElementById('studentski').checked;
    let gotovina = document.getElementById('gotovina').checked;
    let kartica = document.getElementById('kartica').checked;

    let racun = 0;
    let brojKarata = 0;
    let poruka = '';

    // 1. Zbroji cijenu: racun += cijena * broj, za svaku vrstu karte.
    //    Zbroji i ukupan brojKarata.
    // 2. Ako je brojOdraslih < 0 || brojDjece < 0 || brojStudenata < 0
    //    poruka = 'Nevažeći broj karata.'
    // 3. Inače ako nema nijedne karte
    //    poruka = 'Odaberi barem jednu kartu.'
    // 4. Inače ako je brojKarata >= 3 && racun > 15
    //    oduzmi 2 eura i poruka = 'Popust je odobren.'
    // 5. Inače
    //    poruka = 'Nema popusta.'
    // 6. Kad postoji barem jedna karta: ako je studentski && brojStudenata > 0 && racun > 5
    //    oduzmi još 1 euro i na poruku dodaj ' Studentski popust.'
    // 7. Način plaćanja, bez switch. Dodaj na poruku:
    //    gotovina -> ' Plaćanje: gotovina.'
    //    kartica  -> ' Plaćanje: kartica.'
    //    inače    -> ' Odaberi način plaćanja.'

    let tekst = 'Za platiti: ' + racun + ' eura';

    if (poruka != '') {
        tekst = poruka + '<br>' + tekst;
    }

    let rezultat = document.getElementById('rezultat');
    rezultat.innerHTML = tekst;
}
