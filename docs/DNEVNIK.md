# Dnevnik

## Vjezba 4: testovi
- Prompt: Jedan it po kriteriju tokena/modula iz SPEC-a, ESM, Mocha/Chai, ethers v6.
- Testova: 10, prolazi: 10.
- Greška AI-ja koju sam uocio: u projekt je dosao Hardhat 2 obrazac pa nije bio dostupna naredba build.
- Mutacijska provjera: maknuo sam provjeru vlasnika u registerVersion i test S1 je pao; provjera je vracena i svi testovi ponovno prolaze.

## Vjezba 4: objava na lokalnoj mreži
- Adresa ugovora / hash transakcije / blok / gas: 0x5FbDB2315678afecb367f032d93F642f64180aa3 / 0x59fbcffd9ccff67a93d5196f1f89e32b9f16e3637b69f5e350941e2d0aab1e5f / Block 1 / 2354908 gas.
- Objava troši gas jer deploy nosi bytecode i postavlja pocetno stanje ugovora; view citanje salda ne mijenja stanje i ne pokrece transakciju.
- Druga transakcija troši manje gasa jer za upgrade postojeceg stanja ne treba slati sav bytecode ugovora.
- Ako se lokalni cvor ugasi, ugovor i stanje nestaju iz tog lokalnog chaina; deployment u deployments samo cuva adresu i ABI za sljedeci deploy.

## Vjezba 5: sigurnost
- Dva sigurnosna testa provjeravaju vlasnika i nulti hash.
- Ugovor nema private tajne; privatne varijable samo nisu dostupne drugim Solidity ugovorima, a hardhat storage script citam sve zapisane slotove.
