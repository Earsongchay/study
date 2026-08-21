# HTML in 30 Minutes — Speaking Notes

Use these as presenter cues while following the [lesson plan](README.md). Do not read every sentence word for word. Speak naturally, type slowly, and watch the time markers.

## Before recording

- Open an empty `index.html` in the editor.
- Put `profile.jpg` in the same folder.
- Keep the finished page available in another window.
- Display the editor and browser side by side.
- Set editor text to at least 18–20 px.
- Start with the browser showing the completed page.

---

## 00:00–01:30 — Hook and result

### Show

Show the finished personal profile page in the browser.

### Say

> Today, we will learn the most important HTML concepts in only 30 minutes.
>
> We will build this personal profile page from an empty file. You do not need any previous programming experience, and we will use only HTML—no CSS and no JavaScript.
>
> By the end, you will understand the basic HTML document, text, lists, links, images, and semantic page structure.

### Khmer delivery option

> ថ្ងៃនេះយើងនឹងរៀនមូលដ្ឋានសំខាន់ៗរបស់ HTML ក្នុងរយៈពេល 30 នាទី។ យើងនឹងបង្កើត profile page នេះចាប់ពី file ទទេ ដោយប្រើតែ HTML មិនប្រើ CSS និង JavaScript ទេ។

### Transition

> Before we write code, let us understand what HTML actually does.

**Time check:** move on by `01:30`.

---

## 01:30–03:30 — What HTML is

### Say

> HTML means HyperText Markup Language. It is a markup language, not a programming language.
>
> HTML describes the structure and meaning of webpage content. CSS controls how the page looks, and JavaScript adds behaviour and interaction.

Show this memory rule:

```text
HTML       = structure and meaning
CSS        = appearance
JavaScript = behaviour
```

> A webpage without CSS may look plain, but its content and structure still work. Today, our goal is correct structure—not visual design.

### Explain elements quickly

Type:

```html
<p>I am learning HTML.</p>
```

> The opening tag is `p`. The closing tag contains a slash. Together with the content, they form a paragraph element.

Do not explain every possible type of element here.

### Transition

> Now let us create the file the browser will read.

**Time check:** start coding the page by `03:30`.

---

## 03:30–06:00 — Setup and edit cycle

### Do

1. Create `index.html`.
2. Type a temporary heading:

```html
<h1>Hello, HTML!</h1>
```

3. Save the file.
4. Open it in the browser.
5. Change the text, save, and refresh.

### Say

> We use the `.html` extension so the browser knows this is an HTML document.
>
> Our basic workflow is: edit the file, save it, then refresh the browser.
>
> If your change does not appear, first check whether you saved the file and whether the browser opened the correct file.

Delete the temporary heading before continuing.

### Transition

> A real HTML page needs a standard document structure, so let us add it now.

**Time check:** move on by `06:00`.

---

## 06:00–10:00 — Document structure

### Type gradually

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Sokha's Profile</title>
  </head>

  <body>
  </body>
</html>
```

### Say while typing

> `doctype` tells the browser to use modern HTML.
>
> The `html` element contains the complete page. The `lang` attribute identifies the language of the content. Use `en` for English or `km` for Khmer.
>
> The `head` contains information about the page. It is different from the visible page content.
>
> `charset` allows the page to display text correctly, including Khmer characters.
>
> The viewport line helps the page use the device width correctly.
>
> The `title` appears in the browser tab.
>
> Everything visitors see on the page goes inside `body`.

Refresh and point to the browser-tab title.

### Avoid

Do not explain all metadata or SEO here.

### Transition

> Our document is valid, but the body is empty. Let us add the visible content.

**Time check:** move on by `10:00`.

---

## 10:00–14:00 — Headings, paragraphs, emphasis, and lists

### Type inside `body`

```html
<h1>Sokha's Profile</h1>
<p>Junior web developer and lifelong learner</p>

<h2>About me</h2>
<p>
  I am learning <strong>web development</strong> and building my
  first webpage with HTML.
</p>

<h2>Skills I want to learn</h2>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
```

### Say

> Headings give the page a clear hierarchy. `h1` is the main page heading. We use `h2` for the major sections below it.
>
> Do not choose a heading because of its default size. Choose it because of its meaning.
>
> The `p` element creates a paragraph. `strong` marks content as strongly important; the browser normally displays it in bold.
>
> `ul` means unordered list, and each `li` represents one list item.

Refresh the browser after each small group rather than waiting until the end.

### Quick viewer question

> Before I refresh, what do you think the `strong` element will change?

Pause for two seconds, then refresh.

### Transition

> We have text. Now let us add an image and a way to contact this person.

**Time check:** move on by `14:00`.

---

## 14:00–18:00 — Links, images, and attributes

### Add under the About heading

```html
<img
  src="profile.jpg"
  alt="Portrait of Sokha"
  width="200"
>
```

### Add after the skills list

```html
<h2>Contact</h2>
<p>
  <a href="mailto:sokha@example.com">Email Sokha</a>
