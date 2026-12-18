---
layout: default
title: 全部归档
description: 科研论文阅读、CTF 笔记和少量站点记录。
permalink: /notes/
search: true
---
{% assign posts = site.pages | where_exp: "item", "item.path contains 'content/posts/'" | sort: "date" | reverse %}

<header class="page-hero">
  <h1 class="page-title">全部归档</h1>
  <p class="lead">按时间收好每一次阅读与探索。也可以按栏目或关键词查找。</p>
</header>

<div class="tabs filter-tabs" aria-label="文章栏目">
  <button class="active" type="button" data-filter="all">全部</button>
  <button type="button" data-filter="research">论文阅读</button>
  <button type="button" data-filter="ctf">CTF 笔记</button>
  <button type="button" data-filter="other">其他</button>
</div>
<div class="search-bar">
  <input type="search" placeholder="搜索题型、分类或关键词…" aria-label="搜索文章" data-search>
  <span class="result-count" data-count role="status" aria-live="polite">{{ posts.size }} / {{ posts.size }} 篇</span>
</div>

<div class="archive-timeline" data-archive>
  {% assign years = posts | group_by_exp: "post", "post.date | date: '%Y'" %}
  {% for year in years %}
    <section class="archive-year" data-archive-group aria-labelledby="year-{{ year.name }}">
      <h2 id="year-{{ year.name }}">{{ year.name }}<span data-group-count>{{ year.items.size }} 篇</span></h2>
      <div class="archive-months">
        {% assign months = year.items | group_by_exp: "post", "post.date | date: '%m'" %}
        {% for month in months %}
          <section class="archive-month" data-archive-group aria-labelledby="month-{{ year.name }}-{{ month.name }}">
            <h3 id="month-{{ year.name }}-{{ month.name }}">{{ month.name }} 月</h3>
            <ul class="archive-entries">
              {% for post in month.items %}
                <li data-post data-track="{{ post.track | default: 'other' | escape }}" data-search-text="{{ post.description | escape }} {{ post.tags | join: ' ' | escape }} {{ post.category | escape }}">
                  <a class="archive-entry" href="{{ post.url | relative_url }}">
                    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: "%m-%d" }}</time>
                    <span class="archive-entry-title">{{ post.title | escape }}</span>
                    {% assign topic = site.data.topics | where: "id", post.category | first %}
                    <span class="archive-entry-category">{{ topic.name | default: post.category | escape }}</span>
                  </a>
                </li>
              {% endfor %}
            </ul>
          </section>
        {% endfor %}
      </div>
    </section>
  {% endfor %}
</div>
