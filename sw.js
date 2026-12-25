{
  "name": "مجموعة ترياق الثقافية والأدبية",
  "short_name": "ترياق",
  "lang": "ar",
  "dir": "rtl",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#F8F4EC",
  "theme_color": "#0A1D37",
  "icons": []
}
<script>
  const TERYAQ_LINKS = {
    facebookGroup: 'https://www.facebook.com/share/g/1BaSrW9vzA/',
    ratingForm: 'https://docs.google.com/forms/d/e/REPLACE_WITH_RATING_FORM_ID/viewform',
    submissionForm: 'https://docs.google.com/forms/d/e/REPLACE_WITH_SUBMISSION_FORM_ID/viewform',
    expo2027Form: 'https://docs.google.com/forms/d/e/REPLACE_WITH_EXPO_2027_FORM_ID/viewform'
  };

  const TERYAQ_FEATURED_POSTS = [
    { id: 54, title: 'مقال 54', author: 'ترياق', url: 'https://www.facebook.com/share/p/1a4BNDjFcs/' },
    { id: 55, title: 'مقال 55', author: 'ترياق', url: 'https://www.facebook.com/share/p/19vypNLMg9/' },
    { id: 56, title: 'مقال 56', author: 'ترياق', url: 'https://www.facebook.com/share/p/19m7NNtVUm/' },
    { id: 57, title: 'مقال 57', author: 'ترياق', url: 'https://www.facebook.com/share/p/1LCiUofk2T/' },
    { id: 58, title: 'مقال 58', author: 'ترياق', url: 'https://www.facebook.com/share/p/1CYrAn3n7G/' }
  ];

  const TERYAQ_ARCHIVE_POSTS = [
    'https://www.facebook.com/share/p/1eipgLQUye/',
    'https://www.facebook.com/share/p/1A5DjJy8ke/',
    'https://www.facebook.com/share/p/1Eh2KTsSNY/',
    'https://www.facebook.com/share/p/1Mg6Y22pVw/',
    'https://www.facebook.com/share/p/1EdPXZxPT6/',
    'https://www.facebook.com/share/p/1JcQf3YY3X/',
    'https://www.facebook.com/share/p/1FZU2b8kum/',
    'https://www.facebook.com/share/p/1CZR49dK2X/',
    'https://www.facebook.com/share/p/1FuT7UJiyU/',
    'https://www.facebook.com/share/p/18a2RdzmaU/',
    'https://www.facebook.com/share/p/1eH57h2ttu/',
    'https://www.facebook.com/share/p/1AF4chCxdW/',
    'https://www.facebook.com/share/p/1Jo6og92JB/',
    'https://www.facebook.com/share/p/1E8agM6sRV/',
    'https://www.facebook.com/share/p/1KiQ4M4Qgv/',
    'https://www.facebook.com/share/p/1DonFoyUB1/',
    'https://www.facebook.com/share/p/1GSLCjG6oU/',
    'https://www.facebook.com/share/p/1FqnFUS8Du/',
    'https://www.facebook.com/share/p/1EXUvewdXe/',
    'https://www.facebook.com/share/p/1EYcSUinfT/',
    'https://www.facebook.com/share/p/18NY6M96ay/',
    'https://www.facebook.com/share/p/1G2aQ9BVfq/',
    'https://www.facebook.com/share/p/1JhphhYXtK/',
    'https://www.facebook.com/share/p/1a5mmJkrbi/',
    'https://www.facebook.com/share/p/1cxnZDHyrB/',
    'https://www.facebook.com/share/p/1Ew48eXqQY/',
    'https://www.facebook.com/share/p/1DtfdXyW5R/',
    'https://www.facebook.com/share/p/1JoH47EzaY/',
    'https://www.facebook.com/share/p/1EF2PrRnPh/',
    'https://www.facebook.com/share/p/1EPijtn2qE/',
    'https://www.facebook.com/share/p/14w7kVHn5oz/',
    'https://www.facebook.com/share/p/1Cqj441RQ3/',
    'https://www.facebook.com/share/p/1CizBXdmXM/',
    'https://www.facebook.com/share/p/1N9EVsJgMS/',
    'https://www.facebook.com/share/p/18zMiSLyea/',
    'https://www.facebook.com/share/p/1Fof8E5CtL/',
    'https://www.facebook.com/share/p/1GKVW56wn2/',
    'https://www.facebook.com/share/p/1AFkiTihzL/',
    'https://www.facebook.com/share/p/1CYhMHLVgU/',
    'https://www.facebook.com/share/p/198FYtchHi/',
    'https://www.facebook.com/share/p/1JZKjKXsFz/',
    'https://www.facebook.com/share/p/1JmjztozwY/',
    'https://www.facebook.com/share/p/19stAZNPiy/',
    'https://www.facebook.com/share/p/1DkX4JaV7M/',
    'https://www.facebook.com/share/p/1AF5oZ6vTn/',
    'https://www.facebook.com/share/p/1DesAgiMeq/',
    'https://www.facebook.com/share/p/19sZxECEUE/',
    'https://www.facebook.com/share/p/1FmAAQVyNd/',
    'https://www.facebook.com/share/p/19zRtZhe8N/',
    'https://www.facebook.com/share/p/1A7HdM83fW/',
    'https://www.facebook.com/share/p/1ELKmWTUBt/',
    'https://www.facebook.com/share/p/1H89LhQ4Af/',
    'https://www.facebook.com/share/p/16Si1jFoi1y/'
  ];

  function renderTeryaqPosts() {
    const container = document.getElementById('teryaq-featured-list');
    if (container) {
      container.innerHTML = TERYAQ_FEATURED_POSTS.map((post) => `
        <article class="teryaq-card">
          <span class="teryaq-badge">مقال أسبوعي #${post.id}</span>
          <h3>${post.title}</h3>
          <p>بقلم: ${post.author}</p>
          <a href="${post.url}" target="_blank" rel="noopener noreferrer">قراءة المنشور على فيسبوك</a>
        </article>
      `).join('');
    }

    const archiveBox = document.getElementById('teryaq-archive-list');
    if (archiveBox) {
      archiveBox.innerHTML = TERYAQ_ARCHIVE_POSTS.map((url, idx) =>
        `<a href="${url}" target="_blank" rel="noopener noreferrer">منشور #${idx + 1}</a>`
      ).join(' • ');
    }

    const groupLink = document.getElementById('teryaq-group-link');
    if (groupLink) groupLink.href = TERYAQ_LINKS.facebookGroup;

    const map = {
      'teryaq-rating-link': TERYAQ_LINKS.ratingForm,
      'teryaq-submit-link': TERYAQ_LINKS.submissionForm,
      'teryaq-expo-link': TERYAQ_LINKS.expo2027Form
    };
    Object.entries(map).forEach(([id, href]) => {
      const el = document.getElementById(id);
      if (el) el.href = href;
    });
  }

  document.addEventListener('DOMContentLoaded', renderTeryaqPosts);
</script>
