# HTML in 30 Minutes — YouTube Teaching Plan

## Goal

Teach a complete beginner enough HTML to build a simple personal profile page without CSS or JavaScript.

## Topic materials

- [Timestamped speaking notes](speaking-notes.md)
- [Zero-budget video production guide](zero-budget-video-production.md)

By the end, the viewer should understand:

- what HTML does;
- elements, tags, attributes, and nesting;
- the basic document structure;
- headings, paragraphs, lists, links, and images;
- basic semantic layout;
- how to continue practising alone.

## Video duration

Target: **30 minutes maximum**.

| Time | Topic | What to demonstrate |
|---|---|---|
| 00:00–01:30 | Hook and result | Show the finished profile page and state what viewers will build |
| 01:30–03:30 | What HTML is | HTML gives a webpage structure and meaning; CSS styles it; JavaScript adds behaviour |
| 03:30–06:00 | Setup | Create `index.html`, open it in a browser, and explain the edit-save-refresh cycle |
| 06:00–10:00 | Document structure | Teach `doctype`, `html`, `head`, `title`, and `body` |
| 10:00–14:00 | Text | Add `h1`, `h2`, `p`, `strong`, and a short skills list |
| 14:00–18:00 | Links and images | Add `a`, `img`, `href`, `src`, and meaningful `alt` text |
| 18:00–23:00 | Semantic structure | Organize the page using `header`, `main`, `section`, and `footer` |
| 23:00–27:30 | Complete the project | Review and test the full profile page in the browser |
| 27:30–30:00 | Challenge and recap | Give one practice task and summarize the important ideas |

## Teaching method

Use one project for the entire video. For each concept:

1. Explain why it is needed.
2. Type a small piece of HTML.
3. Ask the viewer to predict the result.
4. Refresh the browser and show the result.
5. Briefly explain one common mistake.

If teaching in Khmer, explain concepts in Khmer but keep tag names and technical terms in English.

Do not spend most of the video on slides. Start coding by minute 3.

## Short speaking plan

### Opening

> In the next 30 minutes, we will build this personal profile page using only HTML. You do not need programming experience. By the end, you will understand how HTML gives content structure and meaning.

### Explain HTML

> HTML is not a programming language. It is a markup language used to describe webpage content. HTML provides structure, CSS controls appearance, and JavaScript adds behaviour.

Simple memory rule:

```text
HTML       = structure and meaning
CSS        = appearance
JavaScript = behaviour
```

### Explain an element

```html
<p>I am learning HTML.</p>
```

- `<p>` is the opening tag.
- `</p>` is the closing tag.
- The complete unit is an element.
- Elements must be nested correctly.

### Explain an attribute

```html
<a href="https://example.com">Visit my website</a>
```

`href` is an attribute that gives additional information to the element.

## Project code

Build this progressively instead of pasting it all at once:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Sokha's Profile</title>
  </head>

  <body>
    <header>
      <h1>Sokha's Profile</h1>
      <p>Junior web developer and lifelong learner</p>
    </header>

    <main>
      <section>
        <h2>About me</h2>
        <img
          src="profile.jpg"
          alt="Portrait of Sokha"
          width="200"
        >
        <p>
          I am learning <strong>web development</strong> and building my
          first webpage with HTML.
        </p>
      </section>

      <section>
        <h2>Skills I want to learn</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          <a href="mailto:sokha@example.com">Email Sokha</a>
        </p>
      </section>
    </main>

    <footer>
      <p>Created while learning HTML.</p>
    </footer>
  </body>
</html>
```

## Essential points to explain

- `<!doctype html>` tells the browser to use modern HTML.
- `lang="en"` identifies the page language. Use `lang="km"` for Khmer content.
- `head` contains page information; `body` contains visible content.
- `title` appears in the browser tab.
- Use headings in a logical order: `h1`, then `h2` for major sections.
- `ul` is an unordered list and each `li` is a list item.
- `href` is the link destination.
- `src` is the image source.
- `alt` explains a meaningful image when it cannot be seen.
- Semantic elements describe the purpose of each part of the page.
- Indentation does not normally change the page, but it makes code readable.

## Common mistakes to demonstrate

Show only two or three so the lesson stays focused:

```html
<!-- Incorrect nesting -->
<p>I am <strong>learning HTML.</p></strong>

<!-- Correct nesting -->
<p>I am <strong>learning HTML.</strong></p>
```

- Forgetting to save before refreshing the browser.
- Using the wrong filename or image path.
- Forgetting a closing tag.
- Writing vague link text such as “click here.”
- Omitting useful image `alt` text.

## What to cut from this video

Save these for later videos:

- forms and form submission;
- tables;
- audio, video, and iframes;
- `div` and `span` in depth;
- advanced accessibility and SEO;
- metadata beyond the basic document setup;
- CSS, JavaScript, frameworks, deployment, and hosting;
- a long list of HTML elements to memorize.

## Viewer challenge

Ask viewers to pause the video and add:

1. a hobbies section with a heading and list;
2. a link to a useful learning website;
3. another image with suitable alternative text.

The challenge should take approximately 10–15 minutes after the video.

## Production-time estimate

| Work | Time |
|---|---:|
| Finalize outline and speaking notes | 45 minutes |
| Prepare and verify project files | 45 minutes |
| Rehearse once | 30 minutes |
| Record | 45–60 minutes |
| Edit | 2–3 hours |
| Thumbnail, chapters, description, and upload | 45 minutes |
| **Total** | **5.5–7 hours** |

A lightly edited screen recording can be completed in approximately **4 hours**. A polished version with captions and animations may require **8–10 hours**.

## Recording checklist

- [ ] Use at least 18–20 px editor text.
- [ ] Keep the editor and browser visible side by side.
- [ ] Increase browser zoom if the output is difficult to read.
- [ ] Disable notifications before recording.
- [ ] Test the microphone and record a short sample.
- [ ] Keep the finished video at or below 30 minutes.
- [ ] Add YouTube chapters using the timestamps above.
- [ ] Put the completed code in the video description or study repository.
- [ ] Watch the exported video once before publishing.

## Suggested title

English:

> Learn HTML in 30 Minutes — Build Your First Webpage

Khmer:

> រៀន HTML ក្នុង 30 នាទី — បង្កើត Webpage ដំបូងរបស់អ្នក

## Final recap

End with:

> HTML describes the structure and meaning of webpage content. You do not need to memorize every element. Learn the basic structure, practise building pages, and look up elements when you need them.

## Review

- Last reviewed: 2026-08-21
- Confidence: learning
