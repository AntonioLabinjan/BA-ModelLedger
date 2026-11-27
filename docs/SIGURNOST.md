# Sigurnosni pregled: ModelRegistry

| # | Provjera | Rezultat | Napomena |
|---|---|---|---|
| P1 | Za svaku funkciju koja mijenja stanje: tko smije pozvati? | U redu | registerVersion: vlasnik; ostale registracije/attestacije su namjerno javne. |
| P2 | Funkcija koja mijenja stanje bez provjere pozivatelja? | U redu | public registerModel i attest su namjerno otvoreni; registerVersion provjerava vlasnika. |
| P3 | Koristi li ugovor tx.origin? | U redu | Nema tx.origin u ModelRegistry.sol. |
| P4 | Ulazi: nulta adresa, 0, najveći iznos, tekst? | U redu | Prazna polja i nulti hashovi padaju; tekst nema poseban limit jer nije u specifikaciji. |
| P5 | Bypass kroz nasljedene funkcije? | Ne odnosi se | Ugovor ne nasljeduje ERC-20 niti Ownable. |
| P6 | unchecked ili Solidity <0.8? | U redu | pragma ^0.8.24 i nema unchecked blokova. |
| P7 | Petlja preko rastuceg niza? | Ne odnosi se | get history/list vracaju storage nizove; contract nema rastucu petlju koja zakljucava stanje. |
| P8 | Tajna ili osobni podatak u stanju? | U redu | SPEC zabranjuje osobne podatke i lozinke; kod pohranjuje samo adrese, hashove i CIDs. |
| P9 | Promjena ovlasti emitira event? | U redu | Dodavanje verzije/vlasnika modela emitira ModelRegistered/VersionRegistered; nema role administratora. |
| P10 | Gubitak kljuca/vlasnistvo? | U redu | Nazivan model nakon registracije nema funkciju transfera vlasnistva ni renounceOwnership; gubitak kljuca trajno ostavlja model bez moguceg vazeca. |

## Nalazi AI pregledavača
Bez vanjskog AI nalaza u ovoj sesiji. Napravljeni su kontrolni testovi za pronalazak postojećih zaštita.

| # | Nalaz | Ozbiljnost (AI) | Odluka | Razlog | Test |
|---|---|---|---|---|---|
| N1 | Neprekucana samostalna verzija moguca drugim racunima | visoka | Odbijen | Kode vec provjerava m.owner != msg.sender i pravi NotOwner. | S1 |
| N2 | Nulti hash kao registrirana referenca | srednja | Prihvacen | Nulti hash se odbija u register paths i attestVerification; postoji regresijski test. | S2 |
| N3 | Ponovljeni label | srednja | Odbijen | _labelUsed blokira duplikat; razlicit label nije bezuvjetno dozvoljen. | S3 |
