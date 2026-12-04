---
title: Evidenz
---
{% placeholder "de-stub", "Platzhalter" %}{{ ui.de.germanStub }}{% endplaceholder %}

Wir zeigen Berichte: Ergebnisse und allgemein verständliche Zusammenfassungen. Unseren Code veröffentlichen wir nicht.

<p id="labels">Jedes Ergebnis und jedes Modell auf dieser Website trägt eines von drei Labels. Auf jeder Seite zeigt das Label seine Bedeutung, wenn Sie mit der Maus darüberfahren, es fokussieren oder antippen.</p>

{% for key, st in status[lang] -%}
- {% status key, "plain" %} {{ st.meaning }}
{% endfor %}

<h2 id="escalation">Eskalation: eine Demonstration der Mechanismen {% status "simulated" %}</h2>

**Forschungsfragen:**
- Wenn die Grundneigung zur Eskalation in einer Gruppe steigt, verstärkt oder dämpft das soziale Umfeld diese Veränderung?
- Und konzentriert Eskalation soziale Macht bei denen, die am stärksten eskalieren?

**Methoden:** Dynamische Agenten (Populationen von 50) in realistischen, natürlich hierarchischen (skalenfreien) sozialen Netzwerken, mit wiederholten Begegnungen in kleinen Gruppen. Die Individuen entscheiden sich zu eskalieren oder zu kooperieren. Gruppenergebnisse aktualisieren sowohl das individuelle Verhalten als auch die sozialen Bindungen, sodass sich soziale Struktur und Verhalten gemeinsam entwickeln. Wir haben dies über Tausende struktureller Konfigurationen gerechnet, einen statistischen Emulator (einen Gauß-Prozess) an die Ergebnisse angepasst und mit Sensitivitätsanalysen ermittelt, welche sozialen oder strukturellen Stellschrauben die größten Effekte hatten.

**Was wir gefunden haben**

1. **Das soziale Umfeld dämpft einen anfänglichen Anstieg der Eskalation meist.** Das Umfeld verstärkte Eskalationsanstiege nur in etwa 2,5 % des in der am weitesten verfeinerten Analyse untersuchten Strukturraums und in 10 bis 15 % der breiteren Basisanalyse, wenn strukturelle Extreme einbezogen wurden. Verstärkung trat nur auf, wenn die durchschnittliche Gruppengröße bei Begegnungen klein war.
2. **Eskalation verstärkt Ungleichheiten der sozialen Macht.** Fast alle Konfigurationen zeigten im Gleichgewicht eine höhere Ungleichheit der sozialen Macht als Reaktion auf eine höhere anfängliche Eskalation. Wer am stärksten eskalierte, wurde tendenziell auch zentraler, und zwar stärker dort, wo Einfluss lokal gebündelt war.
3. **Struktur wirkt stärker als Individuen.** Die wichtigsten Stellschrauben waren die Sichtbarkeit von Konflikten (wie weit die Ergebnisse von Konflikten beobachtet werden) und die Lokalität des Netzwerks (wie stark Einfluss gebündelt ist). Die Gruppengröße bei Begegnungen hatte insgesamt geringen Einfluss, wirkt aber als Schwelle: Verstärkung ist nur bei kleinen Gruppen möglich. Mittelwert und Streuung der individuellen Empfindlichkeit für soziale Signale hatten sehr wenig Einfluss.

{% figure "group_size_locality_amplification.png", "Heatmap des Verstärkungsverhältnisses nach mittlerer Gruppengröße bei Begegnungen (1 bis 5) und Lokalität des Netzwerks (0 bis 2). Das Verhältnis liegt nur in einem kleinen Bereich links über 1, wo die Begegnungsgruppen klein sind (bis etwa 2) und die Netzwerklokalität niedrig ist, etwa zwischen 0,1 und 0,4. Sonst liegt es unter 1.", "**Wo soziale Rückkopplung Eskalation verstärkt.** Das Verstärkungsverhältnis nach Gruppengröße bei Begegnungen und Netzwerklokalität. Die gestrichelte Linie markiert das Verhältnis 1. Simulierte Ergebnisse sind unveröffentlicht. Die Beschriftung der Abbildung ist englisch." %}

{% figure "intervention_levers.png", "Balkendiagramm der Einflusswerte von sechs strukturellen Merkmalen für vier Ergebnisse: Verstärkung, Gleichgewichtsungleichheit, vorübergehende Ungleichheit und Machtkonzentration. Sichtbarkeit von Konflikten und Netzwerklokalität erreichen die höchsten Werte. Die Verbindung über Brücken liegt dazwischen. Streuung der Empfindlichkeit, Gruppengröße und mittlere Empfindlichkeit erreichen die niedrigsten Werte.", "**Was die Ergebnisse antreibt.** Einfluss jedes strukturellen Merkmals auf vier Ergebnisse; höher bedeutet mehr Einfluss. Die Gruppengröße erreicht insgesamt niedrige Werte, wirkt aber als Schwelle für Verstärkung. Simulierte Ergebnisse sind unveröffentlicht. Die Beschriftung der Abbildung ist englisch." %}

