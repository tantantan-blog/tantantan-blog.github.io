---
layout: default
---
{% assign posts = site.pages | where_exp: "item", "item.path contains 'content/posts/'" | sort: "date" | reverse %}
{% assign research = posts | where: "track", "research" %}
{% assign ctf = posts | where: "track", "ctf" %}
{% assign notes = research | concat: ctf | sort: "date" | reverse %}

<section class="profile" aria-labelledby="name">
  <div class="identity">
    <h1 id="name" lang="en">{{ site.title }}</h1>
    <button type="button" class="copy" data-copy="{{ site.bilibili }}" aria-label="复制 B 站昵称" title="复制 B 站昵称">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4q0-1-2-1H5q-2 0-2 2v9q0 2 2 2"/></svg>
    </button>
    <small role="status"></small>
  </div>
  <aside>
    <div class="portrait">
      <img src="{{ '/assets/portrait.webp' | relative_url }}" width="640" height="640" fetchpriority="high" alt="坐在海边读书的青年">
      <nav class="dock" aria-label="快捷入口">
        <a href="{{ '/research/' | relative_url }}" aria-label="论文阅读">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>
        </a>
        <a href="{{ '/ctf/' | relative_url }}" aria-label="CTF 笔记">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/></svg>
        </a>
        <a href="{{ '/notes/' | relative_url }}" aria-label="搜索归档">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        </a>
        <a href="https://search.bilibili.com/upuser?keyword={{ site.bilibili | url_encode }}" rel="noreferrer" aria-label="在 B 站搜索我的昵称">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="15" rx="4"/><path d="m6 2 4 4m8-4-4 4M8 12v3m8-3v3" stroke-width="2.3"/></svg>
        </a>
      </nav>
    </div>
    <a class="handle" href="https://search.bilibili.com/upuser?keyword={{ site.bilibili | url_encode }}" rel="noreferrer">B 站 · {{ site.bilibili }}</a>
    <div class="metrics">
      <a href="{{ '/publications/' | relative_url }}">发表论文 <b>{{ site.data.publications.size }}</b></a>
      <a href="{{ '/ctf/' | relative_url }}">CTF 笔记 <b>{{ ctf.size }}</b></a>
    </div>
    <button class="intro-button" type="button" aria-haspopup="dialog" aria-controls="intro" hidden>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor" stroke="none"/><path d="M10 7.5 17 12l-7 4.5Z" fill="var(--page)" stroke="none"/></svg>认识我 <i></i><span>Meet me</span>
    </button>
  </aside>
  <div class="bio">
    <p>你好，我是 <a href="{{ '/about/' | relative_url }}">{{ site.author_name }}</a>，一名 B 站 UP 主。这里是我的读书笔记和比赛手记。</p>
    <p>我把自己<a href="#publications">发表的论文</a>和读过的文章分开整理。前者有方法示意图和原文链接，后者记下我读到一半时冒出来的问题。</p>
    <p><a href="{{ '/research/' | relative_url }}">论文阅读</a>分为<a href="{{ '/research/' | relative_url }}#natural-science">自然科学</a>和<a href="{{ '/research/' | relative_url }}#social-science">社会科学</a>两栏。读论文时，我喜欢先看作者想解决什么问题，再翻到图表里找证据。</p>
    <p><a href="{{ '/ctf/' | relative_url }}">CTF 笔记</a>里记着赛前准备、解题时走过的弯路，还有最后想通的那一步。旧笔记可以在<a href="{{ '/notes/' | relative_url }}">归档</a>里搜索。</p>
    {% include fish.html %}
  </div>
</section>

<section class="updates">
  <div class="heading"><h2>最近更新</h2><a href="{{ '/notes/' | relative_url }}">全部归档 ↗</a></div>
  {% for post in posts limit:5 %}
  <a class="update" href="{{ post.url | relative_url }}">
    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: "%Y.%m.%d" }}</time>
    <span>{{ post.title | escape }}</span>
  </a>
  {% endfor %}
</section>

{% include publications.html %}

<section class="notebook">
  <div class="heading"><h2>学习笔记</h2><a href="{{ '/notes/' | relative_url }}">搜索笔记 ↗</a></div>
  <div class="tabs filter-tabs" role="group" aria-label="按方向筛选" hidden>
    <button type="button" data-track="all" aria-pressed="true">全部 <small>{{ notes.size }}</small></button>
    <button type="button" data-track="research" aria-pressed="false">论文阅读 <small>{{ research.size }}</small></button>
    <button type="button" data-track="ctf" aria-pressed="false">CTF 笔记 <small>{{ ctf.size }}</small></button>
  </div>
  <div class="topics">
    {% for topic in site.data.topics %}
    <a data-kind="{{ topic.track }}" href="{{ '/' | append: topic.track | append: '/' | relative_url }}#{{ topic.id }}">{{ topic.name }}</a>
    {% endfor %}
  </div>
  <div class="post-list">
    {% for post in notes %}
      {% include entry.html preview=true %}
    {% endfor %}
  </div>
  <p class="empty" role="status"{% if notes.size > 0 %} hidden{% endif %}>这个栏目还没有发布笔记。</p>
</section>
{% include intro.html %}
