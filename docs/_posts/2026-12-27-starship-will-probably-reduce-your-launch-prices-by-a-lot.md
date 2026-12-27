---
title: "Starship will probably reduce your launch prices by a lot"
description: "Or why you shouldn't be pessimistic about the rest of the space industry."
---

I've recently stumbled upon this [post](https://www.briantimar.com/starship-cost) by Brian Timar, which gives an argument for why increased launch demand from space datacenters will result in Starship launch prices being far above its launch costs, since the price per kilogram of a customer payload has to match or exceed the net present value (NPV) of a kilogram of compute to space[^1]. I see some issues with this line of reasoning.

First, let's make some rough cost assumptions for a launch of 98 tons of compute on Starship (100-ton capacity).

- Launch cost: [$10M](https://www.businessinsider.com/elon-musk-spacex-starship-rocket-update-flight-cost-million-2022-2)
- Compute system cost: [$8M per satellite](https://techcrunch.com/2026/12/01/spacex-is-planning-to-launch-19-billion-of-chips-into-space-every-year/) * 42 satellites = $336M
- Satellite system cost: $2M per satellite[^2] * 42 satellites = $84M

Overall this is $430M in upfront spending, or $4,300 per kg of launch capacity. This would place 7.35MW of average compute power into orbit assuming we're launching [SpaceX's AI satellites](https://www.spacex.com/spacexsi/starmind). SpaceX's CFO said pricing for its compute runs up to [$50 per year per watt](https://finance.yahoo.com/markets/stocks/articles/spacex-gpu-payback-period-short-133709777.html). This means our orbital compute earns $367.5M per launch per year. Over five years at Timar's 10% discount rate, that revenue has a present value of $1.39B, or $13,900/kg, giving a compute launch an NPV of $963M, or $9,600/kg.

This analysis implies SpaceX should price Starship launches at $9,600/kg. But let's look at it from another angle. SpaceX would spend $430M to create $963M in NPV, or $2.24 per dollar invested. Wouldn't this mean that if SpaceX just charged $35M upfront for a $10M Starship customer launch instead, it'd create more value per dollar, at $2.50? This suggests SpaceX should price launches only at $350/kg or higher[^3].

Our different analyses lead to different conclusions because the former (Timar's method) assumes scarce launch capacity while the latter assumes scarce capital. My guess is that there will be periods where launch is scarce, and periods where capital is scarce. Offering Starship launches at something like $70M per launch[^4] would serve well to starve launch competition, allow a diverse commercial space economy to thrive and serve as a buffer during capital scarce periods and create excess returns compared to Starlink and Starmind launches for the relatively low effort of building and maintaining a handful of ships with larger cargo bays. This is why I think Starship will likely reduce launch prices rather than raising them.

[^1]: $8,500/kg as calculated by Timar.

[^2]: Rough guess based on [$1.2M estimated cost for Starlink V3](https://www.theverge.com/tech/887899/spacex-ipo-risks-ai), accounting for larger radiators and solar panels.

[^3]: Really this implies SpaceX should price their launches for the same price as their lowest $/kg competitor, or maybe ~30% lower.

[^4]: $700/kg.
