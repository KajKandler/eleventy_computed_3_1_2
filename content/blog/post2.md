---
title: Post 2
datePublished: "2025-05-20T07:52:13+02:00"
date: "2025-05-24T08:52:13+02:00"
draft: false
description: "Lorem Ipsum POST II"
tags:
  - DigitalPersona
author: Kaj Kandler

eleventyComputed:
  markdown_file:
  - "@type": "Article"
    "@id": "{{ [metadata.url , page.url , '#article'] | join | cleanUrl }}"
    name: "{{ title }}"
    url: "{{ [metadata.url , page.url] | join | cleanUrl }}"
    headline: "{{ title }}"
    abstract: "{{ description }}"
    datePublished: "{{ datePublished }}"
    dateModified: "{{ date }}"
    image: "/assets/images/Digital_persona_audit_checklist.png"
    author: 
      "@type": Person
      "@id": "https://kajkandler.com/"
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
