---
title: Evidence
---
We show write-ups: findings and plain-language syntheses. We do not publish our code.

<p id="labels">Every result and model on this site has one of three labels. On any page, hover over, focus or tap a label to see what it means.</p>

{% for key, st in status[lang] -%}
- {% status key, "plain" %} {{ st.meaning }}
{% endfor %}

<h2 id="escalation">Escalation: a demonstration of mechanics {% status "simulated" %}</h2>

**Research questions:**
- When the baseline tendency to escalate rises in a group, does the social environment amplify or absorb that change?
- And does escalation concentrate social power in the people who escalate most?

**Methods:** Dynamic agents embedded in realistic, naturally hierarchical (scale-free) social networks, with repeated small-group encounters. Individuals choose to escalate or to cooperate. Group outcomes update both individual behaviours and social ties, so social structure and behaviour evolve together. We ran this across thousands of structural configurations and used sensitivity analyses to find which social or structural levers had the greatest effects.

**What we found**

1. **The social environment mostly dampens initial increases in escalation.** The environment amplified increases in escalation in about 2.5% of all general parameter configurations, and in only 10-15% of the broader baseline when structural extremes were included. Amplification only arose when average encounter group sizes were small.
2. **Escalation raises inequalities in social power.** Almost all configurations showed higher equilibrium inequality in social power or influence in response to increased initial escalation.
3. **Structure matters more than individuals.** The primary levers of amplified escalation were conflict visibility (how widely the outcomes of conflicts are observed), network locality (how clustered influence is), and encounter group size. Average level and spread of individual sensitivity to social signals had the least influence of any feature.

{% figure "group_size_locality_amplification.png", "Heat map of the amplification ratio by mean encounter group size (1 to 5) and network locality (0 to 2). The ratio exceeds 1 only in a small region at the left, where encounter groups are small (up to about 2) and network locality is low, between roughly 0.1 and 0.4. Elsewhere it is below 1.", "**Where social feedback amplifies escalation.** The amplification ratio by encounter group size and network locality. The dashed line marks a ratio of 1. Simulated results are unpublished." %}

{% figure "intervention_levers.png", "Bar chart of influence scores for six structural features across four outcomes: amplification, equilibrium inequality, transient inequality and power concentration. Conflict visibility and network locality score highest. Bridge connectivity is intermediate. Sensitivity spread, group size and mean sensitivity score lowest.", "**What drives the outcomes.** Influence of each structural feature on four outcomes; higher means more influence. Group size scores low overall but acts as a gate for amplification. Simulated results are unpublished." %}

**What it implies, within the model.** The simulation enabled us to identify the following four levers, and rank them from strongest to weakest in terms of their effect in dampening any spread of social escalation:
- Reduce the social visibility of conflict outcomes.
- Let social influence flow broadly, rather than being confined within tight clusters.
- Encourage larger and more diverse social groups.
- Target individual sensitivities to escalation.

These results were derived from a purely theoretical simulation that is not calibrated to any external or empirical data.

**Why it matters for our work.** This purely theoretical study is able to shows how our simulation models can effectively identify and rank social levers. Comparing competing assumptions in this way is what we aim to do with the two models on the [models page](/models/). Applied versions of both, grounded in empirical data, are planned.

**Limits of this study**

- The networks are synthetic and the payoffs abstract.
- Nothing is calibrated to real-world data.
- The results are scenario and sensitivity findings, not forecasts.
- Simulated group sizes and encounters are likely not realistically representative of real social groups.

**What these results are not:** Forecasts, calibrated estimates, or predictions about any real groups or people.

<h2 id="models">Evidence behind the two models {% status "sourced" %}</h2>

{% placeholder "evidence-models", "Draft, to confirm" %}A selection of the published research that informs the model design, from the project's working evidence matrices. Owner and partner confirm the selection.{% endplaceholder %}

Each mechanism in the models is meant to be linked to a study, with its design, population and limits recorded. The studies below inform the design. They do not validate it, and a correlation in a study is not used as the probability that an individual will act. Neither model is implemented or calibrated yet.

**Escalation, de-escalation and democratic change**

- {% doi "10.1002/cl2.1174" %}Wolfowicz et al. (2021){% enddoi %}: keeping beliefs and violent action apart in radicalisation research.
- {% doi "10.1037/0033-2909.134.4.504" %}van Zomeren et al. (2008){% enddoi %}: perceived injustice, efficacy and group identity in collective action.
- {% doi "10.1073/pnas.1514483113" %}Paluck, Shepherd and Aronow (2016){% enddoi %}: a field experiment in 56 schools on social networks and conflict norms.
- {% doi "10.1111/jopy.12011" %}Onraet et al. (2013){% enddoi %}: threat and right-wing attitudes.
- {% doi "10.1037/0033-2909.132.2.249" %}Webb and Sheeran (2006){% enddoi %}: the gap between intention and behaviour.
- {% doi "10.18564/jasss.4259" %}Grimm et al. (2020){% enddoi %} and {% doi "10.18564/jasss.2503" %}Thiele et al. (2014){% enddoi %}: how to document, calibrate and test agent-based models.

**Climate adaptation**

- {% doi "10.1080/14616696.2023.2277281" %}Rüttenauer (2024){% enddoi %}: extreme weather, climate beliefs and behaviour.
- {% doi "10.1038/s41558-022-01297-6" %}Bergquist et al. (2022){% enddoi %}: fairness and acceptance of climate taxes and laws.
- {% doi "10.1038/s41467-022-32412-y" %}Sparkman et al. (2022){% enddoi %} and {% doi "10.1177/09567976251335585" %}Geiger et al. (2025){% enddoi %}: how people misjudge others' support for climate action.
- {% doi "10.1016/j.gloenvcha.2013.05.014" %}Klöckner (2013){% enddoi %}: a model of pro-environmental action.
- {% doi "10.1038/nclimate2943" %}Hornsey et al. (2016){% enddoi %}: what predicts belief in climate change.
- {% doi "https://pubmed.ncbi.nlm.nih.gov/36943888/" %}A 2023 synthesis of field interventions{% enddoi %} for climate mitigation behaviour.

**Data we plan to use for calibration** (planned, not yet used): for escalation, de-escalation and democratic change, GLES, the World and European Values Studies, V-Dem, ACLED, SOEP, the OECD Income Distribution Database and the World Inequality Database. For climate adaptation, DWD and ERA5 weather data, EM-DAT, Climate Change Laws of the World and the OECD Climate Policy Database.
