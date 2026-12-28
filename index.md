---
layout: homepage
---

## About Me

I studied Statistics, Economics, and Mathematics at the University of Pennsylvania’s Wharton School. After university, I have worked as an equities analyst at Point72 Asset Management.

I have been interested in the markets ever since I read Freakonomics, watched The Big Short, and opened a brokerage account in quick succession (a decade ago now).

This drove my perspective at university. For example, in a class on algorithmic game theory, I learned about a reinforcement learning technique called the Polynomial Weights Algorithm. Realizing it could be applied as a trend-following trading strategy for stocks, I set up a backtest in Python and presented the idea to my peers in the Wharton Investment & Trading Group. I found this very exciting, and it cemented my desire to learn more about modeling the market.

Since college, I have developed my independent research skills after more than two years working in long-short equity. As the point person on nine Industrials stocks, one of the challenges I faced was predicting how a new geopolitical constraint would impact my sector’s revenues. Following a brainstorming session, I decided to onboard a new dataset to our team's infrastructure, which enabled me to forecast revenues more accurately than consensus. I enjoyed the problem-solving process and the opportunity to express my entrepreneurial muscle.

I am interested in collaborating with others and look forward to connecting!

{% for g in site.data.projects %}
<h2>{{ g.group }} Projects</h2>
{% for p in g.projects %}{% unless p.hidden %}
<div class="project">
  <a href="{{ p.image }}"><img src="{{ p.image }}" alt="{{ p.alt | escape }}"></a>
  <div>
    <h3><a href="{{ p.link }}">{{ p.title }}</a></h3>
    <p>{{ p.text }}</p>
  </div>
</div>
{% endunless %}{% endfor %}
{% endfor %}
