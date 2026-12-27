# blogit

A personal Jekyll blog. The first public build has no posts. The sample appears only in draft previews.

## Run locally

Use Ruby 3.3 and Bundler. On an Apple Silicon Mac with Homebrew Ruby 3.3 installed, open Terminal in this folder and select it for this session.

```sh
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
ruby -v
bundle -v
```

If Ruby is missing, install it with `brew install ruby@3.3`. Install the project's gems into the ignored vendor folder on the first run. Compiling dependencies can take a few minutes.

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --drafts
```

Open [the local preview](http://127.0.0.1:4000/). Save Markdown edits and refresh the page. Stop with Control-C. Restart after editing `_config.yml`. Omit `--drafts` for the published view.

## Write

- Edit `about.md` below its second line of three dashes. Leave the settings above it in place.
- Copy `_drafts/sample.md` to a new filename in `_drafts`. Only the sample is intended for version control. Keep private writing backed up separately.
- Give the copy a title, short description and tags. Tags are case-sensitive. Keep names consistent. The three starting topics come from `_config.yml`. New tags appear automatically.
- Move the finished copy to `_posts/YYYY-MM-DD-short-title.md`, replacing the date and short title. Future dates are hidden until a build after that date. Changing a filename later changes the post URL.
- Put public images in `assets/images/`. Use `![Alt text]({{ '/assets/images/photo.jpg' | relative_url }})` in Markdown. Set `image: /assets/images/photo.jpg` in the post settings for a social image.
- Use fenced code with a language name for Rouge highlighting. For TeX, set `math: true` and use double dollar signs around equations. MathJax loads from jsDelivr only on enabled pages and requires internet access.

Home shows eight posts per page. Search checks the title, description and tags across all pages. The category links include every published post with that tag. The theme follows your device until you toggle it. Clear site storage to follow the device again.

## Contact and email

Set the public email address and social URLs in `contact` in `_config.yml`. Empty values render as plain text. Everything in this repository may become public. Keep passwords, API keys and subscriber information outside it.

1. Choose an email provider with a hosted signup form and a public unsubscribe or preference page. Create a list and enable confirmation and an unsubscribe link in each email.
2. Set `newsletter.signup` and `newsletter.unsubscribe` to the two public HTTPS URLs. Never paste a subscriber-specific link or private API endpoint. Both settings are needed to activate the page.
3. Send a campaign from the provider when you publish, or configure a provider-side automation for new posts. The static site handles links only. Publishing alone sends no email.
4. Before announcing updates, subscribe with a test address, confirm receipt, and unsubscribe through the provider.

## Build and hosting

Run `bundle exec jekyll build --strict_front_matter` to regenerate `_site` without drafts. Check the generated pages through the local server. Never edit or upload the generated directory by hand.

Keep this project in its own Git repository. Check that the repository root is this folder before staging anything. A parent repository can still see the folder. Avoid staging the parent.

When ready to publish, use **Settings → Pages → GitHub Actions** in the blog's GitHub repository. The workflow in `.github/workflows/pages.yml` builds on a push to main or a manual run. It reads the public origin and path from Pages, including a repository subpath such as `/blogit`. Keep local `url` and `baseurl` empty. Use `relative_url` for internal links.

Only the built site is uploaded. A public repository also makes tracked source files public, including any drafts you deliberately track. Check the Actions run and the Pages URL after publishing.
