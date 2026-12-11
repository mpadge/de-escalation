---
title: Models
---
We work with two models. Both use one design: a **micro** level (individuals), a **meso** level (groups, networks and organisations) and a **macro** level (society and institutions), with feedback between them. Both are {% status "conceptual" %}: they are described here, not yet implemented, and we show no results for them.

The [escalation study](/evidence/#escalation) is a simulation of the kind of mechanics these models build on, using synthetic data. Applied versions, grounded in empirical data, are planned.

**What the models are for.** They are meant to show how much influence different levers have, and to put competing assumptions side by side. They are not meant to forecast what will happen to a real group or society. Each model comes in versions of increasing detail, so a result can be traced to the assumption that produced it.

**Distinctions we keep in every model**

- An attitude is not an intention, and an intention is not an action. Each gets its own rules.
- Protest is not violence.
- A correlation in a study is not a mechanism, and it is not the probability that a person will act.
- A simulation experiment is not a validated prediction.

<h2 id="escalation">1. Escalation, de-escalation and democratic change {% status "conceptual" %}</h2>

**The question.** How do escalation, de-escalation and democratic change emerge from interactions between individuals, organisations and institutions?

{% diagram "model-a", "**Model 1.** Three linked levels and three outcomes. The arrows are hypotheses." %}

The model has two modules on one shared engine.

- **Escalation and de-escalation:** conflict, radicalisation, collective mobilisation, violence, counter-responses, prevention and de-escalation.
- **Democratic change:** political culture, elections, party strategies, institutions, laws, authoritarianisation and democratic resilience.

**Four pathways we would test.** All are hypotheses, and each step needs its own evidence.

1. **Shock and threat.** A shock and a person's social position change how threatened they feel. That shapes attitudes, then intentions, then mobilisation through groups and parties, then action. Institutions respond, and new norms follow.
2. **Imitation and counter-mobilisation.** Destructive interactions lead to imitation, silence or counter-mobilisation, and so to organisational norms. The result can be escalation or sanctioning. We do not assume that aggression pays.
3. **Fair procedures.** Fair institutional procedures and effective protection build trust and legitimate ways to manage conflict. That can lower support for violence and stabilise expectations.
4. **Change in a key actor.** A change in a key actor, for example after training, changes how people interact, and their networks respond. Whether this lasts needs independent evidence, because group norms can outlast one person's change.

**Versions, from simple to detailed**

- **Version 0:** social structure, contacts, sanctions and institutional feedback only.
- **Version 1:** adds threat, trust, social position and group membership, with separate rules for attitudes.
- **Version 2:** adds upbringing, personality, learning and de-escalation mechanisms, only where the evidence and the added explanatory value justify the complexity.

**What the model produces.** Changes in attitudes, intentions and actions over time; contact patterns and local norms; conflict events and institutional responses; and, at the macro level, protest, violence and indicators of democratic quality.

**Safeguards.** Political attitudes are never treated as evidence of violent action. Personality traits are not diagnoses, and the model is not used to predict whether an individual is dangerous. We do not claim predictive validity without independent evidence.

<h2 id="climate">2. Climate adaptation {% status "conceptual" %}</h2>

**The question.** Why do real climate events lead some people to action, others to opposition, and many to no change? How do dispositions, social norms and policy produce these different paths over time?

{% diagram "model-b", "**Model 2.** A climate and weather layer acts on the same three social levels. The arrows are hypotheses." %}

**Four coupled layers.**

- **Climate and weather:** long-term warming, extreme events such as heat, floods and drought, and local damage. In the first version this layer comes from outside the model: observed weather data, or a transparent event generator. We do not build a physical climate model. The long-term effect of emissions on climate is a later stage.
- **Micro:** social position, beliefs and identity, perceived risk, personal and collective efficacy, intentions and behaviour.
- **Meso:** networks, media, movements and parties on both sides, employers and municipalities, and shared norms, including mistaken beliefs about what others think.
- **Macro:** laws, prices, infrastructure, inequality, party competition and political culture, with public responses feeding back into policy.

{% placeholder "models-shock-types", "To confirm" %}How climate events enter the model is not decided. Slow trends and sudden, more local events both matter. Options under consideration: parameterised shocks, or a few types such as single events, seasonal anomalies and longer-term slow change.{% endplaceholder %}

**Chain of steps we keep apart.** A physical event is not personal exposure, exposure is not attributing it to climate change, and none of these is a change in opinion, an intention or a behaviour. A flood does not automatically lead to climate action. Support for reducing emissions is not support for adapting to change, and private action is not political action.

**Outcomes.** Support for policy, by type; perceived norms; participation, protest and counter-protest; energy and mobility choices; local damage; and who bears the costs. Support, backlash and no change are all possible results.

**Versions, from simple to detailed**

- **Version 0:** costs and opportunities, with weather events and policies from outside.
- **Version 1:** adds climate beliefs, attribution, trust, environmental identity and efficacy.
- **Version 2:** adds social networks, mistaken beliefs about others' views, political organisations and changing norms.
- **Version 3:** adds slower coupled feedback between climate risk and policy.

**Time scales.** Weather events happen daily or as single events. Opinions, habits, prices and political participation change over months or years. Infrastructure, energy systems and climate trends change over years to decades. An individual act does not change global temperature.

{% placeholder "models-fit", "To confirm" %}Both models share one micro-meso-macro design. The climate model adds an outside driver. Its point of contact with escalation and de-escalation is the opposition and backlash branch (resistance to policy, polarisation) and how it might ease. We do not claim the climate model is about de-escalating climate conflict.{% endplaceholder %}

<h2 id="engine">One engine under both models</h2>

Both models are built from the same replaceable parts: starting population, event engine, perception update, action choice, institutional response, feedback, and a record that ties each mechanism to its evidence. A part can be swapped without rebuilding the rest, which is what makes it possible to compare assumptions.

<h2 id="starters">Starter illustrations</h2>

{% if site.public %}
An example of the kind of question a first model could explore. It is an illustration, not an offer, and it is not implemented.
{% else %}
Two examples of the kind of question a first model could explore, one for each model. They are illustrations, not offers, and neither is implemented.
{% endif %}

- **Climate adaptation:** one municipality, one heatwave and one adaptation policy. We would compare an event without a policy; fair and unfair sharing of costs; accurate and mistaken beliefs about what others think; and high and low personal and collective efficacy. Support, backlash and no change are all allowed.
{%- if not site.public %}
- **Escalation, de-escalation and democratic change:** {% placeholder "starter-a" %}A starter illustration for model 1 will go here, once chosen.{% endplaceholder %}
{%- endif %}
