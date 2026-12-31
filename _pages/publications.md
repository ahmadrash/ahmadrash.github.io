---
layout: research
title: "Publications | Ahmad Rashid"
description: "Publications by Ahmad Rashid on agents and search, alignment and decoding, efficient ML, reliability and evaluation, learning and optimization, and NLP and generation."
permalink: /publications/
publications_js: true
figures_js: true
---

{% assign pubs = site.data.publications | sort: "order" %}
{% assign years = pubs | map: "year" | uniq | sort | reverse %}

<section class="page-intro wrap">
  <h1>Publications</h1>
  <a class="scholar-link" href="https://scholar.google.ca/citations?user=YPbaQkQAAAAJ&amp;hl=en" data-goatcounter-click="profile-scholar">Google Scholar <span aria-hidden="true">↗</span></a>
</section>

<section class="archive wrap" data-publications>
  <div class="filters">
    <div class="filter-row" role="group" aria-label="Filter by topic">
      <button type="button" data-filter="all" data-goatcounter-click="filter-all" aria-pressed="true">All <span class="filter-count">({{ pubs.size }})</span></button>
      {% for t in site.data.topics %}
      {% assign n = 0 %}{% for p in pubs %}{% if p.primary_topic == t.slug or p.secondary_topic == t.slug %}{% assign n = n | plus: 1 %}{% endif %}{% endfor %}
      {% if n > 0 %}<button type="button" data-filter="{{ t.slug }}" data-goatcounter-click="filter-{{ t.slug }}" aria-pressed="false">{{ t.label }} <span class="filter-count">({{ n }})</span></button>{% endif %}
      {% endfor %}
    </div>
    <p class="result-count" data-count aria-live="polite"></p>
  </div>

  {% for year in years %}
  <section class="year-group" data-year-group aria-labelledby="year-{{ year }}">
    <h2 id="year-{{ year }}">{{ year }}</h2>
    {% for pub in pubs %}{% if pub.year == year and pub.status == "to-appear" %}
    {% include pub-entry.html pub=pub %}
    {% endif %}{% endfor %}
    {% for pub in pubs %}{% if pub.year == year and pub.status != "to-appear" %}
    {% include pub-entry.html pub=pub %}
    {% endif %}{% endfor %}
  </section>
  {% endfor %}
</section>
