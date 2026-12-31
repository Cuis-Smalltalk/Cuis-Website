---
permalink: /documentation/
layout: page
icon: book-open
window: workspace
title: Documentation
description: "Everything to learn and use Cuis."
---

<div class="row contents">
  {%- assign sections = "get-started tutorials how-to-guides reference explanation talks" | split: " " %}
  {%- for name in sections %}
  {%- assign url = "/documentation/" | append: name | append: "/" %}
  {%- assign section = site.docs | where: "url", url | first %}
  <a class="col" id="{{ name }}" href="{{ section.url | relative_url }}">
    <h2>{{ section.title }}</h2>
    {%- if section.description %}
    <p>{{ section.description }}</p>
    {%- endif %}
  </a>
  {%- endfor %}
</div>
