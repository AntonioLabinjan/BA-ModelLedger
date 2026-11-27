# Specifikacija: ModelLedger

## Opis
ModelLedger je lančani append-only registar verzija ML modela. Svaki model ima vlasnika, naziv i niz verzija;
svaka verzija referencira SHA-256 izvanlancačnog arteakta i canonical manifest te IPFS CID.

## Korisnici i uloge
- Vlasnik modela: račun koji je registrirao model.
- Verifikator: svaki račun koji evidentira hash claim za postojecu verziju.
- Posjetitelj: svaki račun ili izvanlancani čitač.

## Odluke o tokenu
ModelLedger nema ERC-20 token i ne izdaje bodove ili druge prijenosive tokena.

## Odluke o modulu
Modul je registar modela i verifikacijskih attestacija:
- model se identificira hashom vlasnik+naziv;
- verzije su 1-bazirane i append-only;
- nova verzija mora referencirati trenutačni latest parent;
- nazivi verzija su jedinstveni unutar modela;
- attestacija je javni wallet claim i ne dokazuje vlasništvo nad artefaktom.

## Funkcije
`registerModel`: bilo tko registrira model svojim računom; pada za prazna polja ili postojeći par vlasnik+naziv.
`registerVersion`: samo vlasnik modela; pada za nepoznat model, krivog vlasnika, krivi parent, duplikat labela ili prazne reference.
`attestVerification`: bilo tko; evidentira claim za postojecu verziju i ne smije prihvatiti nulti hash.
`verifyModel`: javni view; 0 oznacava latest verziju.
`getModel/getVersion/getVersionHistory/listModelIds/modelCount`: javni read pristup.

## Matrica ovlasti
| Funkcija | Vlasnik modela | Ostali korisnici | Posjetitelj |
|---|---|---|---|
| registerModel | da | da | da |
| registerVersion | da | ne | ne |
| attestVerification | da | da | da |
| verifyModel i read funkcije | da | da | da |

## Model podataka na lancu
Model ID, naziv, vlasnik, timestamp, broj verzija, parent, label, artifact hash, metadata hash, CID, publisher i timestamp.

## Sto se NE sprema na blockchain
Sami modelni artefakti, manifest sadržaj, osobni podaci i lozinke. Samo hashovi i CIDs se pohranjuju na lancu.

## Kriteriji prihvacanja
1. **K1: Zadano da model ne postoji, kada vlasnik pozove registerModel, tada model dobiva prvu verziju i emitira ModelRegistered.**
2. **K2: Zadano da model postoji, kada drugi vlasnik registrira isto ime, tada model dobiva svoj zaseban ID i brojac raste.**
3. **K3: Zadano da model ima verziju 1, kada vlasnik registrira verziju 2 parent 1, tada se verzija dodaje i parent iznosi 1.**
4. **K4: Zadano da pozivatelj nije vlasnik modela, kada pozove registerVersion, tada transakcija pada s custom errorom NotOwner.**
5. **K5: Zadano da se ocekuje parent 1, kada se prijavi parent 0, tada transakcija pada s custom errorom WrongParent.**
6. **K6: Zadano da label vec postoji, kada se ponovi isti label, tada transakcija pada s custom errorom DuplicateLabel.**
7. **K7: Zadano da model ne postoji, kada se pozove registerVersion, tada transakcija pada s custom errorom UnknownModel.**
8. **K8: Zadano da je hash nula, kada se pozove registerModel ili registerVersion, tada transakcija pada s custom errorom EmptyField.**
9. **K9: Zadano da verzija 2 postoji, kada verifyModel primi 0, tada vraca najnoviju verziju 2.**
10. **K10: Zadano da verifikator postoji, kada attestVerification evidentira tocni hash, tada emitira VerificationAttested true.**
11. **K11: Zadano da verifikator postoji, kada attestVerification evidentira pogresan hash, tada emitira VerificationAttested false.**
12. **K12: Zadano da je computedHash nula, kada se pozove attestVerification, tada transakcija pada s custom errorom InvalidHash.**

## Izvan opsega
ERC-20 token, prodaja, nft, nagrade, glasanje, prikupljanje sredstava, osobni podaci na lancu i uklanjanje starijih verzija.

## Otvorena pitanja
Nema otvorenih pitanja.

## Sljedivost
| Funkcija | Kriteriji | Test |
|---|---|---|
| registerModel | K1, K2, K8 | ModelRegistry testovi |
| registerVersion | K3, K4, K5, K6, K7, K8 | ModelRegistry i Sigurnost testovi |
| attestVerification | K10, K11, K12 | ModelRegistry i Sigurnost testovi |
| verifyModel | K9 | ModelRegistry testovi |
