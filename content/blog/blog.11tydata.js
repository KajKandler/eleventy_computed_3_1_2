export default {
    layout: "layouts/post.njk",
    tags: ["post"],
    eleventyComputed: {
        folder_js: [
            {
                "@type": "WebPage",
                "@id": "{{ page.url | constructID(metadata.url, '#webpage') }}",
                "@id2": '{{ page.url | constructID(metadata.url, "#webpage") }}',
                name: "{{ page.url }}",
                description: "{{ description }}",
                url: "{{ page.url | constructID(metadata.url, '') }}",
                // author: {
                //     "@type": "Person",
                //     "@id": "https://kajkandler.com/"
                // },
                // isPartOf: {
                //     "@type": "WebSite",
                //     "@id": '{{ "/" | constructID(metadata.url, "#website") }}',
                // },
                // breadcrumb: {
                //     "@type": "BreadcrumbList",
                //     "@id": '{{ page.url | constructID(metadata.url, "#breadcrumb") }}'
                // }
            },
        ],
        eleventyNavigation: {
            key: "{{ title | slugify }}",
            parent: "Blog",
            title: "{{ page.url }}"
        },
    }
};
