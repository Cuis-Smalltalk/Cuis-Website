---
permalink: /packages
layout: page
icon: package
window: installed-packages
title: Packages
description: "Libraries and tools for Cuis, built by the community."
---

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#info" | relative_url | cache_bust }}"></use></svg>

To learn more about how to register your package here, see [Register your package]({{ "/documentation/how-to-guides/register-your-package" | relative_url }}). To load one, see [Use a package]({{ "/documentation/how-to-guides/use-a-package" | relative_url }}).
</div>

**Official packages.** The [main Cuis GitHub repository](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev) includes a `Packages` folder with basic libraries and system extensions that are used by many other packages and applications, and that are maintained and kept up to date in sync with the base Cuis image. They are not in this list.

The [Cuis Smalltalk GitHub organization](https://github.com/Cuis-Smalltalk) hosts additional repositories with community developed code. Repos in the Cuis Smalltalk organization are meant for wide use. Explore them!

**Other packages.** Packages outside the Cuis Smalltalk organization live in the repos of their authors.

<div id="package-list">
  <div class="package-filters">
    <input class="search" placeholder="Search package">
    <div class="filter-group" role="group" aria-label="Filter">
      <label class="filter"><input type="checkbox" class="featured-filter"><svg class="icon"><use href="{{ "/assets/icons.svg#sparkles" | relative_url | cache_bust }}"></use></svg>Featured</label>
      <label class="filter"><input type="checkbox" class="official-filter"><svg class="icon"><use href="{{ "/assets/icons.svg#badge-check" | relative_url | cache_bust }}"></use></svg>Official</label>
    </div>
    <div class="filter-group sort" role="group" aria-label="Sort">
      <label class="filter"><input type="checkbox" class="name-sort"><svg class="icon"><use href="{{ "/assets/icons.svg#arrow-down-a-z" | relative_url | cache_bust }}"></use></svg>Name</label>
      <label class="filter"><input type="checkbox" class="stars-sort"><svg class="icon"><use href="{{ "/assets/icons.svg#star" | relative_url | cache_bust }}"></use></svg>Stars</label>
      <label class="filter"><input type="checkbox" class="activity-sort"><svg class="icon"><use href="{{ "/assets/icons.svg#activity" | relative_url }}"></use></svg>Activity</label>
    </div>
  </div>
  <ul class="list">
    {% for package in site.data.packages %}
    <li{% if package.featured %} class="world" data-featured{% endif %}{% if package.official %} data-official{% endif %}>
      {% assign source = package.sources.first %}
      {% assign more = package.sources.size | minus: 1 %}
      {% assign dialog = "sources-" | append: forloop.index %}
      <h4 class="name"><a href="{{ source.url }}" title="{{ package.name }}">{{ package.name }}</a><span class="package-meta"><span class="stars" data-stars="{{ package.stars }}"><svg class="icon" role="img" aria-label="Stars"><title>Stars</title><use href="{{ "/assets/icons.svg#star" | relative_url | cache_bust }}"></use></svg>{{ package.stars }}</span>{% if package.official %}<svg class="icon" role="img" aria-label="Official"><title>Official</title><use href="{{ "/assets/icons.svg#badge-check" | relative_url | cache_bust }}"></use></svg>{% endif %}</span></h4>
      {% if source.description %}<p class="description" title="{{ source.description | escape }}">{{ source.description }}</p>{% else %}<p class="no-description">No description provided</p>{% endif %}
      {% include activity.html commits=package.commits months=package.activity %}
      <div class="package-footer">
        <b><a class="owner" href="https://github.com/{{ source.owner }}">@{{ source.owner }}</a></b>
        {% if more > 0 %}<button class="more-sources" commandfor="{{ dialog }}" command="show-modal">{{ more }} more</button>{% endif %}
        <p class="pushed"><svg class="icon" role="img" aria-label="Last updated"><title>Last updated</title><use href="{{ "/assets/icons.svg#history" | relative_url | cache_bust }}"></use></svg><time datetime="{{ package.pushed_at }}">{{ package.pushed_at | date: site.date_format }}</time></p>
      </div>
      {% if more > 0 %}
      <dialog id="{{ dialog }}" class="sources" closedby="any" aria-labelledby="{{ dialog }}-title">
        <h4 id="{{ dialog }}-title" tabindex="-1" autofocus>{{ package.name }}<button commandfor="{{ dialog }}" command="close" aria-label="Close"><svg class="icon"><use href="{{ "/assets/icons.svg#x" | relative_url | cache_bust }}"></use></svg></button></h4>
        {% for source in package.sources %}
        <div class="source">
          <div class="repository"><b><a class="owner" href="https://github.com/{{ source.owner }}">@{{ source.owner }}</a>{% if source.official %}<svg class="icon official" role="img" aria-label="Official"><title>Official</title><use href="{{ "/assets/icons.svg#badge-check" | relative_url | cache_bust }}"></use></svg>{% endif %}</b><span class="stars"><svg class="icon" role="img" aria-label="Stars"><title>Stars</title><use href="{{ "/assets/icons.svg#star" | relative_url | cache_bust }}"></use></svg>{{ source.stars }}</span><a href="{{ source.url }}">repo</a></div>
          {% if source.description %}<p class="description">{{ source.description }}</p>{% else %}<p class="no-description">No description provided</p>{% endif %}
          {% include activity.html commits=source.commits months=source.activity %}
          <p class="pushed"><svg class="icon" role="img" aria-label="Last updated"><title>Last updated</title><use href="{{ "/assets/icons.svg#history" | relative_url | cache_bust }}"></use></svg><time datetime="{{ source.pushed_at }}">{{ source.pushed_at | date: site.date_format }}</time></p>
        </div>
        {% endfor %}
      </dialog>
      {% endif %}
    </li>
    {% endfor %}
  </ul>
</div>

<script type="module" src="{{ "/assets/packages.js" | relative_url | cache_bust }}"></script>
