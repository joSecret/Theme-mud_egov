# Versiuni, PR-uri, lint și audit

## Versiunea temei

- Fiecare versiune e un tag `vX.Y.Z` pe `main` (semver):
  - **patch**: corecturi fără schimbări de API;
  - **minor**: componente, variante sau props noi;
  - **major**: props, clase sau variabile publice redenumite ori șterse.
- Tag-ul îl creează workflow-ul **Release** (Actions → Release → Run workflow, cu versiunea fără `v`). Release-ul anunță site-urile să-și actualizeze `composer.lock`.
- Site-urile cer `mud/mud_egov` `^1.0` prin Composer și primesc versiunea nouă cu `composer update mud/mud_egov`.

## Versiunea unei componente

`version` din `.component.yml` și din front-matter-ul `<nume>.md` crește la fiecare schimbare a componentei, după aceleași reguli semver.

## PR-uri

- Se lucrează pe o ramură și se deschide un PR spre `main`.
- Un PR pe lot (o categorie de componente sau un subiect).
- Un PR care redenumește props, clase sau dosare actualizează în același PR toate șabloanele care le folosesc.
- Workflow-ul `standard.yml` rulează pe fiecare PR: `npm run lint:css -- --quiet` (doar erori) și `npm run audit:check`.

## Unelte (Node 20+)

| Comandă | Ce face |
|---|---|
| `npm install` | o dată; activează hook-ul de pre-commit (Stylelint pe CSS-ul modificat + audit) |
| `npm run lint:css` | Stylelint pe toate componentele și pe `css/` |
| `npm run audit` | scrie matricea de audit în `tools/audit/report.md` |
| `npm run audit:check` | eșuează dacă o componentă are mai multe abateri decât în `tools/audit/baseline.json` |
| `npm run audit -- --update` | rescrie baseline-ul după ce ai redus abaterile (în același commit) |
| `npm run audit -- --mark` | marchează cu `/* nefolosit */` variabilele de nivel 2 nefolosite |
| `npm run docs:componente` | regenerează `docs/componente.md` |
| `npm run docs:tokeni` | regenerează `docs/tokeni.md` |

`tools/audit/external-usage.json` listează componentele apelate din modulul `mud_core` (repo-ul `mud-modules`), ca auditul să nu le considere nefolosite.

## Teste

Testele vizuale și funcționale se fac pe un site de test, cu tema instalată ca git checkout în `web/themes/contrib/mud_egov`. Nu reinstala site-ul și nu rula comenzi care schimbă baza de date.