</p>
```

### Say

> `src`, `alt`, and `width` are attributes. Attributes give extra information to an element.
>
> `src` tells the browser where to find the image. Because `profile.jpg` is beside `index.html`, we only need its filename.
>
> `alt` describes the meaning of the image when it cannot be seen. Avoid text such as “image” because a screen reader already knows this is an image.
>
> A link uses the `a` element. The `href` attribute contains its destination. Here, `mailto` asks the device to open an email application.
>
> Good link text explains the destination. “Email Sokha” is clearer than “click here.”

### Show one useful failure

Temporarily misspell the image filename, refresh, then fix it.

> If an image does not load, check its name, extension, uppercase and lowercase letters, and folder path.

### Transition

> The content works, but we can describe each part of the page more clearly using semantic HTML.

**Time check:** move on by `18:00`.

---

## 18:00–23:00 — Semantic page structure

### Refactor without changing the content

Wrap the main heading and subtitle:

```html
<header>
  <h1>Sokha's Profile</h1>
  <p>Junior web developer and lifelong learner</p>
</header>
```

Wrap the main sections:

```html
<main>
  <section>
    <!-- About content -->
  </section>

  <section>
    <!-- Skills content -->
  </section>

  <section>
    <!-- Contact content -->
  </section>
</main>
```

Add after `main`:

```html
<footer>
  <p>Created while learning HTML.</p>
</footer>
```

### Say

> Semantic means that an element describes the purpose of its content.
>
> `header` contains introductory content. `main` contains the page's primary content. Each `section` groups a related topic, and `footer` contains closing information.
>
> These elements may not visibly change the page because we have no CSS. Their value is meaning: they make the document easier for developers, browsers, search engines, and assistive technology to understand.

### Explain nesting

> Notice the indentation. Indentation does not normally change the result, but it helps us see which elements are inside other elements.

Show this mistake briefly, preferably in a temporary line:

```html
<!-- Incorrect -->
<p>I am <strong>learning HTML.</p></strong>

<!-- Correct -->
<p>I am <strong>learning HTML.</strong></p>
```

> Close the inner element before closing its parent. Think of nested boxes: the last box opened should be the first one closed.

### Transition

> We now have a complete semantic HTML page. Let us review how its pieces work together.

**Time check:** finish this section by `23:00`.

---

## 23:00–27:30 — Review the finished project

### Do

Scroll through the final file from top to bottom. Point to each part without retyping it.

### Say

> Let us follow the document from top to bottom.
>
> The document begins with the doctype. The `html` element contains everything. The `head` describes the page, while `body` contains the visible page.
>
> Inside the body, `header` introduces the profile. `main` contains three topic sections: About, Skills, and Contact. The footer closes the page.
>
> We used headings and paragraphs for text, a list for related items, an image with alternative text, and a link with a destination.
>
> The browser gives these elements default styling, but HTML's primary job is meaning and structure.

### Check in the browser

- Click the email link.
- Temporarily change one sentence, save, and refresh.
- Point out the page title in the tab.
- Confirm that the image loads.

### Mention validation briefly

> When you build a larger page, an HTML validator can help find missing tags and invalid nesting. You do not need to memorize every element—look up documentation when you need it.

Do not start teaching validator tools in this video.

### Transition

> You have seen the complete process. Now it is your turn to practise without copying me.

**Time check:** start the challenge by `27:30`.

---

## 27:30–30:00 — Challenge and recap

### Give the challenge

> Pause the video and extend this profile page with three things:
>
> First, add a Hobbies section containing a heading and a list.
>
> Second, add a link to a learning website you use.
>
> Third, add another image with useful alternative text.

Display the challenge as on-screen text.

### Final recap

> Today, you learned that HTML describes the structure and meaning of webpage content.
>
> You created a valid document, added headings, paragraphs, emphasis, a list, an image, and a link, and organized everything with semantic elements.
>
> You do not need to memorize every HTML element. Understand the basic structure, practise building small pages, and look up elements when you need them.
>
> Complete the challenge before moving to CSS. If you can rebuild this page without copying the finished code, you understand the foundation.

### Optional closing

> If this lesson helped you, share your completed page or your questions in the comments. In the next lesson, we can use CSS to improve the design without changing the HTML's meaning.

Stop recording. Do not add another topic after the recap.

---

## Emergency cuts if recording runs long

Cut in this order:

1. Remove the intentionally broken image demonstration: save 30 seconds.
2. Shorten the final file review: save 45 seconds.
3. Explain `meta viewport` in one sentence: save 20 seconds.
4. Show the nesting mistake on screen without retyping it: save 30 seconds.
5. Remove the optional closing: save 20 seconds.

Do not cut the project goal, document structure, headings, links, image `alt`, semantic structure, challenge, or recap.

## Presenter reminders

- Speak at a calm pace; silence while typing is acceptable.
- Explain the reason before the syntax.
- Refresh the browser frequently.
- Keep technical terms in English even when explaining in Khmer.
- Do not apologize for the page looking plain; remind viewers that styling belongs to CSS.
- Do not introduce forms, tables, CSS, JavaScript, frameworks, or deployment.
- If a mistake takes more than 20 seconds to fix, pause recording and restart the sentence.
- Check the timestamp after every major section.