**Was daraus folgt, innerhalb des Modells.** Die Simulation erlaubte uns, die folgenden vier Stellschrauben zu identifizieren die die Synthese des Projekts danach ordnet, wie stark sie die Ausbreitung sozialer Eskalation dämpfen, von der stärksten zur schwächsten:
- Die soziale Sichtbarkeit der Ergebnisse von Konflikten verringern.
- Sozialen Einfluss breit fließen lassen, statt ihn in engen Clustern einzuschließen.
- Größere und vielfältigere soziale Gruppen fördern. Das verhindert Verstärkung, aber größere Gruppen erzeugten auch größere kurzfristige Ausschläge der Ungleichheit.
- Bei der individuellen Empfindlichkeit für Eskalation ansetzen. Das hatte die geringste Wirkung.

Diese Ergebnisse stammen aus einer rein theoretischen Simulation, die nicht an externe oder empirische Daten kalibriert ist.

**Warum das für unsere Arbeit wichtig ist.** Diese rein theoretische Studie zeigt, dass unsere Simulationsmodelle soziale Stellschrauben wirksam identifizieren und ordnen können. Konkurrierende Annahmen auf diese Weise zu vergleichen, ist, was wir mit den zwei Modellen auf der [Modellseite](/de/models/) vorhaben. Angewandte Versionen beider Modelle, empirisch fundiert, sind geplant.

**Grenzen dieser Studie**

- Die Netzwerke sind synthetisch und die Auszahlungen abstrakt.
- Nichts ist an reale Daten kalibriert.
- Die Ergebnisse sind Szenario- und Sensitivitätsbefunde, keine Prognosen.
- Die simulierten Gruppengrößen und Begegnungen sind wahrscheinlich nicht realistisch repräsentativ für reale soziale Gruppen.

**Was diese Ergebnisse nicht sind:** Prognosen, kalibrierte Schätzungen oder Vorhersagen über reale Gruppen oder Personen.

<h2 id="models">Evidenz hinter den zwei Modellen {% status "sourced" %}</h2>

{% placeholder "evidence-models", "Entwurf, zu bestätigen" %}Eine Auswahl der veröffentlichten Forschung, die in den Modellentwurf einfließt, aus den Evidenzmatrizen des Projekts. Auftraggeber und Partner bestätigen die Auswahl.{% endplaceholder %}

Jeder Mechanismus in den Modellen soll mit einer Studie verknüpft werden, deren Design, Population und Grenzen festgehalten sind. Die folgenden Studien fließen in den Entwurf ein. Sie validieren ihn nicht, und eine Korrelation aus einer Studie wird nicht als Wahrscheinlichkeit verwendet, dass eine einzelne Person handelt. Keines der beiden Modelle ist bisher umgesetzt oder kalibriert.

**Eskalation, Deeskalation und demokratischer Wandel**

- {% doi "10.1002/cl2.1174" %}Wolfowicz et al. (2021){% enddoi %}: Überzeugungen und gewalttätiges Handeln in der Radikalisierungsforschung auseinanderhalten.
- {% doi "10.1037/0033-2909.134.4.504" %}van Zomeren et al. (2008){% enddoi %}: wahrgenommene Ungerechtigkeit, Wirksamkeit und Gruppenidentität im kollektiven Handeln.
- {% doi "10.1073/pnas.1514483113" %}Paluck, Shepherd und Aronow (2016){% enddoi %}: ein Feldexperiment an 56 Schulen zu sozialen Netzwerken und Konfliktnormen.
- {% doi "10.1111/jopy.12011" %}Onraet et al. (2013){% enddoi %}: Bedrohung und rechte Einstellungen.
- {% doi "10.1037/0033-2909.132.2.249" %}Webb und Sheeran (2006){% enddoi %}: die Lücke zwischen Absicht und Verhalten.
- {% doi "10.18564/jasss.4259" %}Grimm et al. (2020){% enddoi %} und {% doi "10.18564/jasss.2503" %}Thiele et al. (2014){% enddoi %}: wie agentenbasierte Modelle dokumentiert, kalibriert und getestet werden.

**Klimaanpassung**

- {% doi "10.1080/14616696.2023.2277281" %}Rüttenauer (2024){% enddoi %}: Extremwetter, Klimaüberzeugungen und Verhalten.
- {% doi "10.1038/s41558-022-01297-6" %}Bergquist et al. (2022){% enddoi %}: Fairness und Akzeptanz von Klimasteuern und -gesetzen.
- {% doi "10.1038/s41467-022-32412-y" %}Sparkman et al. (2022){% enddoi %} und {% doi "10.1177/09567976251335585" %}Geiger et al. (2025){% enddoi %}: wie Menschen die Unterstützung anderer für Klimaschutz falsch einschätzen.
- {% doi "10.1016/j.gloenvcha.2013.05.014" %}Klöckner (2013){% enddoi %}: ein Modell umweltbewussten Handelns.
- {% doi "10.1038/nclimate2943" %}Hornsey et al. (2016){% enddoi %}: was den Glauben an den Klimawandel vorhersagt.
- {% doi "https://pubmed.ncbi.nlm.nih.gov/36943888/" %}Eine Synthese von Feldinterventionen aus dem Jahr 2023{% enddoi %} zu klimaschützendem Verhalten.

**Daten, die wir zur Kalibrierung nutzen wollen** (geplant, noch nicht verwendet): für Eskalation, Deeskalation und demokratischen Wandel GLES, die World und European Values Studies, V-Dem, ACLED, SOEP, die OECD Income Distribution Database und die World Inequality Database. Für Klimaanpassung DWD- und ERA5-Wetterdaten, EM-DAT, Climate Change Laws of the World und die OECD Climate Policy Database.
