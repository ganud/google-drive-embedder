# About

When getting a share link from a google drive image, they will not embed on markdown or src attributes in img tags without specific workarounds. This is an issue if you want to use google drive links for image hosting.

## How it works

<a href="https://gdembed.pages.dev"><p>View Demo</p></a>

![Ui Demo](https://lh3.googleusercontent.com/d/1G6RoNcSD00KCQ4NEc4La8Eq3seFyRNPL=s1000?authuser=0)

This is a simple web ui to quickly convert google drive image links into usable embeds for image hosting.
More specifically, it converts a link of

```
https://drive.google.com/file/d/{id}/view
```

into

```
https://lh3.googleusercontent.com/d/{id}?authuser=0
```

which does trigger proper embedding in markdown.

### Disclaimer

This is **not** officially supported by google. I doubt they care, but I wouldn't put full trust in using these embeds as a complete image host.
