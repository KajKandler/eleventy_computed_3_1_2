---
layout: layouts/postindex.njk
title: Blog Index
description: Lorem Ipsum Blog Index

eleventyExcludeFromCollections: ["post"]
tags:

eleventyComputed:
  markdown_file:
  - "@type": Fantasy
    "@id": '{{ page.url }}'
    name: '{{ page.url | constructID(metadata.url, "#fantasy") }}'
            
  eleventyNavigation:
    key: Blog
    title: Blog
    parent: Home
    order: 1

---
## Folder Level JS

{{ folder_js| dump(2) }}

## Folder YAML 

{{ folder_y | dump(2) }}

## Markdown file

{{ markdown_file | dump(2) }}


## Meta Data and Page URL

{{metadata.url}} .. {{ page.url }}

# {{ title }}
{{ description }}


